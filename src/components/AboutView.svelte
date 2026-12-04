<script lang="ts">
  import { onMount } from "svelte";
  import { fade } from "svelte/transition";
  import { getVersion } from "@tauri-apps/api/app";
  import { writeText } from "@tauri-apps/plugin-clipboard-manager";
  import { api, type ReleaseCheck } from "../lib/api";
  import { errText, toast } from "../lib/state.svelte";
  import { dur } from "../lib/prefs.svelte";
  import { t } from "../i18n/index.svelte";
  import Logo from "./Logo.svelte";

  let version = $state("");
  let hash = $state("");
  let check = $state<ReleaseCheck | null>(null);
  let checkError = $state("");
  let verifying = $state(false);

  onMount(() => {
    // "1.0.0-a" (semver) reads as "1.0.0a", like the window title
    getVersion().then((v) => (version = v.replace(/-(?=[a-z])/i, "")), () => {});
    api.exeHash().then((h) => (hash = h), () => {});
  });

  async function verify() {
    verifying = true;
    checkError = "";
    try {
      check = await api.verifyRelease();
    } catch (e) {
      check = null;
      checkError = errText(e);
    } finally {
      verifying = false;
    }
  }

  async function copyHash() {
    try {
      await writeText(hash);
      toast(t("common.copied"));
    } catch (e) {
      toast(errText(e), "error");
    }
  }
</script>

<div class="view">
  <header class="bar">
    <h1>{t("settings.about")}</h1>
  </header>

  <div class="pane">
    <section class="hero">
      <Logo size={64} />
      <div>
        <p class="brand">ValorantCM</p>
        <p class="muted num ver">{version ? t("settings.version", { v: version }) : " "}</p>
      </div>
    </section>

    <section>
      <p class="text muted">{t("settings.dataFolder")}</p>
      <button class="btn small" onclick={() => api.openDataFolder().catch((e) => toast(errText(e), "error"))}>
        {t("settings.openData")}
      </button>
    </section>

    <section>
      <h2>{t("settings.integrity")}</h2>
      <p class="text muted">{t("settings.integrityHint")}</p>
      <div class="hash">
        <code dir="ltr">{hash || "…"}</code>
        <button class="btn small" onclick={copyHash} disabled={!hash}>{t("common.copy")}</button>
      </div>
      <button class="btn swap small" onclick={verify} disabled={verifying || !hash}>
        <span class:off={verifying}>{t("settings.verify")}</span><span class:off={!verifying} aria-hidden={!verifying}
          >{t("settings.verifying")}</span
        >
      </button>
      {#if check}
        <p class="verdict {check.status}" in:fade={{ duration: dur(160) }}>
          {#if check.status === "match"}{t("settings.verifyMatch", { v: check.version })}
          {:else if check.status === "mismatch"}{t("settings.verifyMismatch", { v: check.version })}
          {:else}{t("settings.verifyMissing", { v: check.version })}{/if}
        </p>
      {:else if checkError}
        <p class="verdict mismatch" in:fade={{ duration: dur(160) }}>{checkError}</p>
      {/if}
    </section>

    <section>
      <h2>{t("settings.safetyTitle")}</h2>
      <p class="text muted">{t("settings.safetyText")}</p>
    </section>

    <section>
      <h2>{t("settings.legalTitle")}</h2>
      <p class="text muted">{t("app.legal")}</p>
    </section>
  </div>
</div>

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
    height: 72px;
    flex: none;
    padding-inline: 32px 24px;
    border-bottom: 1px solid var(--line);
  }

  .pane {
    overflow-y: auto;
    padding: 8px 32px 48px;
  }

  section {
    max-width: 760px;
    padding: 22px 0;
    border-bottom: 1px solid var(--line);
  }

  section:last-child {
    border-bottom: 0;
  }

  h2 {
    margin-bottom: 8px;
    font-size: var(--fs-l);
  }

  .hero {
    display: flex;
    align-items: center;
    gap: 18px;
    padding-top: 28px;
  }

  .brand {
    font-size: 26px;
    font-weight: 680;
    font-variation-settings: "SHRP" 100;
    letter-spacing: -0.01em;
  }

  .ver {
    font-size: var(--fs-s);
  }

  .text {
    max-width: 72ch;
    margin-bottom: 10px;
    font-size: var(--fs-s);
    line-height: 1.55;
  }

  .hash {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 10px 0;
  }

  code {
    padding: 6px 10px;
    border: 1px solid var(--line);
    border-radius: var(--r-m);
    background: var(--bg);
    font-family: "Cascadia Mono", Consolas, ui-monospace, monospace;
    font-size: 12px;
    overflow-wrap: anywhere;
    user-select: all;
  }

  .verdict {
    max-width: 72ch;
    margin-top: 10px;
    font-size: var(--fs-s);
  }

  .verdict.match {
    color: var(--ok);
  }

  .verdict.mismatch {
    color: var(--warn);
  }

  .verdict.missing {
    color: var(--ink-2);
  }
</style>
