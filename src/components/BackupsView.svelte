<script lang="ts">
  import { api, type BackupMeta } from "../lib/api";
  import { app, errText, loadBackups, toast } from "../lib/state.svelte";
  import { longDate } from "../lib/format";
  import Modal from "./Modal.svelte";
  import { flip } from "svelte/animate";
  import { fade } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { t } from "../i18n/index.svelte";
  import { dur } from "../lib/prefs.svelte";

  let restoring = $state<BackupMeta | null>(null);
  let running = $state(false);

  const blocked = (b: BackupMeta) =>
    !!app.status?.valorantRunning || (b.hasCloud && app.status?.account?.puuid !== b.puuid);

  function contents(b: BackupMeta): string {
    const parts = [b.hasCloud && t("backups.contentsCloud"), (b.hasRiotIni || b.hasGameIni) && t("backups.contentsFiles")];
    return parts.filter(Boolean).join(t("backups.and"));
  }

  function reason(b: BackupMeta): string {
    if (b.kind === "beforeRestore") return t("backups.reasons.beforeRestore", { date: longDate(Number(b.subject)) });
    if (b.kind) return t(`backups.reasons.${b.kind}`, { name: b.subject });
    return b.reason;
  }

  async function restore() {
    if (!restoring) return;
    running = true;
    try {
      await api.restoreBackup(restoring.id);
      app.settingsRev++;
      toast(t("backups.restored", { date: longDate(restoring.createdAt) }));
      restoring = null;
      await loadBackups();
    } catch (e) {
      toast(errText(e), "error");
    } finally {
      running = false;
    }
  }

  async function remove(b: BackupMeta) {
    try {
      await api.deleteBackup(b.id);
      await loadBackups();
    } catch (e) {
      toast(errText(e), "error");
    }
  }
</script>

<div class="view">
  <header class="bar">
    <h1>{t("backups.title")}</h1>
    <button class="btn" onclick={() => api.openBackupsFolder()}>{t("backups.openFolder")}</button>
  </header>

  <div class="pane">
    <p class="lead muted">{t("backups.lead")}</p>

    {#if app.backups.length === 0}
      <p class="muted">{t("backups.empty")}</p>
    {:else}
      <ul class="rows">
        {#each app.backups as b (b.id)}
          <li animate:flip={{ duration: dur(200), easing: cubicOut }} out:fade={{ duration: dur(140) }}>
            <span class="when num">{longDate(b.createdAt)}</span>
            <span class="what">
              <span>{reason(b)}</span>
              <span class="muted small">{b.account}, {contents(b)}</span>
            </span>
            <button
              class="btn small"
              disabled={blocked(b)}
              title={blocked(b) ? t("backups.restoreNeeds") : ""}
              onclick={() => (restoring = b)}>{t("backups.restore")}</button
            >
            <button class="btn small ghost danger" onclick={() => remove(b)}>{t("common.delete")}</button>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</div>

{#if restoring}
  <Modal
    title={t("backups.restoreTitle")}
    subtitle="{restoring.account}, {longDate(restoring.createdAt)}"
    onclose={() => (restoring = null)}
    width={480}
  >
    <p class="muted">{t("backups.restoreText")}</p>
    {#snippet footer()}
      <button class="btn" onclick={() => (restoring = null)} disabled={running}>{t("common.cancel")}</button>
      <button class="btn swap primary" onclick={restore} disabled={running || !restoring || blocked(restoring)}>
        <span class:off={running}>{t("backups.restore")}</span><span class:off={!running} aria-hidden={!running}>{t("backups.restoring")}</span>
      </button>
    {/snippet}
  </Modal>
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
    justify-content: space-between;
    height: 72px;
    flex: none;
    padding-block: 0;
    padding-inline: 32px 24px;
    border-bottom: 1px solid var(--line);
  }

  .pane {
    overflow-y: auto;
    padding: 24px 32px 40px;
    max-width: 920px;
  }

  .lead {
    margin-bottom: 18px;
    font-size: var(--fs-s);
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .rows li {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
  }

  .when {
    width: 190px;
    flex: none;
    font-size: var(--fs-s);
    font-weight: 560;
  }

  .what {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .small {
    font-size: var(--fs-xs);
  }
</style>
