<script lang="ts">
  import { onMount } from "svelte";
  import { api, type AccountInfo } from "../lib/api";
  import { accountName, app, errText, loadAccounts, loadBackups, loadConfigs, toast } from "../lib/state.svelte";
  import { catTitle } from "../lib/labels";
  import { num, t } from "../i18n/index.svelte";
  import { shortDate } from "../lib/format";
  import CrosshairPlate from "./CrosshairPlate.svelte";
  import Modal from "./Modal.svelte";
  import SnapshotDialog from "./SnapshotDialog.svelte";

  let saving = $state<AccountInfo | null>(null);
  let removing = $state<AccountInfo | null>(null);
  let busy = $state(false);

  async function remove() {
    if (!removing) return;
    const a = removing;
    busy = true;
    try {
      await api.removeAccount(a.puuid);
      removing = null;
      toast(t("accounts.removed", { name: accountName(a) }), "ok", { label: t("nav.backups"), run: () => (app.view = "backups") });
      await Promise.all([loadAccounts(), loadBackups()]);
    } catch (e) {
      toast(errText(e), "error");
    } finally {
      busy = false;
    }
  }

  onMount(() => {
    loadAccounts().catch((e) => toast(errText(e), "error"));
  });

  async function cancel(id: string) {
    try {
      await api.cancelSync(id);
      await loadAccounts();
    } catch (e) {
      toast(errText(e), "error");
    }
  }
</script>

<div class="view">
  <header class="bar">
    <h1>{t("accounts.title")}</h1>
    <button class="btn swap" onclick={() => loadAccounts()} disabled={app.accountsLoading}>
      <span class:off={app.accountsLoading}>{t("common.refresh")}</span><span class:off={!app.accountsLoading} aria-hidden={!app.accountsLoading}>{t("common.refreshing")}</span>
    </button>
  </header>

  <div class="pane">
    <p class="lead muted">{t("accounts.lead")}</p>

    {#if app.accounts.length === 0 && !app.accountsLoading}
      <p class="muted">{t("accounts.empty")}</p>
    {/if}

    <ul class="rows">
      {#each app.accounts as a (a.puuid)}
        <li class:current={a.isCurrent}>
          <CrosshairPlate set={a.crosshair} width={120} height={84} scale={3} label={t("accounts.crosshairOfAccount")} />
          <div class="info">
            <p class="name">
              {#if a.gameName}{a.gameName}<span class="tag">#{a.tagLine}</span>{:else}{accountName(a)}{/if}
              {#if a.region}<span class="region">{a.region.toUpperCase()}</span>{/if}
            </p>
            <p class="sub">
              {#if a.isCurrent}
                <span class="live">{t("accounts.signedIn")}</span>
              {:else if a.lastPlayed}
                <span class="muted">{t("accounts.lastPlayed", { date: shortDate(a.lastPlayed) })}</span>
              {/if}
              {#if a.sensitivity !== null}
                <span class="muted num">{t("accounts.sensitivity", { value: num(a.sensitivity) })}</span>
              {/if}
            </p>
            {#each a.pending as task (task.id)}
              <p class="pending">
                <span>{t("accounts.waiting", { name: task.configName, list: task.categories.map(catTitle).join(", ") })}</span>
                <button class="link" onclick={() => cancel(task.id)}>{t("accounts.cancelSync")}</button>
              </p>
            {/each}
          </div>
          <button
            class="btn small"
            disabled={!a.isCurrent && !a.hasLocal}
            title={a.isCurrent ? t("accounts.saveFromCloud") : t("accounts.saveFromCopy")}
            onclick={() => (saving = a)}
          >
            {t("accounts.saveAsConfig")}
          </button>
          <button
            class="icon danger"
            disabled={a.isCurrent || !!app.status?.valorantRunning}
            title={a.isCurrent ? t("accounts.removeSignedIn") : t("accounts.remove")}
            aria-label={t("accounts.remove")}
            onclick={() => (removing = a)}
          >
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
        </li>
      {/each}
    </ul>
  </div>
</div>

{#if removing}
  <Modal title={t("accounts.removeTitle", { name: accountName(removing) })} onclose={() => !busy && (removing = null)} width={500}>
    <div class="explain">
      <p>{t("accounts.removeWhat")}</p>
      <p>{t("accounts.removeCloud")}</p>
      <p>{t("accounts.removeLocal")}</p>
      {#if removing.pending.length}<p class="warn">{t("accounts.removePending")}</p>{/if}
    </div>
    {#snippet footer()}
      <button class="btn" onclick={() => (removing = null)} disabled={busy}>{t("common.cancel")}</button>
      <button class="btn danger-fill" onclick={remove} disabled={busy}>{t("accounts.removeConfirm")}</button>
    {/snippet}
  </Modal>
{/if}

{#if saving}
  <SnapshotDialog
    onclose={() => (saving = null)}
    puuid={saving.puuid}
    account={accountName(saving)}
    fromCloud={saving.isCurrent}
  />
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
    max-width: 70ch;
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
    gap: 18px;
    padding: 14px 0;
    border-bottom: 1px solid var(--line);
  }

  .rows li.current :global(.plate) {
    outline: 2px solid var(--signal);
    outline-offset: 2px;
  }

  .info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .name {
    font-size: var(--fs-l);
    font-weight: 600;
  }

  .tag {
    margin-inline-start: 2px;
    color: var(--ink-2);
    font-weight: 450;
  }

  .region {
    margin-inline-start: 10px;
    padding: 1px 6px;
    border: 1px solid var(--line);
    border-radius: var(--r-s);
    font-size: 11px;
    font-weight: 560;
    color: var(--ink-2);
    vertical-align: 2px;
  }

  .sub {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    font-size: var(--fs-s);
  }

  .live {
    color: var(--signal-text);
  }

  .pending {
    display: flex;
    gap: 12px;
    align-items: baseline;
    margin-top: 4px;
    font-size: var(--fs-s);
    color: var(--warn);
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

  .icon.danger:hover:not(:disabled) {
    background: color-mix(in srgb, var(--danger) 12%, transparent);
    color: var(--danger);
  }

  .icon:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  .explain {
    display: grid;
    gap: 10px;
    font-size: var(--fs-s);
    line-height: 1.5;
    color: var(--ink-2);
  }

  .explain .warn {
    color: var(--warn);
  }

  .danger-fill {
    border-color: var(--danger);
    background: var(--danger);
    color: #fff;
  }

  .danger-fill:hover:not(:disabled) {
    border-color: var(--danger);
    background: color-mix(in srgb, var(--danger) 85%, #000);
    color: #fff;
  }

  .link {
    padding: 0;
    border: 0;
    background: none;
    color: var(--ink-2);
    font-size: var(--fs-s);
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
  }

  .link:hover {
    color: var(--ink);
  }
</style>
