<script lang="ts">
  import type { Config } from "../lib/api";
  import type { CrosshairSet, LineSet, Profile, RGBA } from "../lib/crosshair";
  import { mutate, working } from "../lib/state.svelte";
  import { deleteProfile, readCrosshair, updateCrosshair } from "../lib/edit";
  import { t } from "../i18n/index.svelte";
  import CrosshairPlate from "./CrosshairPlate.svelte";
  import Segmented from "./Segmented.svelte";
  import Row from "./controls/Row.svelte";
  import Slider from "./controls/Slider.svelte";
  import Toggle from "./controls/Toggle.svelte";

  let { config }: { config: Config } = $props();

  const work = $derived(working(config));
  const data = $derived(work.categories.crosshair);
  const xh = $derived(data ? readCrosshair(data) : null);

  /** The profile open in the editor (not necessarily the one selected in game). */
  let open = $state<number | null>(null);
  const index = $derived(xh ? Math.min(open ?? xh.currentProfile, xh.profiles.length - 1) : 0);
  const profile = $derived(xh?.profiles[index] as (Profile & Record<string, unknown>) | undefined);

  let part = $state<"primary" | "ads" | "sniper">("primary");
  /** The game shows the aim-down-sights and sniper tabs only with Use Advanced Options on. */
  const advanced = $derived(!!profile?.bUseAdvancedOptions);
  const view = $derived(advanced ? part : "primary");

  const COLORS: [string, RGBA][] = [
    ["white", { r: 255, g: 255, b: 255, a: 255 }],
    ["green", { r: 0, g: 255, b: 0, a: 255 }],
    ["yellowGreen", { r: 127, g: 255, b: 0, a: 255 }],
    ["greenYellow", { r: 223, g: 255, b: 0, a: 255 }],
    ["yellow", { r: 255, g: 255, b: 0, a: 255 }],
    ["cyan", { r: 0, g: 255, b: 255, a: 255 }],
    ["pink", { r: 255, g: 0, b: 255, a: 255 }],
    ["red", { r: 255, g: 0, b: 0, a: 255 }],
  ];

  const sameRgb = (a: RGBA | undefined, b: RGBA) => !!a && a.r === b.r && a.g === b.g && a.b === b.b;
  const hex = (c: RGBA | undefined) =>
    c ? "#" + [c.r, c.g, c.b].map((n) => Math.round(n).toString(16).padStart(2, "0")).join("") : "#ffffff";
  const fromHex = (h: string): RGBA | null => {
    const m = h.trim().match(/^#?([0-9a-f]{6})$/i);
    if (!m) return null;
    const n = parseInt(m[1], 16);
    return { r: n >> 16, g: (n >> 8) & 255, b: n & 255, a: 255 };
  };

  function edit(fn: (p: Profile & Record<string, unknown>) => void) {
    const i = index;
    mutate(config, (d) => updateCrosshair(d.categories.crosshair!, (x) => fn(x.profiles[i] as Profile & Record<string, unknown>)));
  }

  function setOf(p: Profile & Record<string, unknown>): CrosshairSet & Record<string, unknown> {
    return (view === "ads" ? p.aDS : p.primary) as CrosshairSet & Record<string, unknown>;
  }

  function setField(k: string, v: unknown) {
    edit((p) => (setOf(p)[k] = v));
  }

  function setLine(which: "innerLines" | "outerLines", k: keyof LineSet | string, v: unknown) {
    edit((p) => ((setOf(p)[which] as unknown as Record<string, unknown>)[k] = v));
  }

  function pickColor(c: RGBA) {
    edit((p) => {
      const s = setOf(p);
      s.color = { ...c };
      s.bUseCustomColor = false;
    });
  }

  function customColor(h: string) {
    const c = fromHex(h);
    if (!c) return;
    edit((p) => {
      const s = setOf(p);
      s.colorCustom = c;
      s.bUseCustomColor = true;
    });
  }

  function sniperField(k: string, v: unknown) {
    edit((p) => ((p.sniper as Record<string, unknown>)[k] = v));
  }

  function select(i: number) {
    mutate(config, (d) => updateCrosshair(d.categories.crosshair!, (x) => (x.currentProfile = i)));
  }

  function duplicate(i: number) {
    mutate(config, (d) =>
      updateCrosshair(d.categories.crosshair!, (x) => {
        const copy = structuredClone(x.profiles[i]);
        copy.profileName = `${copy.profileName} ${t("editor.copySuffix")}`.slice(0, 40);
        x.profiles.splice(i + 1, 0, copy);
      }),
    );
    open = i + 1;
  }

  function remove(i: number) {
    mutate(config, (d) => updateCrosshair(d.categories.crosshair!, (x) => deleteProfile(x, i)));
    if (open !== null && open >= i) open = Math.max(0, open - 1);
  }

  function rename(i: number, el: HTMLInputElement) {
    const v = el.value.trim().slice(0, 40);
    if (!v) {
      el.value = xh?.profiles[i]?.profileName ?? "";
      return;
    }
    mutate(config, (d) => updateCrosshair(d.categories.crosshair!, (x) => (x.profiles[i].profileName = v)));
  }

  const adsCopies = $derived(!!profile && profile.bUsePrimaryCrosshairForADS !== false);
  const set = $derived(profile ? ((view === "ads" ? profile.aDS : profile.primary) as CrosshairSet & Record<string, unknown>) : null);
  const sniper = $derived((profile?.sniper ?? null) as Record<string, unknown> | null);

  /** What the big preview shows for the part being edited. */
  const preview = $derived.by((): CrosshairSet | null => {
    if (!profile) return null;
    if (view === "sniper" && sniper) {
      const custom = !!sniper.bUseCustomCenterDotColor;
      const c = (custom ? sniper.centerDotColorCustom : sniper.centerDotColor) as RGBA;
      const none = { lineThickness: 0, lineLength: 0, lineLengthVertical: 0, lineOffset: 0, bAllowVertScaling: false, opacity: 0, bShowLines: false };
      return {
        color: c,
        colorCustom: c,
        bUseCustomColor: false,
        bHasOutline: false,
        outlineThickness: 0,
        outlineColor: c,
        outlineOpacity: 0,
        centerDotSize: Number(sniper.centerDotSize ?? 1),
        centerDotOpacity: Number(sniper.centerDotOpacity ?? 1),
        bDisplayCenterDot: !!sniper.bDisplayCenterDot,
        bHideCrosshair: false,
        innerLines: none,
        outerLines: none,
      };
    }
    return view === "ads" && adsCopies ? profile.primary : (set as CrosshairSet);
  });
</script>

{#if !data}
  <p class="muted note">{t("tabs.notInConfig")}</p>
{:else if !xh || xh.profiles.length === 0}
  <p class="muted note">{t("detail.defaultCrosshair")}</p>
{:else}
  <div class="layout">
    <ul class="profiles" aria-label={t("xh.profiles")}>
      {#each xh.profiles as p, i (i)}
        <li class:open={i === index}>
          <button class="pick" onclick={() => (open = i)} aria-pressed={i === index}>
            <CrosshairPlate set={p.primary} width={96} height={60} scale={2} label={p.profileName} />
            <span class="pname">{p.profileName}</span>
            {#if i === xh.currentProfile}<span class="badge">{t("xh.inGame")}</span>{/if}
          </button>
        </li>
      {/each}
    </ul>

    {#if profile}
      <div class="editor">
        <div class="top">
          <CrosshairPlate set={preview} width={260} height={150} scale={4} ties label={profile.profileName} />
          <div class="pmeta">
            <input
              class="name"
              value={profile.profileName}
              maxlength="40"
              aria-label={t("editor.profileName")}
              onchange={(e) => rename(index, e.currentTarget)}
              onkeydown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            />
            <div class="pactions">
              <button class="btn small" disabled={index === xh.currentProfile} onclick={() => select(index)}>
                {index === xh.currentProfile ? t("xh.inGame") : t("editor.makeCurrent")}
              </button>
              <button class="btn small" onclick={() => duplicate(index)}>{t("xh.duplicate")}</button>
              <button class="btn small ghost danger" disabled={xh.profiles.length < 2} onclick={() => remove(index)}>
                {t("editor.deleteProfile")}
              </button>
            </div>
          </div>
        </div>

        <ul class="rows">
          <Row label={t("xh.advanced")} hint={t("xh.advancedHint")}>
            <Toggle label={t("xh.advanced")} checked={advanced} onchange={(v) => edit((p) => (p.bUseAdvancedOptions = v))} />
          </Row>
        </ul>

        {#if advanced}
          <Segmented
            bind:value={part}
            label={t("xh.part")}
            options={[
              { value: "primary", label: t("xh.primary") },
              { value: "ads", label: t("xh.ads") },
              { value: "sniper", label: t("xh.sniper") },
            ]}
          />
        {/if}

        {#if view === "ads"}
          <ul class="rows">
            <Row label={t("xh.adsCopy")} hint={t("xh.adsCopyHint")}>
              <Toggle label={t("xh.adsCopy")} checked={adsCopies} onchange={(v) => edit((p) => (p.bUsePrimaryCrosshairForADS = v))} />
            </Row>
          </ul>
        {/if}

        {#if view === "sniper" && sniper}
          <h4>{t("xh.sniperDot")}</h4>
          <ul class="rows">
            <Row label={t("xh.centerDot")}>
              <Toggle label={t("xh.centerDot")} checked={!!sniper.bDisplayCenterDot} onchange={(v) => sniperField("bDisplayCenterDot", v)} />
            </Row>
            <Row label={t("xh.color")}>
              {@render swatches(
                (sniper.bUseCustomCenterDotColor ? sniper.centerDotColorCustom : sniper.centerDotColor) as RGBA,
                !!sniper.bUseCustomCenterDotColor,
                (c) => edit((p) => {
                  const s = p.sniper as Record<string, unknown>;
                  s.centerDotColor = { ...c };
                  s.bUseCustomCenterDotColor = false;
                }),
                (h) => {
                  const c = fromHex(h);
                  if (c)
                    edit((p) => {
                      const s = p.sniper as Record<string, unknown>;
                      s.centerDotColorCustom = c;
                      s.bUseCustomCenterDotColor = true;
                    });
                },
              )}
            </Row>
            <Row label={t("xh.centerDotOpacity")}>
              <Slider label={t("xh.centerDotOpacity")} value={Number(sniper.centerDotOpacity ?? 1)} min={0} max={1} step={0.001} onchange={(v) => sniperField("centerDotOpacity", v)} />
            </Row>
            <Row label={t("xh.centerDotThickness")}>
              <Slider label={t("xh.centerDotThickness")} value={Number(sniper.centerDotSize ?? 1)} min={0} max={4} step={0.001} onchange={(v) => sniperField("centerDotSize", v)} />
            </Row>
          </ul>
        {:else if set && !(view === "ads" && adsCopies)}
          <h4>{t("xh.crosshair")}</h4>
          <ul class="rows">
            <Row label={t("xh.color")}>
              {@render swatches(set.bUseCustomColor ? set.colorCustom : set.color, !!set.bUseCustomColor, pickColor, customColor)}
            </Row>
            <Row label={t("xh.outlines")}>
              <Toggle label={t("xh.outlines")} checked={!!set.bHasOutline} onchange={(v) => setField("bHasOutline", v)} />
            </Row>
            {#if set.bHasOutline}
              <Row label={t("xh.outlineOpacity")}>
                <Slider label={t("xh.outlineOpacity")} value={set.outlineOpacity} min={0} max={1} step={0.001} onchange={(v) => setField("outlineOpacity", v)} />
              </Row>
              <Row label={t("xh.outlineThickness")}>
                <Slider label={t("xh.outlineThickness")} value={set.outlineThickness} min={1} max={6} step={1} onchange={(v) => setField("outlineThickness", v)} />
              </Row>
            {/if}
            <Row label={t("xh.centerDot")}>
              <Toggle label={t("xh.centerDot")} checked={!!set.bDisplayCenterDot} onchange={(v) => setField("bDisplayCenterDot", v)} />
            </Row>
            {#if set.bDisplayCenterDot}
              <Row label={t("xh.centerDotOpacity")}>
                <Slider label={t("xh.centerDotOpacity")} value={set.centerDotOpacity} min={0} max={1} step={0.001} onchange={(v) => setField("centerDotOpacity", v)} />
              </Row>
              <Row label={t("xh.centerDotThickness")}>
                <Slider label={t("xh.centerDotThickness")} value={set.centerDotSize} min={1} max={6} step={1} onchange={(v) => setField("centerDotSize", v)} />
              </Row>
            {/if}
            {#if view === "primary"}
              <Row label={t("xh.fade")}>
                <Toggle label={t("xh.fade")} checked={!!set.bFadeCrosshairWithFiringError} onchange={(v) => setField("bFadeCrosshairWithFiringError", v)} />
              </Row>
              <Row label={t("xh.spectated")}>
                <Toggle label={t("xh.spectated")} checked={set.bShowSpectatedPlayerCrosshair !== false} onchange={(v) => setField("bShowSpectatedPlayerCrosshair", v)} />
              </Row>
              <Row label={t("xh.hide")}>
                <Toggle label={t("xh.hide")} checked={!!set.bHideCrosshair} onchange={(v) => setField("bHideCrosshair", v)} />
              </Row>
            {/if}
          </ul>

          {#each ["innerLines", "outerLines"] as const as which (which)}
            {@const l = set[which] as LineSet & Record<string, unknown>}
            {#if l}
              <h4>{t(`xh.${which}`)}</h4>
              <ul class="rows">
                <Row label={t("xh.showLines")}>
                  <Toggle label={t("xh.showLines")} checked={!!l.bShowLines} onchange={(v) => setLine(which, "bShowLines", v)} />
                </Row>
                {#if l.bShowLines}
                  <Row label={t("xh.opacity")}>
                    <Slider label={t("xh.opacity")} value={l.opacity} min={0} max={1} step={0.001} onchange={(v) => setLine(which, "opacity", v)} />
                  </Row>
                  <Row label={t("xh.length")}>
                    <Slider label={t("xh.length")} value={l.lineLength} min={0} max={20} step={1} onchange={(v) => setLine(which, "lineLength", v)} />
                  </Row>
                  <Row label={t("xh.separateVertical")}>
                    <Toggle label={t("xh.separateVertical")} checked={!!l.bAllowVertScaling} onchange={(v) => setLine(which, "bAllowVertScaling", v)} />
                  </Row>
                  {#if l.bAllowVertScaling}
                    <Row label={t("xh.verticalLength")}>
                      <Slider label={t("xh.verticalLength")} value={l.lineLengthVertical} min={0} max={20} step={1} onchange={(v) => setLine(which, "lineLengthVertical", v)} />
                    </Row>
                  {/if}
                  <Row label={t("xh.thickness")}>
                    <Slider label={t("xh.thickness")} value={l.lineThickness} min={0} max={10} step={1} onchange={(v) => setLine(which, "lineThickness", v)} />
                  </Row>
                  <Row label={t("xh.offset")}>
                    <Slider label={t("xh.offset")} value={l.lineOffset} min={0} max={which === "outerLines" ? 40 : 20} step={1} onchange={(v) => setLine(which, "lineOffset", v)} />
                  </Row>
                  <Row label={t("xh.movementError")}>
                    <Toggle label={t("xh.movementError")} checked={!!l.bShowMovementError} onchange={(v) => setLine(which, "bShowMovementError", v)} />
                  </Row>
                  {#if l.bShowMovementError}
                    <Row label={t("xh.movementMultiplier")}>
                      <Slider label={t("xh.movementMultiplier")} value={Number(l.movementErrorScale ?? 1)} min={0} max={3} step={0.001} onchange={(v) => setLine(which, "movementErrorScale", v)} />
                    </Row>
                  {/if}
                  <Row label={t("xh.firingError")}>
                    <Toggle label={t("xh.firingError")} checked={!!l.bShowShootingError} onchange={(v) => setLine(which, "bShowShootingError", v)} />
                  </Row>
                  {#if l.bShowShootingError}
                    <Row label={t("xh.firingMultiplier")}>
                      <Slider label={t("xh.firingMultiplier")} value={Number(l.firingErrorScale ?? 1)} min={0} max={3} step={0.001} onchange={(v) => setLine(which, "firingErrorScale", v)} />
                    </Row>
                  {/if}
                {/if}
              </ul>
            {/if}
          {/each}
        {/if}
      </div>
    {/if}
  </div>
{/if}

{#snippet swatches(current: RGBA | undefined, custom: boolean, pick: (c: RGBA) => void, setCustom: (h: string) => void)}
  <div class="swatches">
    {#each COLORS as [name, c] (name)}
      <button
        class="sw"
        class:on={!custom && sameRgb(current, c)}
        style:--c={hex(c)}
        title={t(`xh.colors.${name}`)}
        aria-label={t(`xh.colors.${name}`)}
        onclick={() => pick(c)}
      ></button>
    {/each}
    <label class="sw custom" class:on={custom} title={t("xh.custom")} style:--c={hex(current)}>
      <input type="color" value={hex(current)} oninput={(e) => setCustom(e.currentTarget.value)} aria-label={t("xh.custom")} />
    </label>
    <input
      class="hexin num"
      value={hex(current).toUpperCase()}
      aria-label={t("xh.custom")}
      onchange={(e) => setCustom(e.currentTarget.value)}
      onkeydown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      maxlength="7"
    />
  </div>
{/snippet}

<style>
  .note {
    padding: 24px 0;
  }

  .layout {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding-top: 16px;
  }

  .profiles {
    display: flex;
    gap: 8px;
    margin: 0 -6px;
    padding: 0 0 6px;
    overflow-x: auto;
    list-style: none;
  }

  .profiles li {
    width: 112px;
    flex: none;
  }

  .pick {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    width: 100%;
    padding: 6px;
    border: 1px solid transparent;
    border-radius: var(--r-m);
    background: transparent;
    text-align: start;
    cursor: pointer;
    transition:
      background-color var(--t-1) var(--ease),
      border-color var(--t-1) var(--ease);
  }

  .pick:hover {
    background: var(--raised);
  }

  li.open .pick {
    border-color: var(--signal);
    background: var(--raised);
  }

  .pname {
    max-width: 100%;
    overflow: hidden;
    font-size: var(--fs-xs);
    font-weight: 540;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .badge {
    font-size: 11px;
    color: var(--signal-text);
  }

  .editor {
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
  }

  .top {
    display: flex;
    gap: 20px;
    align-items: flex-start;
  }

  .pmeta {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
    flex: 1;
  }

  .name {
    width: 100%;
    margin-inline-start: -8px;
    padding: 4px 8px;
    border: 1px solid transparent;
    border-radius: var(--r-m);
    background: transparent;
    font-size: var(--fs-l);
    font-weight: 620;
    outline: none;
    transition:
      border-color var(--t-1) var(--ease),
      background-color var(--t-1) var(--ease);
  }

  .name:hover {
    border-color: var(--line);
  }

  .name:focus {
    border-color: var(--ink-2);
    background: var(--bg);
  }

  .pactions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  h4 {
    margin: 10px 0 -6px;
    font-size: var(--fs-s);
    font-weight: 620;
    color: var(--ink-2);
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .swatches {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .sw {
    position: relative;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 2px solid var(--bg);
    border-radius: 50%;
    background: var(--c);
    box-shadow: 0 0 0 1px var(--line);
    cursor: pointer;
    transition: box-shadow var(--t-1) var(--ease);
  }

  .sw.on {
    box-shadow: 0 0 0 2px var(--signal);
  }

  .sw.custom {
    background: conic-gradient(red, yellow, lime, cyan, blue, magenta, red);
  }

  .sw.custom.on {
    background: var(--c);
  }

  .sw input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }

  .hexin {
    width: 82px;
    height: 30px;
    margin-inline-start: 6px;
    padding: 0 8px;
    border: 1px solid var(--line);
    border-radius: var(--r-s);
    background: var(--bg);
    font-size: var(--fs-s);
    outline: none;
  }

  .hexin:focus {
    border-color: var(--ink-2);
  }
</style>
