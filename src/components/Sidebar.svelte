<script lang="ts">
  import { api } from "../lib/api";
  import { app, errText, loadAccounts, loadBackups, toast, type View } from "../lib/state.svelte";
  import { message, t } from "../i18n/index.svelte";
  import Logo from "./Logo.svelte";

  const s = $derived(app.status);
  const riotState = $derived(!s ? "wait" : s.riotClient ? "ok" : "off");

  const NAV: { view: View; key: string; count?: () => number; open?: () => unknown }[] = [
    { view: "configs", key: "nav.configs", count: () => app.configs.length },
    { view: "accounts", key: "nav.accounts", count: () => app.accounts.length, open: loadAccounts },
    { view: "backups", key: "nav.backups", count: () => app.backups.length, open: loadBackups },
    { view: "settings", key: "nav.settings" },
    { view: "about", key: "settings.about" },
  ];
  const navIndex = $derived(NAV.findIndex((n) => n.view === app.view));

  function go(n: (typeof NAV)[number]) {
    app.view = n.view;
    n.open?.();
  }

  function discord() {
    api.openDiscord().catch((e) => toast(errText(e), "error"));
  }
</script>

<aside>
  <div class="brand">
    <Logo size={30} />
    <span>ValorantCM</span>
  </div>

  <section class="account" aria-label={t("nav.account")}>
    {#if s?.account}
      <p class="riot-id">
        <span class="name">{s.account.gameName || s.account.puuid.slice(0, 8)}</span>{#if s.account.tagLine}<span
            class="tag">#{s.account.tagLine}</span
          >{/if}
      </p>
    {:else if s}
      <p class="riot-id"><span class="name dim">{t("status.accountNotFound")}</span></p>
    {:else}
      <p class="riot-id" aria-hidden="true"><span class="skeleton"></span></p>
    {/if}

    <ul class="lights">
      <li class={riotState}>
        <i></i>
        <span>{t("status.riotClient")}</span>
        <span class="state">{riotState === "ok" ? t("status.connected") : riotState === "off" ? t("status.offline") : "…"}</span>
      </li>
      <li class={s?.valorantRunning ? "warn" : s ? "ok" : "wait"}>
        <i></i>
        <span>{t("status.valorant")}</span>
        <span class="state">{s?.valorantRunning ? t("status.running") : s ? t("status.closed") : "…"}</span>
      </li>
    </ul>

    {#if s && !s.riotClient && s.message}
      <p class="hint">{message(s.message)}</p>
    {:else if s?.valorantRunning}
      <p class="hint">{t("status.gameRunningHint")}</p>
    {/if}
  </section>

  <nav style:--i={navIndex}>
    <span class="indicator" class:hidden={navIndex < 0} aria-hidden="true"></span>
    {#each NAV as n (n.view)}
      <button class:active={app.view === n.view} aria-current={app.view === n.view ? "page" : undefined} onclick={() => go(n)}>
        <span class="label">{t(n.key)}</span>
        {#if n.count}<span class="count num">{n.count()}</span>{/if}
      </button>
    {/each}
  </nav>

  <div class="bottom">
    <button class="discord" onclick={discord} title="discord.gg/vh7TpFgvgS">
      <svg class="logo" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.3 1.22-1.99a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.12l.37-.3a.07.07 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.06 0a.07.07 0 0 1 .08.01l.37.3a.08.08 0 0 1 0 .12c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.23 1.99a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6.01-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.33-.94 2.42-2.16 2.42Z"
          fill="currentColor"
        />
      </svg>
      <span class="label">{t("nav.discord")}</span>
      <svg class="out" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
        <path d="M8 5h7v7M15 5l-9 9" />
      </svg>
    </button>
    <button
      class="support"
      class:active={app.view === "support"}
      aria-current={app.view === "support" ? "page" : undefined}
      onclick={() => (app.view = "support")}
    >
      <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
        <path
          d="M10 17.2 3.6 11a4.1 4.1 0 0 1 5.8-5.8l.6.6.6-.6a4.1 4.1 0 0 1 5.8 5.8z"
          fill="currentColor"
        />
      </svg>
      <span class="label">{t("nav.support")}</span>
    </button>
  </div>
</aside>

<style>
  aside {
    display: flex;
    flex-direction: column;
    gap: 22px;
    width: 248px;
    flex: none;
    padding: 20px 16px 16px;
    border-inline-end: 1px solid var(--line);
    background: var(--panel);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 6px;
    font-size: var(--fs-l);
    font-weight: 680;
    font-variation-settings: "SHRP" 100;
    letter-spacing: -0.01em;
  }

  .account {
    padding: 14px;
    border-radius: var(--r-l);
    background: var(--bg);
  }

  .riot-id {
    font-size: var(--fs-l);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .name {
    font-weight: 620;
  }

  .skeleton {
    display: inline-block;
    width: 60%;
    height: 0.9em;
    border-radius: 4px;
    background: var(--raised);
    vertical-align: middle;
  }

  .name.dim {
    color: var(--ink-2);
    font-weight: 450;
  }

  .tag {
    margin-inline-start: 2px;
    color: var(--ink-2);
  }

  .lights {
    display: grid;
    gap: 6px;
    margin: 12px 0 0;
    padding: 0;
    list-style: none;
    font-size: var(--fs-s);
  }

  .lights li {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .lights i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--ink-3);
  }

  .lights i {
    transition:
      background-color var(--t-2) var(--ease),
      box-shadow var(--t-2) var(--ease);
  }

  .lights .ok i {
    background: var(--ok);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--ok) 18%, transparent);
  }

  .lights .off i {
    background: var(--danger);
  }

  .lights .warn i {
    background: var(--warn);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--warn) 20%, transparent);
    animation: pulse 1.8s var(--ease-io) infinite;
  }

  @keyframes pulse {
    50% {
      box-shadow: 0 0 0 5px color-mix(in srgb, var(--warn) 6%, transparent);
    }
  }

  .state {
    margin-inline-start: auto;
    color: var(--ink-2);
  }

  .hint {
    margin-top: 12px;
    font-size: var(--fs-xs);
    line-height: 1.45;
    color: var(--ink-2);
  }

  nav {
    position: relative;
    display: grid;
    gap: 2px;
  }

  /* the selection marker slides between items instead of jumping */
  .indicator {
    position: absolute;
    inset-inline: 0;
    top: 0;
    height: 38px;
    border-radius: var(--r-m);
    background: var(--raised);
    box-shadow: inset 3px 0 0 var(--signal);
    transform: translateY(calc(var(--i) * 40px));
    transition:
      transform var(--t-3) var(--ease),
      opacity var(--t-2) var(--ease);
  }

  :global([dir="rtl"]) .indicator {
    box-shadow: inset -3px 0 0 var(--signal);
  }

  .indicator.hidden {
    opacity: 0;
  }

  nav button,
  .support {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 38px;
    padding: 0 10px;
    border: 0;
    border-radius: var(--r-m);
    background: transparent;
    color: var(--ink-2);
    font-weight: 520;
    text-align: start;
    cursor: pointer;
    transition:
      background-color var(--t-1) var(--ease),
      color var(--t-1) var(--ease);
  }

  nav button:hover:not(.active) {
    background: color-mix(in srgb, var(--raised) 60%, transparent);
    color: var(--ink);
  }

  nav button.active {
    color: var(--ink);
  }

  .label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .count {
    margin-inline-start: auto;
    font-size: var(--fs-s);
    color: var(--ink-3);
  }

  .bottom {
    display: grid;
    gap: 12px;
    margin-top: auto;
  }

  .support svg {
    flex: none;
    color: var(--signal-text);
    transition: transform var(--t-2) var(--ease);
  }

  .support:hover {
    background: var(--raised);
    color: var(--ink);
  }

  .support:hover svg {
    transform: scale(1.15);
  }

  .support.active {
    background: var(--raised);
    color: var(--ink);
    box-shadow: inset 0 0 0 1px var(--line);
  }

  .discord {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 40px;
    padding: 0 12px;
    border: 0;
    border-radius: var(--r-m);
    background: #5865f2;
    color: #fff;
    font-weight: 600;
    text-align: start;
    cursor: pointer;
    box-shadow: 0 1px 0 rgb(255 255 255 / 0.18) inset;
    transition:
      background-color var(--t-1) var(--ease),
      transform var(--t-1) var(--ease);
  }

  .discord .logo {
    flex: none;
    transition: transform var(--t-2) var(--ease);
  }

  .discord .label {
    flex: 1;
  }

  .discord .out {
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.7;
    transition:
      opacity var(--t-1) var(--ease),
      transform var(--t-1) var(--ease);
  }

  .discord:hover {
    background: #4752c4;
  }

  .discord:hover .logo {
    transform: rotate(-8deg) scale(1.08);
  }

  .discord:hover .out {
    opacity: 1;
    transform: translate(1px, -1px);
  }

  .discord:active {
    transform: translateY(1px);
  }

  .discord:focus-visible {
    outline: 2px solid var(--signal);
    outline-offset: 2px;
  }

  .discord .out:dir(rtl) {
    transform: scaleX(-1);
  }

</style>
