<script lang="ts">
  import { writeText } from "@tauri-apps/plugin-clipboard-manager";
  import { errText, toast } from "../lib/state.svelte";
  import { WALLETS, qrPath, type Wallet } from "../lib/wallets";
  import { t } from "../i18n/index.svelte";

  let copied = $state<string | null>(null);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const codes = WALLETS.map((w) => ({ ...w, qr: qrPath(w.address) }));

  async function copy(w: Wallet) {
    try {
      await writeText(w.address);
      copied = w.id;
      clearTimeout(timer);
      timer = setTimeout(() => (copied = null), 1800);
      toast(`${t("support.copied")}: ${w.network}`);
    } catch (e) {
      toast(errText(e), "error");
    }
  }
</script>

<div class="view">
  <header class="bar">
    <h1>{t("support.title")}</h1>
  </header>

  <div class="pane">
    <p class="lead">{t("support.lead")}</p>

    <ul class="wallets">
      {#each codes as w (w.id)}
        <li class="wallet">
          <svg
            class="qr"
            viewBox="0 0 {w.qr.size} {w.qr.size}"
            width="132"
            height="132"
            shape-rendering="crispEdges"
            role="img"
            aria-label={t("support.qr", { network: w.network })}
          >
            <rect width={w.qr.size} height={w.qr.size} fill="#fff" />
            <path d={w.qr.d} fill="#11151a" />
          </svg>
          <div class="info">
            <p class="net">
              <span class="chip">{w.network}</span>
              <span class="muted">{t(`support.${w.id}`)}</span>
            </p>
            <p class="address" dir="ltr">{w.address}</p>
            <button class="btn small swap" class:done={copied === w.id} onclick={() => copy(w)}>
              <span class:off={copied === w.id}>{t("common.copy")}</span><span class:off={copied !== w.id} aria-hidden={copied !== w.id}>{t("common.copied")}</span>
            </button>
          </div>
        </li>
      {/each}
    </ul>

    <p class="warning">{t("support.warning")}</p>
    <p class="thanks">{t("support.thanks")}</p>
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
    padding: 24px 32px 48px;
  }

  .lead {
    max-width: 62ch;
    margin-bottom: 22px;
    color: var(--ink-2);
  }

  .wallets {
    display: grid;
    gap: 12px;
    max-width: 760px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .wallet {
    display: flex;
    gap: 20px;
    align-items: center;
    padding: 14px;
    border: 1px solid var(--line);
    border-radius: var(--r-l);
    background: var(--panel);
    transition: border-color var(--t-2) var(--ease);
  }

  .wallet:hover {
    border-color: color-mix(in srgb, var(--signal) 55%, var(--line));
  }

  .qr {
    flex: none;
    border-radius: var(--r-m);
  }

  .info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    min-width: 0;
  }

  .net {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px 10px;
    font-size: var(--fs-s);
  }

  .chip {
    padding: 2px 8px;
    border-radius: var(--r-s);
    background: var(--signal);
    color: var(--signal-ink);
    font-size: var(--fs-xs);
    font-weight: 640;
  }

  /* addresses are checked character by character: a monospace face keeps 0/O and l/1 apart */
  .address {
    max-width: 100%;
    font-family: "Cascadia Mono", Consolas, ui-monospace, monospace;
    font-size: 15px;
    letter-spacing: 0.01em;
    overflow-wrap: anywhere;
    user-select: all;
  }

  .btn.done {
    border-color: var(--ok);
    color: var(--ok);
  }

  .warning {
    max-width: 62ch;
    margin-top: 18px;
    font-size: var(--fs-s);
    color: var(--warn);
  }

  .thanks {
    margin-top: 6px;
    font-size: var(--fs-s);
    color: var(--ink-2);
  }
</style>
