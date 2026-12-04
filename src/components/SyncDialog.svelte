<script lang="ts">
  import { onMount, untrack } from "svelte";
  import { api, type Category, type Config, type DiffItem } from "../lib/api";
  import { accountName, app, errText, loadAccounts, loadBackups, toast } from "../lib/state.svelte";
  import { isLocal, presentCategories } from "../lib/labels";
  import { addsNothing, changeRow, choiceOf, type ChangeRow, type Choice } from "../lib/changes";
  import { readCrosshair } from "../lib/edit";
  import { message, t, tp } from "../i18n/index.svelte";
  import CategoryPicker from "./CategoryPicker.svelte";
  import Modal from "./Modal.svelte";

  let { config, onclose }: { config: Config; onclose: () => void } = $props();

  const cats = $derived(presentCategories(config));
  let choice = $state<Choice>({ picked: {}, skip: {}, mode: "replace", profileSkip: {} });
  let pickedAccounts = $state<Record<string, boolean>>({});
  let running = $state(false);

  const chosenCats = $derived(cats.filter((c) => choice.picked[c]));
  const chosenAccounts = $derived(app.accounts.filter((a) => pickedAccounts[a.puuid]));
  const hasCloud = $derived(chosenCats.some((c) => !isLocal(c)));
  const hasLocal = $derived(chosenCats.some(isLocal));
  const profileCount = $derived(
    config.categories.crosshair ? (readCrosshair(config.categories.crosshair)?.profiles.length ?? 0) : 0,
  );

  /** What the sync would change on each account (signed-in: cloud; others: their copy on this PC). */
  let previews = $state<Record<string, DiffItem[] | null>>({});
  $effect(() => {
    const ids = chosenAccounts.map((a) => a.puuid);
    const missing = untrack(() => ids.filter((p) => !(p in previews)));
    if (!missing.length) return;
    for (const p of missing) previews[p] = null;
    api.previewSync(config.id, missing).then(
      (res) => {
        for (const r of res) previews[r.puuid] = r.items;
      },
      () => {
        for (const p of missing) previews[p] = [];
      },
    );
  });

  /** Changes on all chosen accounts together: one row per value, "from" shown when it's the same everywhere. */
  const merged = $derived.by(() => {
    const lists = chosenAccounts.map((a) => previews[a.puuid]);
    if (!lists.length) return { counts: {} as Partial<Record<Category, number | null>>, rows: {} };
    if (lists.some((l) => l === null || l === undefined)) return { counts: null, rows: {} };
    const counts: Partial<Record<Category, number | null>> = {};
    const rows: Partial<Record<Category, ChangeRow[]>> = {};
    for (const c of cats) {
      const items = lists.map((l) => l!.find((d) => d.category === c)).filter((d) => !!d);
      if (!items.length) continue;
      const byKey = new Map<string, ChangeRow>();
      for (const d of items) {
        for (const ch of d.items ?? []) {
          const r = changeRow(ch);
          const seen = byKey.get(r.key);
          if (!seen) byKey.set(r.key, r);
          else if (seen.from !== r.from) seen.from = t("sync.various");
        }
      }
      rows[c] = [...byKey.values()];
      const known = items.filter((d) => d.changes !== null);
      counts[c] = !known.length ? null : c === "crosshair" ? Math.max(...known.map((d) => d.changes ?? 0)) : byKey.size;
    }
    return { counts, rows };
  });

  onMount(async () => {
    for (const c of presentCategories(config)) choice.picked[c] = c !== "display";
    try {
      if (app.accounts.length === 0) await loadAccounts();
    } catch (e) {
      toast(errText(e), "error");
    }
  });

  function whenText(isCurrent: boolean): string {
    if (isCurrent) return t("sync.nowSignedIn");
    if (hasCloud && hasLocal) return t("sync.graphicsNowRestLater");
    if (hasCloud) return t("sync.afterSignIn");
    return t("sync.now");
  }

  async function sync() {
    running = true;
    try {
      const res = await api.syncConfig(
        config.id,
        chosenAccounts.map((a) => a.puuid),
        chosenCats,
        choice.mode === "append" && !!choice.picked.crosshair,
        choiceOf(choice, chosenCats, merged.rows, profileCount),
      );
      app.settingsRev++;
      onclose();
      await Promise.all([loadAccounts(), loadBackups()]);
      const failed = res.filter((r) => r.error);
      const waiting = res.filter((r) => !r.error && r.pending.length);
      const now = res.filter((r) => !r.error && r.applied.length);
      if (now.length) toast(t("sync.appliedTo", { list: now.map((r) => r.account).join(", ") }));
      if (waiting.length) {
        toast(
          t("sync.waitingToast", { accounts: tp("plural.accountsWaiting", waiting.length) }),
          "warn",
          { label: t("nav.accounts"), run: () => (app.view = "accounts") },
          12000,
        );
      }
      for (const r of failed) toast(`${r.account}: ${message(r.error ?? "")}`, "error");
    } catch (e) {
      running = false;
      toast(errText(e), "error");
    }
  }
</script>

<Modal title={t("sync.title", { name: config.name })} subtitle={t("sync.subtitle")} {onclose} width={600}>
  {#if app.status?.valorantRunning}
    <p class="banner">{t("sync.gameRunning")}</p>
  {/if}

  <h3 class="sec">{t("sync.accounts")}</h3>
  {#if app.accountsLoading && app.accounts.length === 0}
    <p class="muted">{t("sync.searching")}</p>
  {/if}
  <ul class="list">
    {#each app.accounts as a (a.puuid)}
      <li>
        <label>
          <input type="checkbox" class="check" bind:checked={pickedAccounts[a.puuid]} disabled={running} />
          <span class="t">
            <span class="name">{accountName(a)}</span>
            <span class="hint">{whenText(a.isCurrent)}</span>
          </span>
          {#if a.pending.length}<span class="queued">{t("sync.queued", { name: a.pending[0].configName })}</span>{/if}
        </label>
      </li>
    {/each}
  </ul>

  <h3 class="sec">{t("sync.what")}</h3>
  <CategoryPicker
    {config}
    {cats}
    counts={merged.counts}
    rows={merged.rows}
    bind:choice
    {running}
    replaceLabel={t("sync.replaceCrosshairs")}
    appendLabel={t("sync.appendCrosshairs")}
  />

  <p class="safety">{t("sync.safety")}</p>

  {#snippet footer()}
    <button class="btn" onclick={onclose} disabled={running}>{t("common.cancel")}</button>
    <button
      class="btn primary"
      onclick={sync}
      disabled={running ||
        !!app.status?.valorantRunning ||
        chosenAccounts.length === 0 ||
        chosenCats.length === 0 ||
        addsNothing(choice, profileCount)}
    >
      {running ? t("sync.syncing") : `${t("sync.sync")}${chosenAccounts.length ? ` (${chosenAccounts.length})` : ""}`}
    </button>
  {/snippet}
</Modal>

<style>
  .sec {
    margin: 4px 0 6px;
    font-size: var(--fs-m);
    color: var(--ink-2);
  }

  .sec + .list {
    margin-bottom: 16px;
  }

  .list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .list li {
    border-bottom: 1px solid var(--line);
  }

  label {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 9px 0;
    cursor: pointer;
  }

  .t {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .name {
    font-weight: 560;
  }

  .hint {
    font-size: var(--fs-xs);
    color: var(--ink-2);
  }

  .queued {
    font-size: var(--fs-xs);
    color: var(--warn);
    white-space: nowrap;
  }

  .safety {
    margin-top: 14px;
    font-size: var(--fs-xs);
    line-height: 1.5;
    color: var(--ink-2);
  }
</style>
