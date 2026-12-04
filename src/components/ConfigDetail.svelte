<script lang="ts" module>
  import type { TabId } from "../lib/catalog";
  /** The open tab stays the same when switching between configs. */
  const ui = $state({ tab: "general" as TabId });
</script>

<script lang="ts">
  import { fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { api, type Category, type Config } from "../lib/api";
  import { app, editor, editorDirty, errText, loadConfigs, mutate, stopEditing, toast, working } from "../lib/state.svelte";
  import { crosshairData } from "../lib/crosshair";
  import { catTitle, mappingsOf, presentCategories } from "../lib/labels";
  import { TABS, TAB_CATEGORIES } from "../lib/catalog";
  import { longDate } from "../lib/format";
  import { dur } from "../lib/prefs.svelte";
  import { t, tp } from "../i18n/index.svelte";
  import CrosshairPlate from "./CrosshairPlate.svelte";
  import ApplyDialog from "./ApplyDialog.svelte";
  import ShareDialog from "./ShareDialog.svelte";
  import SyncDialog from "./SyncDialog.svelte";
  import Modal from "./Modal.svelte";
  import CrosshairTab from "./CrosshairTab.svelte";
  import ControlsTab from "./ControlsTab.svelte";
  import SettingsTab from "./SettingsTab.svelte";

  let { config }: { config: Config } = $props();

  let name = $state(config.name);
  let note = $state(config.note);
  let dialog = $state<"" | "apply" | "sync" | "share" | "delete">("");
  let saving = $state(false);

  const work = $derived(working(config));
  const dirty = $derived(editor.id === config.id && editorDirty());
  const xh = $derived(crosshairData(work));
  const current = $derived(xh ? (xh.profiles[xh.currentProfile] ?? xh.profiles[0]) : null);
  const cats = $derived(presentCategories(work));
  const tabIndex = $derived(TABS.findIndex((x) => x.id === ui.tab));

  // ---------- does applying change anything? ----------

  let preview = $state<{ id: string; diff: Record<string, number | null> } | null>(null);
  // primitives, so the status poll (a new object every few seconds) doesn't re-run the check
  const riotOk = $derived(!!app.status?.riotClient);
  const who = $derived(app.status?.account?.puuid ?? "");

  $effect(() => {
    const id = config.id;
    void app.settingsRev;
    void config; // a saved edit replaces the object
    if (!riotOk || !who) {
      preview = null;
      return;
    }
    let gone = false;
    api.previewApply(id).then(
      (items) => {
        if (!gone) preview = { id, diff: Object.fromEntries(items.map((d) => [d.category, d.changes])) };
      },
      () => {},
    );
    return () => (gone = true);
  });

  const matches = $derived.by(() => {
    if (!preview || preview.id !== config.id) return false;
    const n = Object.values(preview.diff);
    return n.some((x) => x !== null) && n.every((x) => !x);
  });
  const canApply = $derived(!!app.status?.riotClient && !app.status.valorantRunning && !dirty && !matches);
  const applyHint = $derived(
    !app.status?.riotClient
      ? t("detail.needClient")
      : app.status.valorantRunning
        ? t("detail.closeGame")
        : dirty
          ? t("tabs.saveFirst")
          : matches
            ? t("tabs.alreadyApplied")
            : "",
  );

  // ---------- meta ----------

  async function saveMeta() {
    if (name.trim() === config.name && note.trim() === config.note) return;
    try {
      await api.updateConfig(config.id, name, note);
      await loadConfigs();
    } catch (e) {
      toast(errText(e), "error");
    }
  }

  async function remove() {
    const gone = config.name;
    try {
      await api.deleteConfig(config.id);
      dialog = "";
      if (editor.id === config.id) stopEditing();
      await loadConfigs();
      toast(t("detail.deleted", { name: gone }));
    } catch (e) {
      toast(errText(e), "error");
    }
  }

  // ---------- draft ----------

  async function save(asCopy: boolean) {
    if (!editor.draft) return;
    saving = true;
    try {
      const out: Config = {
        ...$state.snapshot(editor.draft),
        name: asCopy ? `${config.name} ${t("editor.copySuffix")}` : config.name,
        note: config.note,
      };
      const saved = await api.saveConfigEdit(out, asCopy);
      stopEditing();
      await loadConfigs(saved.id);
      toast(asCopy ? t("editor.savedCopy", { name: saved.name }) : t("editor.saved"));
    } catch (e) {
      toast(errText(e), "error");
    } finally {
      saving = false;
    }
  }

  function toggleCategory(c: Category, on: boolean) {
    mutate(config, (d) => {
      if (on) d.categories[c] = structuredClone($state.snapshot(config.categories[c])) ?? {};
      else delete d.categories[c];
    });
  }

  function onKeydown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && dirty && !saving) {
      e.preventDefault();
      save(false);
    }
  }

  function settingsCount(cat: Category): number {
    const d = work.categories[cat];
    if (!d) return 0;
    return (
      (d.settings?.length ?? 0) +
      Object.keys(d.riotIni ?? {}).length +
      Object.keys(d.gameIni ?? {}).length +
      mappingsOf(d).length
    );
  }
</script>

<svelte:window onkeydown={onKeydown} />

<article class="detail">
  <header class="head">
    <CrosshairPlate set={current?.primary} width={184} height={124} scale={3} ties label={t("detail.currentCrosshair")} />
    <div class="ident">
      <div class="titlerow">
      <input
        class="title"
        dir="auto"
        bind:value={name}
        onblur={saveMeta}
        onkeydown={(e) => e.key === "Enter" && (e.currentTarget as HTMLInputElement).blur()}
        aria-label={t("detail.nameLabel")}
        maxlength="80"
      />
        <button class="icon danger" title={t("detail.deleteConfig")} aria-label={t("detail.deleteConfig")} onclick={() => (dialog = "delete")}>
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"
            ><path
              d="M4 6h12M8 6V4h4v2M6 6l.8 10h6.4L14 6M8.5 9v4.5M11.5 9v4.5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            /></svg
          >
        </button>
      </div>
      <p class="meta muted">
        {#if config.source && config.origin === "local"}
          {t("detail.fromLocalCopy", { account: config.source, date: longDate(config.createdAt) })}
        {:else if config.source}
          {t("detail.fromAccount", { account: config.source, date: longDate(config.createdAt) })}
        {:else}
          {t("detail.imported", { date: longDate(config.createdAt) })}
        {/if}
      </p>
      <textarea
        class="note"
        bind:value={note}
        onblur={saveMeta}
        rows="2"
        placeholder={t("detail.notePlaceholder")}
        aria-label={t("detail.noteLabel")}
        maxlength="400"
      ></textarea>
      <div class="actions">
        <button class="btn primary" disabled={!canApply} title={applyHint} onclick={() => (dialog = "apply")}>
          {t("detail.apply")}
        </button>
        <button class="btn" onclick={() => (dialog = "sync")} disabled={!!app.status?.valorantRunning || dirty} title={dirty ? t("tabs.saveFirst") : ""}>
          {t("detail.toAccounts")}
        </button>
        <button class="btn" onclick={() => (dialog = "share")} disabled={dirty} title={dirty ? t("tabs.saveFirst") : ""}>
          {t("detail.share")}
        </button>
      </div>
      <p class="applied" class:on={matches && !dirty} aria-live="polite">
        {#if matches && !dirty}<span in:fade={{ duration: dur(160) }}>✓ {t("tabs.alreadyApplied")}</span>{/if}
      </p>
    </div>
  </header>

  <div class="tabs" role="tablist" aria-label={t("tabs.label")} style:--i={tabIndex} style:--n={TABS.length}>
    {#each TABS as tab (tab.id)}
      {@const included = TAB_CATEGORIES[tab.id].some((c) => work.categories[c])}
      <button
        role="tab"
        aria-selected={ui.tab === tab.id}
        class:on={ui.tab === tab.id}
        class:absent={!included}
        onclick={() => (ui.tab = tab.id)}
      >
        {t(`tabs.${tab.id}`)}
      </button>
    {/each}
    <span class="bar" aria-hidden="true"></span>
  </div>

  <div class="scope">
    <span class="muted">{t("tabs.inConfig")}</span>
    {#each TAB_CATEGORIES[ui.tab] as c (c)}
      {@const on = !!work.categories[c]}
      <label class="chip" class:on title={on ? t("tabs.categoryOnHint") : t("tabs.categoryOffHint")}>
        <input type="checkbox" checked={on} onchange={(e) => toggleCategory(c, e.currentTarget.checked)} />
        {catTitle(c)}
      </label>
    {/each}
  </div>

  {#key ui.tab}
    <div class="panel" role="tabpanel" in:fly={{ y: 6, duration: dur(180), easing: cubicOut }}>
      {#if ui.tab === "crosshair"}
        <CrosshairTab {config} />
      {:else if ui.tab === "controls"}
        <SettingsTab {config} tab="controls" />
        <ControlsTab {config} />
      {:else}
        <SettingsTab {config} tab={ui.tab} />
      {/if}
    </div>
  {/key}

  <p class="foot muted">
    {tp("plural.categories", cats.length)}, {tp(
      "plural.values",
      cats.reduce((n, c) => n + settingsCount(c), 0),
    )}{#if config.settingsVersion}, {t("detail.gameVersion", { v: config.settingsVersion })}{/if}
  </p>

  {#if dirty}
    <div class="savebar" transition:fly={{ y: 24, duration: dur(200), easing: cubicOut }}>
      <span class="state">{t("editor.unsaved")}</span>
      <button class="btn" onclick={stopEditing} disabled={saving}>{t("tabs.discard")}</button>
      <button class="btn" onclick={() => save(true)} disabled={saving}>{t("editor.saveCopy")}</button>
      <button class="btn primary" onclick={() => save(false)} disabled={saving}>{t("editor.save")}</button>
    </div>
  {/if}
</article>

{#if dialog === "apply"}
  <ApplyDialog {config} onclose={() => (dialog = "")} />
{:else if dialog === "sync"}
  <SyncDialog {config} onclose={() => (dialog = "")} />
{:else if dialog === "share"}
  <ShareDialog {config} onclose={() => (dialog = "")} />
{:else if dialog === "delete"}
  <Modal title={t("detail.deleteTitle", { name: config.name })} onclose={() => (dialog = "")} width={440}>
    <p class="muted">{t("detail.deleteText")}</p>
    {#snippet footer()}
      <button class="btn" onclick={() => (dialog = "")}>{t("common.cancel")}</button>
      <button class="btn primary" onclick={remove}>{t("common.delete")}</button>
    {/snippet}
  </Modal>
{/if}

<style>
  .detail {
    max-width: 920px;
    padding: 28px 28px 0;
  }

  .head {
    display: flex;
    gap: 24px;
    align-items: flex-start;
    padding-bottom: 20px;
  }

  .ident {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .title {
    width: 100%;
    margin-block: -4px 0;
    margin-inline: -8px 0;
    padding: 2px 8px;
    border: 1px solid transparent;
    border-radius: var(--r-m);
    background: transparent;
    font-size: 24px;
    font-weight: 640;
    font-variation-settings: "SHRP" 100;
    letter-spacing: -0.01em;
    text-overflow: ellipsis;
    outline: none;
    transition:
      border-color var(--t-1) var(--ease),
      background-color var(--t-1) var(--ease);
  }

  .title:hover {
    border-color: var(--line);
  }

  .title:focus {
    border-color: var(--ink-2);
    background: var(--bg);
  }

  .meta {
    font-size: var(--fs-s);
  }

  .note {
    width: 100%;
    margin-inline-start: -8px;
    padding: 6px 8px;
    border: 1px solid transparent;
    border-radius: var(--r-m);
    background: transparent;
    resize: none;
    font-size: var(--fs-s);
    outline: none;
    transition:
      border-color var(--t-1) var(--ease),
      background-color var(--t-1) var(--ease);
  }

  .note:hover {
    border-color: var(--line);
  }

  .note:focus {
    border-color: var(--ink-2);
    background: var(--bg);
  }

  .note::placeholder {
    color: var(--ink-3);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 6px;
  }

  .titlerow {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .icon {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex: none;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--r-m);
    background: transparent;
    color: var(--ink-3);
    cursor: pointer;
    transition:
      background-color var(--t-1) var(--ease),
      color var(--t-1) var(--ease);
  }

  .icon.danger:hover {
    background: color-mix(in srgb, var(--danger) 12%, transparent);
    color: var(--danger);
  }

  .applied {
    min-height: 18px;
    font-size: var(--fs-xs);
    color: var(--ok);
  }

  /* ---------- tabs ---------- */

  .tabs {
    position: relative;
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    border-bottom: 1px solid var(--line);
  }

  .tabs button {
    height: 44px;
    padding: 0 8px;
    border: 0;
    background: transparent;
    color: var(--ink-2);
    font-size: var(--fs-m);
    font-weight: 560;
    cursor: pointer;
    transition: color var(--t-1) var(--ease);
  }

  .tabs button:hover {
    color: var(--ink);
  }

  .tabs button.on {
    color: var(--ink);
  }

  .tabs button.absent {
    color: var(--ink-3);
  }

  .tabs .bar {
    position: absolute;
    bottom: -1px;
    inset-inline-start: 0;
    width: calc(100% / var(--n));
    height: 2px;
    background: var(--signal);
    transform: translateX(calc(var(--i) * 100%));
    transition: transform var(--t-3) var(--ease);
  }

  :global([dir="rtl"]) .tabs .bar {
    transform: translateX(calc(var(--i) * -100%));
  }

  .scope {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 14px 0 4px;
    font-size: var(--fs-s);
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 28px;
    padding: 0 10px;
    border: 1px solid var(--line);
    border-radius: 14px;
    color: var(--ink-2);
    cursor: pointer;
    transition:
      border-color var(--t-1) var(--ease),
      background-color var(--t-1) var(--ease),
      color var(--t-1) var(--ease);
  }

  .chip.on {
    border-color: color-mix(in srgb, var(--signal) 60%, var(--line));
    background: color-mix(in srgb, var(--signal) 10%, transparent);
    color: var(--ink);
  }

  .chip input {
    width: 14px;
    height: 14px;
    margin: 0;
    accent-color: var(--signal);
  }

  .panel {
    min-height: 240px;
  }

  .foot {
    padding: 24px 0 28px;
    font-size: var(--fs-xs);
  }

  /* ---------- save bar ---------- */

  .savebar {
    position: sticky;
    bottom: 0;
    z-index: 5;
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 -28px;
    padding: 14px 28px;
    border-top: 1px solid var(--line);
    background: color-mix(in srgb, var(--bg) 92%, transparent);
    backdrop-filter: blur(8px);
  }

  .state {
    margin-inline-end: auto;
    font-size: var(--fs-s);
    color: var(--warn);
  }
</style>
