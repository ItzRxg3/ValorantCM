<script lang="ts">
  import { onDestroy } from "svelte";
  import type { Category, CategoryData, Config } from "../lib/api";
  import { captureKey } from "../lib/capture";
  import { mutate, working } from "../lib/state.svelte";
  import { TABS, TAB_CATEGORIES, categoryOf, coveredKeys, readValue, writeValue, type SettingDef, type TabId } from "../lib/catalog";
  import { editRows, type EditRow } from "../lib/edit";
  import { sameValue } from "../lib/draft";
  import { i18n, t } from "../i18n/index.svelte";
  import { keyLabel, settingLabel } from "../lib/labels";
  import Row from "./controls/Row.svelte";
  import Slider from "./controls/Slider.svelte";
  import Toggle from "./controls/Toggle.svelte";

  let { config, tab }: { config: Config; tab: TabId } = $props();

  const work = $derived(working(config));
  const sections = $derived(TABS.find((x) => x.id === tab)?.sections ?? []);

  function label(s: SettingDef): string {
    return s.label ? t(s.label) : settingLabel(s.key.includes("::") ? s.key.slice(s.key.lastIndexOf("::") + 2) : s.key);
  }

  function set(s: SettingDef, v: unknown) {
    mutate(config, (d) => {
      const data = d.categories[categoryOf(s)];
      if (data) writeValue(data, s, v);
    });
  }

  function reset(s: SettingDef) {
    mutate(config, (d) => {
      const data = d.categories[categoryOf(s)];
      if (data) writeValue(data, s, undefined);
    });
  }

  /** Values the config holds that the catalog doesn't describe: still shown, still editable. */
  const extras = $derived.by(() => {
    const covered = coveredKeys();
    const out: { cat: Category; rows: EditRow[] }[] = [];
    for (const cat of TAB_CATEGORIES[tab]) {
      const data = work.categories[cat];
      if (!data || cat === "crosshair" || cat === "binds") continue;
      const rows = editRows(data).filter((r) => !covered.has(r.key) && !covered.has(r.key.slice(r.key.indexOf("]") + 1)));
      if (rows.length) out.push({ cat, rows });
    }
    return out;
  });

  function setExtra(cat: Category, key: string, v: unknown) {
    mutate(config, (d) => {
      const data = d.categories[cat];
      if (data) editRows(data).find((r) => r.key === key)?.set(v);
    });
  }

  function removeExtra(cat: Category, key: string) {
    mutate(config, (d) => {
      const data = d.categories[cat];
      if (data) editRows(data).find((r) => r.key === key)?.remove();
    });
  }

  // key capture for the voice keys
  let listening = $state<string | null>(null);
  let stopCapture: (() => void) | null = null;

  function listen(s: SettingDef) {
    stopCapture?.();
    listening = s.key;
    stopCapture = captureKey((key) => {
      listening = null;
      stopCapture = null;
      if (key) set(s, key);
    });
  }

  onDestroy(() => stopCapture?.());

  const fmt = (n: number, digits = 3) =>
    new Intl.NumberFormat(i18n.locale, { maximumFractionDigits: digits, useGrouping: false }).format(n);

  function typedNumber(s: SettingDef, el: HTMLInputElement, current: unknown) {
    const n = Number(el.value.replace(",", "."));
    if (el.value.trim() === "" || !Number.isFinite(n)) {
      el.value = typeof current === "number" ? fmt(current, 4) : "";
      return;
    }
    const v = Math.min(s.max ?? Infinity, Math.max(s.min ?? -Infinity, s.type === "int" ? Math.round(n) : n));
    set(s, v);
    el.value = fmt(v, 4);
  }
</script>

{#each sections as section (section.id)}
  {@const cats = [...new Set(section.settings.map(categoryOf))]}
  {@const missing = cats.filter((c) => !work.categories[c])}
  <section class="sec">
    <h3>{t(`sections.${section.id}`)}</h3>
    {#if section.hint}<p class="muted absent">{t(section.hint)}</p>{/if}
    {#if missing.length === cats.length}
      <p class="muted absent">{t("tabs.notInConfig")}</p>
    {/if}
    <ul class="rows" class:dim={missing.length === cats.length}>
      {#each section.settings as s (s.key)}
        {@const data = work.categories[categoryOf(s)] as CategoryData | undefined}
        {@const stored = readValue(data, s)}
        {@const value = stored ?? s.def}
        {@const known = s.def !== undefined && s.def !== null}
        {@const changed = stored !== undefined && (known ? !sameValue(stored, s.def) : s.store !== "gameIni")}
        {@const off = !data}
        <Row label={label(s)} hint={s.hint ? t(s.hint) : ""} {changed} onreset={off || s.store === "gameIni" ? undefined : () => reset(s)}>
          {#if s.control === "toggle" && (known || stored !== undefined)}
            <Toggle label={label(s)} checked={!!value} disabled={off} onchange={(v) => set(s, v)} />
          {:else if s.control === "toggle"}
            <select class="field sel" disabled={off} onchange={(e) => set(s, e.currentTarget.value === "1")}>
              <option value="" selected>{t("tabs.gameDefault")}</option>
              <option value="1">{t("common.on")}</option>
              <option value="0">{t("common.off")}</option>
            </select>
          {:else if s.control === "select" && s.options}
            {@const idx = s.options.findIndex((o) => (o.value === null ? value === undefined : value !== undefined && sameValue(o.value, value)))}
            <select
              class="field sel"
              disabled={off}
              value={idx < 0 ? "" : String(idx)}
              onchange={(e) => {
                const i = Number(e.currentTarget.value);
                if (s.options && e.currentTarget.value !== "") set(s, s.options[i].value ?? undefined);
              }}
            >
              {#if idx < 0}<option value="">{value === undefined ? t("tabs.gameDefault") : String(value)}</option>{/if}
              {#each s.options as o, i (i)}<option value={String(i)}>{o.label.includes(".") ? t(o.label) : o.label}</option>{/each}
            </select>
          {:else if s.control === "key"}
            <button
              class="key"
              class:listening={listening === s.key}
              disabled={off}
              title={t("editor.rebind")}
              onclick={() => listen(s)}
            >
              <span class:off={listening === s.key}
                >{typeof value === "string" && value ? keyLabel({ name: "", key: value }) : t("tabs.gameDefault")}</span
              ><span class:off={listening !== s.key} aria-hidden={listening !== s.key}>{t("editor.pressKey")}</span>
            </button>
          {:else if s.control === "slider" && typeof value === "number"}
            <Slider
              label={label(s)}
              {value}
              min={s.min ?? 0}
              max={s.max ?? 1}
              step={s.step ?? 0.01}
              scale={s.percent && (s.max ?? 1) <= 1 ? 100 : 1}
              unit={s.percent ? "%" : s.unit ? t(`units.${s.unit}`) : ""}
              disabled={off}
              onchange={(v) => set(s, v)}
            />
          {:else if s.control === "slider" || s.control === "number"}
            <input
              class="field numin num"
              inputmode="decimal"
              disabled={off}
              placeholder={t("tabs.gameDefault")}
              value={typeof value === "number" ? fmt(value, 4) : ""}
              aria-label={label(s)}
              onchange={(e) => typedNumber(s, e.currentTarget, value)}
              onkeydown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            />
          {:else}
            <input
              class="field textin"
              disabled={off}
              placeholder={t("tabs.gameDefault")}
              value={value === undefined ? "" : String(value)}
              aria-label={label(s)}
              onchange={(e) => set(s, e.currentTarget.value)}
            />
          {/if}
        </Row>
      {/each}
    </ul>
  </section>
{/each}

{#each extras as group (group.cat)}
  <section class="sec">
    <h3>{t("tabs.moreSettings")}</h3>
    <p class="muted absent">{t("tabs.moreSettingsHint")}</p>
    <ul class="rows">
      {#each group.rows as r (r.key)}
        <Row label={r.label} changed onreset={() => removeExtra(group.cat, r.key)}>
          {#if r.kind === "bool"}
            <Toggle label={r.label} checked={!!r.value} onchange={(v) => setExtra(group.cat, r.key, v)} />
          {:else if r.kind === "number" || r.kind === "int" || r.kind === "volume"}
            <input
              class="field numin num"
              inputmode="decimal"
              value={fmt(Number(r.value), 4)}
              aria-label={r.label}
              onchange={(e) => {
                const n = Number(e.currentTarget.value.replace(",", "."));
                if (Number.isFinite(n)) setExtra(group.cat, r.key, r.kind === "int" ? Math.round(n) : n);
              }}
            />
          {:else if r.kind === "select" && r.options}
            <select class="field sel" value={Number(r.value)} onchange={(e) => setExtra(group.cat, r.key, Number(e.currentTarget.value))}>
              {#each r.options as o, oi (oi)}<option value={oi}>{o}</option>{/each}
            </select>
          {:else}
            <input class="field textin" value={String(r.value ?? "")} aria-label={r.label} onchange={(e) => setExtra(group.cat, r.key, e.currentTarget.value)} />
          {/if}
        </Row>
      {/each}
    </ul>
  </section>
{/each}

<style>
  .sec {
    padding-top: 18px;
  }

  h3 {
    margin: 8px 0 6px;
    font-size: var(--fs-m);
  }

  .absent {
    margin-bottom: 6px;
    font-size: var(--fs-xs);
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .rows.dim {
    opacity: 0.55;
  }

  .field {
    height: 32px;
    padding: 0 10px;
    font-size: var(--fs-s);
  }

  .sel {
    width: auto;
    min-width: 160px;
    max-width: 260px;
    cursor: pointer;
  }

  .numin {
    width: 110px;
    text-align: end;
  }

  .textin {
    width: 200px;
  }

  .key {
    display: inline-grid;
    min-width: 150px;
    height: 30px;
    padding: 0 10px;
    border: 1px solid var(--line);
    border-bottom-width: 2px;
    border-radius: var(--r-s);
    background: var(--raised);
    font-size: var(--fs-xs);
    font-weight: 560;
    white-space: nowrap;
    cursor: pointer;
    transition: border-color var(--t-1) var(--ease);
  }

  .key > span {
    grid-area: 1 / 1;
    align-self: center;
  }

  .key > .off {
    visibility: hidden;
  }

  .key:hover:not(:disabled) {
    border-color: var(--ink-3);
  }

  .key.listening {
    border-color: var(--signal);
    color: var(--signal-text);
  }
</style>
