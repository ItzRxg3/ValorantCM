<script lang="ts">
  import { errText, toast } from "../lib/state.svelte";
  import { LOCALES, i18n, systemLocale, t } from "../i18n/index.svelte";
  import { THEMES, changeLanguage, prefs, resolvedTheme, setMotion, setTheme, type Motion } from "../lib/prefs.svelte";
  import Segmented from "./Segmented.svelte";

  let motion = $state<Motion>(prefs.motion);

  $effect(() => {
    if (motion !== prefs.motion) setMotion(motion);
  });

  const systemName = $derived(LOCALES.find((l) => l.code === systemLocale())?.name ?? "English");

  function pickLanguage(code: string) {
    if (code !== i18n.pref) changeLanguage(code).catch((e) => toast(errText(e), "error"));
  }
</script>

<div class="view">
  <header class="bar">
    <h1>{t("settings.title")}</h1>
  </header>

  <div class="pane">
    <section>
      <h2>{t("settings.theme")}</h2>
      <ul class="themes" role="radiogroup" aria-label={t("settings.theme")}>
        {#each THEMES as th (th)}
          <li>
            <button
              class="theme"
              role="radio"
              aria-checked={prefs.theme === th}
              class:on={prefs.theme === th}
              onclick={() => setTheme(th)}
            >
              <!-- The preview carries the theme itself, so it shows its real colors. -->
              <span class="preview" class:split={th === "system"} data-theme={resolvedTheme(th === "system" ? "graphite" : th)}>
                <span class="side"></span>
                <span class="main">
                  <span class="line l1"></span>
                  <span class="line l2"></span>
                  <span class="accent"></span>
                </span>
                {#if th === "system"}
                  <span class="half" data-theme="light">
                    <span class="side"></span>
                    <span class="main">
                      <span class="line l1"></span>
                      <span class="line l2"></span>
                      <span class="accent"></span>
                    </span>
                  </span>
                {/if}
              </span>
              <span class="tname">{t(`themes.${th}`)}</span>
            </button>
          </li>
        {/each}
      </ul>
    </section>

    <section>
      <h2>{t("settings.language")}</h2>
      <ul class="langs" role="radiogroup" aria-label={t("settings.language")}>
        <li class="wide">
          <button role="radio" aria-checked={i18n.pref === "system"} class:on={i18n.pref === "system"} onclick={() => pickLanguage("system")}>
            {t("settings.systemLanguage", { name: systemName })}
          </button>
        </li>
        {#each LOCALES as l (l.code)}
          <li>
            <button
              role="radio"
              aria-checked={i18n.pref === l.code}
              class:on={i18n.pref === l.code}
              lang={l.code}
              dir={l.rtl ? "rtl" : "ltr"}
              onclick={() => pickLanguage(l.code)}>{l.name}</button
            >
          </li>
        {/each}
      </ul>
    </section>

    <section>
      <h2>{t("settings.motion")}</h2>
      <Segmented
        bind:value={motion}
        label={t("settings.motion")}
        options={[
          { value: "full", label: t("settings.motionFull") },
          { value: "reduced", label: t("settings.motionReduced") },
        ]}
      />
      <p class="note muted">{t("settings.motionHint")}</p>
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
    max-width: 860px;
    padding: 24px 0;
    border-bottom: 1px solid var(--line);
  }

  section:last-child {
    border-bottom: 0;
  }

  h2 {
    margin-bottom: 14px;
    font-size: var(--fs-l);
  }

  /* ---------- themes ---------- */

  .themes {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .theme {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    padding: 6px 6px 8px;
    border: 1px solid var(--line);
    border-radius: var(--r-l);
    background: transparent;
    text-align: start;
    cursor: pointer;
    transition:
      border-color var(--t-1) var(--ease),
      background-color var(--t-1) var(--ease),
      transform var(--t-1) var(--ease);
  }

  .theme:hover {
    background: var(--raised);
  }

  .theme.on {
    border-color: var(--signal);
    box-shadow: inset 0 0 0 1px var(--signal);
  }

  .preview {
    position: relative;
    display: flex;
    height: 72px;
    overflow: hidden;
    border-radius: var(--r-m);
    background: var(--bg);
    box-shadow: inset 0 0 0 1px var(--line);
  }

  .side {
    width: 30%;
    background: var(--panel);
    border-inline-end: 1px solid var(--line);
  }

  .main {
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 10px;
  }

  .line {
    height: 5px;
    border-radius: 3px;
    background: var(--ink);
  }

  .l1 {
    width: 70%;
  }

  .l2 {
    width: 45%;
    background: var(--ink-3);
  }

  .accent {
    width: 36px;
    height: 12px;
    margin-top: auto;
    border-radius: 3px;
    background: var(--signal);
  }

  /* "System": the light palette cut diagonally over the dark one */
  .half {
    position: absolute;
    inset: 0;
    display: flex;
    background: var(--bg);
    clip-path: polygon(62% 0, 100% 0, 100% 100%, 38% 100%);
  }

  .tname {
    padding-inline: 4px;
    font-size: var(--fs-s);
    font-weight: 540;
  }

  /* ---------- languages ---------- */

  .langs {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .langs .wide {
    grid-column: 1 / -1;
  }

  .langs button {
    width: 100%;
    height: 36px;
    padding: 0 12px;
    border: 1px solid transparent;
    border-radius: var(--r-m);
    background: transparent;
    color: var(--ink-2);
    text-align: start;
    cursor: pointer;
    transition:
      background-color var(--t-1) var(--ease),
      color var(--t-1) var(--ease),
      border-color var(--t-1) var(--ease);
  }

  .langs .wide button {
    width: auto;
  }

  .langs button:hover {
    background: var(--raised);
    color: var(--ink);
  }

  .langs button.on {
    border-color: var(--signal);
    background: var(--raised);
    color: var(--ink);
  }

  /* ---------- misc ---------- */

  .note {
    max-width: 68ch;
    margin: 10px 0;
    font-size: var(--fs-s);
  }
</style>
