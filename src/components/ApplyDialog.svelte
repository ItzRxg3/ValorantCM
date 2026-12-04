<script lang="ts">
  import { onMount } from "svelte";
  import { api, type Category, type Config, type DiffItem } from "../lib/api";
  import { accountLabel, app, errText, loadBackups, toast } from "../lib/state.svelte";
  import { catTitle, presentCategories } from "../lib/labels";
  import { addsNothing, changeRow, choiceOf, keptRows, type ChangeRow, type Choice } from "../lib/changes";
  import { readCrosshair } from "../lib/edit";
  import { t } from "../i18n/index.svelte";
  import CategoryPicker from "./CategoryPicker.svelte";
  import Modal from "./Modal.svelte";

  let { config, onclose }: { config: Config; onclose: () => void } = $props();

  const cats = $derived(presentCategories(config));
  let diff = $state<Partial<Record<Category, number | null>> | null>(null);
  let rows = $state<Partial<Record<Category, ChangeRow[]>>>({});
  let loadError = $state("");
  let choice = $state<Choice>({ picked: {}, skip: {}, mode: "replace", profileSkip: {} });
  let running = $state(false);

  const chosen = $derived(cats.filter((c) => choice.picked[c]));
  const blocked = $derived(!app.status?.riotClient || !!app.status?.valorantRunning);
  const profileCount = $derived(
    config.categories.crosshair ? (readCrosshair(config.categories.crosshair)?.profiles.length ?? 0) : 0,
  );

  onMount(async () => {
    try {
      const items: DiffItem[] = await api.previewApply(config.id);
      diff = Object.fromEntries(items.map((d) => [d.category, d.changes]));
      rows = Object.fromEntries(items.map((d) => [d.category, (d.items ?? []).map(changeRow)]));
      const sameAccount = config.source === accountLabel();
      for (const c of cats) {
        const n = diff[c];
        // a category whose only change starts unticked (muted words) starts unticked too
        const kept = !rows[c]?.length || keptRows(choice, c, rows[c]).length > 0;
        choice.picked[c] = n !== null && n !== undefined && n > 0 && kept && (c !== "display" || sameAccount);
      }
    } catch (e) {
      loadError = errText(e);
    }
  });

  async function undo(backupId: string) {
    try {
      await api.restoreBackup(backupId);
      app.settingsRev++;
      await loadBackups();
      toast(t("apply.undone"));
    } catch (e) {
      toast(errText(e), "error");
    }
  }

  async function apply() {
    running = true;
    try {
      const append = choice.mode === "append" && !!choice.picked.crosshair;
      const r = await api.applyConfig(config.id, chosen, append, choiceOf(choice, chosen, rows, profileCount));
      onclose();
      app.settingsRev++;
      await loadBackups();
      if (!r.cloudChanged && !r.localChanged) {
        toast(t("apply.nothingChanged"));
      } else {
        toast(
          t("apply.done", { name: config.name }),
          "ok",
          { label: t("apply.undo"), run: () => undo(r.backupId) },
          15000,
        );
      }
      if (r.skipped.length) {
        toast(
          t("apply.skipped", { list: r.skipped.map(catTitle).join(", ") }),
          "warn",
        );
      }
    } catch (e) {
      running = false;
      toast(errText(e), "error");
    }
  }
</script>

<Modal
  title={t("apply.title", { name: config.name })}
  subtitle={t("apply.subtitle", { account: accountLabel() || "—" })}
  {onclose}
  width={580}
>
  {#if app.status?.valorantRunning}
    <p class="banner">{t("apply.gameRunning")}</p>
  {/if}
  {#if loadError}
    <p class="banner">{loadError}</p>
  {/if}

  <CategoryPicker
    {config}
    {cats}
    counts={diff}
    {rows}
    bind:choice
    {running}
    lockSame
    replaceLabel={t("apply.replaceCrosshairs")}
    appendLabel={t("apply.appendCrosshairs")}
  />

  <p class="safety">{t("apply.safety")}</p>

  {#snippet footer()}
    <button class="btn" onclick={onclose} disabled={running}>{t("common.cancel")}</button>
    <button class="btn swap primary" onclick={apply} disabled={blocked || running || chosen.length === 0 || !diff || addsNothing(choice, profileCount)}>
      <span class:off={running}>{t("apply.apply")}</span><span class:off={!running} aria-hidden={!running}>{t("apply.applying")}</span>
    </button>
  {/snippet}
</Modal>

<style>
  .safety {
    margin-top: 14px;
    font-size: var(--fs-xs);
    line-height: 1.5;
    color: var(--ink-2);
  }
</style>
