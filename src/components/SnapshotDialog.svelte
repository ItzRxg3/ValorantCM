<script lang="ts">
  import { api, type Category } from "../lib/api";
  import { app, errText, loadConfigs, toast } from "../lib/state.svelte";
  import { CATEGORY_ORDER, catHint, catTitle } from "../lib/labels";
  import { t } from "../i18n/index.svelte";
  import Modal from "./Modal.svelte";

  let {
    onclose,
    puuid = null,
    account,
    fromCloud,
  }: {
    onclose: () => void;
    /** An account that may not be signed in; null = the signed-in account. */
    puuid?: string | null;
    account: string;
    fromCloud: boolean;
  } = $props();

  let name = $state("");
  let picked = $state<Record<Category, boolean>>(
    Object.fromEntries(CATEGORY_ORDER.map((c) => [c, true])) as Record<Category, boolean>,
  );
  let running = $state(false);

  const chosen = $derived(CATEGORY_ORDER.filter((c) => picked[c]));

  async function save() {
    running = true;
    try {
      const c = puuid ? await api.snapshotAccount(puuid, name, chosen) : await api.snapshot(name, chosen);
      await loadConfigs(c.id);
      onclose();
      if (app.view === "configs") toast(t("configs.saved", { name: c.name }));
      else toast(t("configs.saved", { name: c.name }), "ok", { label: t("common.open"), run: () => (app.view = "configs") });
    } catch (e) {
      running = false;
      toast(errText(e), "error");
    }
  }
</script>

<Modal
  title={t("snapshot.title")}
  subtitle={fromCloud ? t("snapshot.fromCloud", { account }) : t("snapshot.fromCopy", { account })}
  {onclose}
  width={540}
>
  <label class="lbl" for="snap-name">{t("detail.nameLabel")}</label>
  <input
    id="snap-name"
    class="field"
    bind:value={name}
    maxlength="80"
    placeholder={t("snapshot.autoName")}
    onkeydown={(e) => e.key === "Enter" && chosen.length && !running && save()}
  />

  <h3 class="sec">{t("snapshot.what")}</h3>
  <ul class="cats">
    {#each CATEGORY_ORDER as c (c)}
      <li>
        <label>
          <input type="checkbox" class="check" bind:checked={picked[c]} disabled={running} />
          <span class="t">
            <span class="name">{catTitle(c)}</span>
            <span class="hint">{catHint(c)}</span>
          </span>
        </label>
      </li>
    {/each}
  </ul>

  {#snippet footer()}
    <button class="btn" onclick={onclose} disabled={running}>{t("common.cancel")}</button>
    <button class="btn swap primary" onclick={save} disabled={running || chosen.length === 0}>
      <span class:off={running}>{t("snapshot.save")}</span><span class:off={!running} aria-hidden={!running}>{t("configs.saving")}</span>
    </button>
  {/snippet}
</Modal>

<style>
  .lbl {
    display: block;
    margin-bottom: 6px;
    font-size: var(--fs-s);
    font-weight: 560;
  }

  .sec {
    margin: 18px 0 4px;
    font-size: var(--fs-m);
    color: var(--ink-2);
  }

  .cats {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .cats li {
    border-bottom: 1px solid var(--line);
  }

  .cats li:last-child {
    border-bottom: 0;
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
    min-width: 0;
  }

  .name {
    font-weight: 560;
  }

  .hint {
    font-size: var(--fs-xs);
    color: var(--ink-2);
  }
</style>
