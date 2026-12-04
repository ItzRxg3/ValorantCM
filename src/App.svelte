<script lang="ts">
  import { onMount } from "svelte";
  import { getCurrentWebview } from "@tauri-apps/api/webview";
  import { getCurrentWindow } from "@tauri-apps/api/window";
  import { api } from "./lib/api";
  import { app, errText, loadAccounts, loadBackups, loadConfigs, pollStatus, toast } from "./lib/state.svelte";
  import Sidebar from "./components/Sidebar.svelte";
  import ConfigsView from "./components/ConfigsView.svelte";
  import BackupsView from "./components/BackupsView.svelte";
  import AccountsView from "./components/AccountsView.svelte";
  import Toasts from "./components/Toasts.svelte";
  import SettingsView from "./components/SettingsView.svelte";
  import SupportView from "./components/SupportView.svelte";
  import AboutView from "./components/AboutView.svelte";
  import { fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { message, t } from "./i18n/index.svelte";
  import { dur } from "./lib/prefs.svelte";

  let dragging = $state(false);
  let runningPending = false;
  let retryPendingAt = 0;
  let ticking = false;

  /** Status poll; also runs sync tasks queued for the account that just signed in. */
  async function tick() {
    if (ticking) return;
    ticking = true;
    try {
      await pollStatus();
      await runPending();
    } finally {
      ticking = false;
    }
  }

  async function runPending() {
    const s = app.status;
    if (!s?.pending || s.valorantRunning || runningPending || Date.now() < retryPendingAt) return;
    runningPending = true;
    try {
      const runs = await api.runPending();
      for (const r of runs) {
        if (r.error) {
          retryPendingAt = Date.now() + 60_000;
          toast(t("sync.autoFailed", { name: r.configName, account: r.account, error: message(r.error) }), "error");
        } else if (r.changed && r.backupId) {
          const id = r.backupId;
          toast(t("sync.autoApplied", { name: r.configName, account: r.account }), "ok", {
            label: t("apply.undo"),
            run: () => api.restoreBackup(id).then(() => (app.settingsRev++, toast(t("apply.undone"))), (e) => toast(errText(e), "error")),
          }, 15000);
        } else {
          toast(t("sync.autoSame", { name: r.configName, account: r.account }));
        }
      }
      if (runs.length) {
        app.settingsRev++;
        loadBackups().catch(() => {});
        loadAccounts().catch(() => {});
      }
    } catch (e) {
      retryPendingAt = Date.now() + 60_000;
      toast(errText(e), "error");
    } finally {
      runningPending = false;
    }
  }

  onMount(() => {
    // The window stays hidden until the first status and the config list are on screen, so the
    // app opens in its final layout instead of filling in piece by piece.
    const ready = Promise.allSettled([tick(), loadConfigs().catch((e) => toast(errText(e), "error"))]);
    Promise.race([ready, new Promise((r) => setTimeout(r, 1500))]).then(() =>
      requestAnimationFrame(() => getCurrentWindow().show().catch(() => {})),
    );
    loadBackups().catch(() => {});
    loadAccounts().catch(() => {});
    const timer = setInterval(tick, 2500);

    let unlisten: (() => void) | undefined;
    getCurrentWebview()
      .onDragDropEvent(async (ev) => {
        const p = ev.payload;
        if (p.type === "enter" || p.type === "over") dragging = true;
        else if (p.type === "leave") dragging = false;
        else if (p.type === "drop") {
          dragging = false;
          for (const path of p.paths) {
            try {
              const c = await api.importFile(path);
              await loadConfigs(c.id);
              app.view = "configs";
              toast(t("import.imported", { name: c.name }));
            } catch (e) {
              toast(errText(e), "error");
            }
          }
        }
      })
      .then((u) => (unlisten = u));

    return () => {
      clearInterval(timer);
      unlisten?.();
    };
  });
</script>

<div class="shell">
  <Sidebar />
  <main>
    {#key app.view}
      <div class="page" in:fly={{ y: 8, duration: dur(220), easing: cubicOut }}>
        {#if app.view === "configs"}
          <ConfigsView />
        {:else if app.view === "accounts"}
          <AccountsView />
        {:else if app.view === "backups"}
          <BackupsView />
        {:else if app.view === "settings"}
          <SettingsView />
        {:else if app.view === "about"}
          <AboutView />
        {:else}
          <SupportView />
        {/if}
      </div>
    {/key}
  </main>
</div>

{#if dragging}
  <div class="drop" aria-hidden="true" transition:fade={{ duration: dur(140) }}><p>{t("import.dropHint")}</p></div>
{/if}

<Toasts />

<style>
  .shell {
    display: flex;
    height: 100%;
  }

  main {
    flex: 1;
    min-width: 0;
    height: 100%;
  }

  .page {
    height: 100%;
  }

  .drop {
    position: fixed;
    inset: 12px;
    z-index: 40;
    display: grid;
    place-items: center;
    border: 2px dashed var(--signal);
    border-radius: var(--r-l);
    background: color-mix(in srgb, var(--bg) 86%, transparent);
    font-size: var(--fs-xl);
    font-weight: 600;
    pointer-events: none;
  }
</style>
