<script lang="ts">
  import { save } from "@tauri-apps/plugin-dialog";
  import { writeText } from "@tauri-apps/plugin-clipboard-manager";
  import { api, type Category, type Config } from "../lib/api";
  import { errText, toast } from "../lib/state.svelte";
  import { catHint, catTitle, presentCategories, settingLabel } from "../lib/labels";
  import { t, tp } from "../i18n/index.svelte";
  import Modal from "./Modal.svelte";

  let { config, onclose }: { config: Config; onclose: () => void } = $props();

  const cats = presentCategories(config);
  let picked = $state<Partial<Record<Category, boolean>>>(Object.fromEntries(cats.map((c) => [c, c !== "display"])));
  const chosen = $derived(cats.filter((c) => picked[c]));

  /** The config's muted words: shared only when ticked, and only with Interface. */
  const hasMuted = $derived.by(() => {
    const e = config.categories.interface?.settings?.find((x) => x.settingEnum === "EAresStringSettingName::MutedWords");
    return typeof e?.value === "string" && e.value !== "[]";
  });
  let withMuted = $state(false);
  const sendMuted = $derived(hasMuted && withMuted && !!picked.interface);

  async function copyCode() {
    try {
      const code = await api.shareCode(config.id, chosen, sendMuted);
      await writeText(code);
      toast(t("share.codeCopied", { chars: tp("plural.chars", code.length) }));
      onclose();
    } catch (e) {
      toast(errText(e), "error");
    }
  }

  async function saveFile() {
    try {
      const safe = config.name.replace(/[\\/:*?"<>|]+/g, " ").trim() || "config";
      const path = await save({
        defaultPath: `${safe}.vcm`,
        filters: [{ name: t("share.fileFilter"), extensions: ["vcm"] }],
      });
      if (!path) return;
      await api.exportFile(config.id, chosen, path, sendMuted);
      toast(t("share.fileSaved"));
      onclose();
    } catch (e) {
      toast(errText(e), "error");
    }
  }
</script>

<Modal title={t("share.title", { name: config.name })} subtitle={t("share.subtitle")} {onclose} width={520}>
  <ul class="cats">
    {#each cats as c (c)}
      <li>
        <label>
          <input type="checkbox" class="check" bind:checked={picked[c]} />
          <span class="name">{catTitle(c)}</span>
          <span class="hint">{catHint(c)}</span>
        </label>
        {#if c === "interface" && hasMuted}
          <label class="sub" class:off={!picked.interface}>
            <input type="checkbox" class="check" bind:checked={withMuted} disabled={!picked.interface} />
            <span class="name">{settingLabel("MutedWords")}</span>
            <span class="hint">{t("apply.optInHint")}</span>
          </label>
        {/if}
      </li>
    {/each}
  </ul>
  <p class="privacy">{t("share.privacy")}</p>

  {#snippet footer()}
    <button class="btn" onclick={saveFile} disabled={chosen.length === 0}>{t("share.saveFile")}</button>
    <button class="btn primary" onclick={copyCode} disabled={chosen.length === 0}>{t("share.copyCode")}</button>
  {/snippet}
</Modal>

<style>
  .cats {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  label {
    display: flex;
    align-items: baseline;
    gap: 12px;
    padding: 9px 0;
    cursor: pointer;
  }

  label :global(.check) {
    align-self: center;
  }

  .sub {
    padding-inline-start: 28px;
  }

  .sub.off {
    opacity: 0.6;
    cursor: default;
  }

  .name {
    font-weight: 560;
  }

  .hint {
    font-size: var(--fs-xs);
    color: var(--ink-2);
  }

  .privacy {
    margin-top: 12px;
    font-size: var(--fs-xs);
    line-height: 1.5;
    color: var(--ink-2);
  }
</style>
