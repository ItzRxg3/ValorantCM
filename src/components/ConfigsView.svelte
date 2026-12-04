<script lang="ts">
  import { accountLabel, app } from "../lib/state.svelte";
  import SnapshotDialog from "./SnapshotDialog.svelte";
  import ConfigList from "./ConfigList.svelte";
  import ConfigDetail from "./ConfigDetail.svelte";
  import ImportDialog from "./ImportDialog.svelte";
  import CrosshairPlate from "./CrosshairPlate.svelte";
  import { fade } from "svelte/transition";
  import { message, t } from "../i18n/index.svelte";
  import { dur } from "../lib/prefs.svelte";

  let importing = $state(false);
  let snapping = $state(false);
  const snap = () => (snapping = true);

  const canRead = $derived(!!app.status?.riotClient);
  const current = $derived(app.configs.find((c) => c.id === app.selectedId));

  const demo = {
    color: { r: 255, g: 255, b: 255, a: 255 },
    colorCustom: { r: 255, g: 255, b: 255, a: 255 },
    bUseCustomColor: false,
    bHasOutline: true,
    outlineThickness: 1,
    outlineColor: { r: 0, g: 0, b: 0, a: 255 },
    outlineOpacity: 0.5,
    centerDotSize: 2,
    centerDotOpacity: 1,
    bDisplayCenterDot: false,
    bHideCrosshair: false,
    innerLines: { lineThickness: 2, lineLength: 6, lineLengthVertical: 6, lineOffset: 3, bAllowVertScaling: false, opacity: 0.8, bShowLines: true },
    outerLines: { lineThickness: 0, lineLength: 0, lineLengthVertical: 0, lineOffset: 0, bAllowVertScaling: false, opacity: 0, bShowLines: false },
  };

</script>

<div class="view">
  <header class="bar">
    <h1>{t("configs.title")}</h1>
    <div class="actions">
      <button class="btn" onclick={() => (importing = true)}>{t("configs.import")}</button>
      <button
        class="btn primary"
        disabled={!canRead || snapping}
        title={canRead ? t("configs.saveCurrentHint") : message(app.status?.message ?? "")}
        onclick={snap}
      >
        {t("configs.saveCurrent")}
      </button>
    </div>
  </header>

  {#if !app.configsLoaded}
    <div class="split" aria-busy="true"></div>
  {:else if app.configs.length === 0}
    <div class="empty">
      <CrosshairPlate set={demo} width={280} height={176} scale={4} ties label={t("configs.exampleCrosshair")} />
      <h2>{t("configs.emptyTitle")}</h2>
      <p class="muted">{t("configs.emptyText")}</p>
      <div class="actions">
        <button class="btn primary" disabled={!canRead || snapping} onclick={snap}>{t("configs.saveCurrent")}</button>
        <button class="btn" onclick={() => (importing = true)}>{t("configs.import")}</button>
      </div>
      {#if !canRead && app.status?.message}<p class="muted small">{message(app.status.message)}</p>{/if}
    </div>
  {:else}
    <div class="split">
      <ConfigList />
      <div class="pane">
        {#if current}
          {#key current.id}
            <div in:fade={{ duration: dur(160) }}>
              <ConfigDetail config={current} />
            </div>
          {/key}
        {/if}
      </div>
    </div>
  {/if}
</div>

{#if importing}
  <ImportDialog onclose={() => (importing = false)} />
{/if}

{#if snapping}
  <SnapshotDialog onclose={() => (snapping = false)} account={accountLabel()} fromCloud />
{/if}

<style>
  .view {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-width: 0;
  }

  .bar {
    display: flex;
    align-items: center;
    gap: 16px;
    height: 72px;
    flex: none;
    padding-block: 0;
    padding-inline: 32px 24px;
    border-bottom: 1px solid var(--line);
  }

  .bar .actions {
    margin-inline-start: auto;
  }

  .actions {
    display: flex;
    gap: 10px;
  }

  .split {
    display: grid;
    grid-template-columns: 256px minmax(0, 1fr);
    flex: 1;
    min-height: 0;
  }

  .split > :global(.list) {
    border-inline-end: 1px solid var(--line);
  }

  .pane {
    overflow-y: auto;
  }

  .empty {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    max-width: 520px;
    margin-block: 56px 0;
    margin-inline: 32px 0;
  }

  .empty h2 {
    margin-top: 10px;
  }

  .small {
    font-size: var(--fs-s);
  }
</style>
