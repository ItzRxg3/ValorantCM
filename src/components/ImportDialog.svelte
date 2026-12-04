<script lang="ts">
  import { open } from "@tauri-apps/plugin-dialog";
  import { readText } from "@tauri-apps/plugin-clipboard-manager";
  import { onMount } from "svelte";
  import { api, type Config } from "../lib/api";
  import { errText, loadConfigs, toast } from "../lib/state.svelte";
  import Modal from "./Modal.svelte";
  import { t } from "../i18n/index.svelte";

  let { onclose }: { onclose: () => void } = $props();

  let code = $state("");
  let error = $state("");
  let busy = $state(false);

  onMount(async () => {
    try {
      const clip = (await readText())?.trim() ?? "";
      if (clip.startsWith("VCM1-")) code = clip;
    } catch {
      /* empty clipboard */
    }
  });

  async function done(cfg: Config) {
    await loadConfigs(cfg.id);
    toast(t("import.imported", { name: cfg.name }));
    onclose();
  }

  async function fromCode() {
    busy = true;
    error = "";
    try {
      await done(await api.importCode(code));
    } catch (e) {
      error = errText(e);
    } finally {
      busy = false;
    }
  }

  async function fromFile() {
    error = "";
    try {
      const path = await open({
        multiple: false,
        filters: [{ name: t("share.fileFilter"), extensions: ["vcm", "json", "txt"] }],
      });
      if (typeof path === "string") await done(await api.importFile(path));
    } catch (e) {
      error = errText(e);
    }
  }
</script>

<Modal title={t("import.title")} subtitle={t("import.subtitle")} {onclose} width={540}>
  <label class="lbl" for="code">{t("import.codeLabel")}</label>
  <textarea
    id="code"
    class="field code"
    rows="5"
    bind:value={code}
    placeholder="VCM1-…"
    spellcheck="false"
  ></textarea>
  {#if error}<p class="error">{error}</p>{/if}
  <p class="alt muted">{t("import.orFile")}</p>

  {#snippet footer()}
    <button class="btn" onclick={fromFile}>{t("import.pickFile")}</button>
    <button class="btn primary" onclick={fromCode} disabled={busy || !code.trim()}>{t("import.importCode")}</button>
  {/snippet}
</Modal>

<style>
  .lbl {
    display: block;
    margin-bottom: 6px;
    font-size: var(--fs-s);
    font-weight: 560;
  }

  .code {
    resize: vertical;
    font-size: var(--fs-xs);
    word-break: break-all;
  }

  .error {
    margin-top: 8px;
    font-size: var(--fs-s);
    color: var(--danger);
  }

  .alt {
    margin-top: 12px;
    font-size: var(--fs-xs);
  }
</style>
