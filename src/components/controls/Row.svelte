<script lang="ts">
  import type { Snippet } from "svelte";
  import { t } from "../../i18n/index.svelte";

  /** One setting: label on the start side, control on the end side. `changed` marks a value
   *  that differs from the game's default; `onreset` puts the default back. */
  let {
    label,
    hint = "",
    changed = false,
    onreset,
    children,
  }: { label: string; hint?: string; changed?: boolean; onreset?: () => void; children: Snippet } = $props();
</script>

<li class="row" class:changed>
  <span class="lab">
    <span>{label}</span>
    {#if hint}<span class="hint">{hint}</span>{/if}
  </span>
  <span class="ctl">{@render children()}</span>
  <span class="reset-slot">
    {#if changed && onreset}
      <button class="reset" title={t("tabs.resetDefault")} aria-label={t("tabs.resetDefault")} onclick={onreset}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"
          ><path
            d="M3.5 6.5A5 5 0 1 1 3 9"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          /><path d="M2.5 3v3.8h3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg
        >
      </button>
    {/if}
  </span>
</li>

<style>
  .row {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    min-height: 48px;
    padding-block: 6px;
    padding-inline: 14px 6px;
    border-bottom: 1px solid color-mix(in srgb, var(--line) 60%, transparent);
  }

  /* a value this config sets (differs from the game default) */
  .row::before {
    content: "";
    position: absolute;
    inset-block: 12px;
    inset-inline-start: 0;
    width: 3px;
    border-radius: 2px;
    background: var(--signal);
    opacity: 0;
    transition: opacity var(--t-2) var(--ease);
  }

  .row.changed::before {
    opacity: 1;
  }

  .lab {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    font-size: var(--fs-s);
  }

  .hint {
    font-size: var(--fs-xs);
    color: var(--ink-3);
  }

  .ctl {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .reset-slot {
    width: 26px;
    flex: none;
  }

  .reset {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 0;
    border-radius: var(--r-s);
    background: transparent;
    color: var(--ink-3);
    cursor: pointer;
    transition:
      background-color var(--t-1) var(--ease),
      color var(--t-1) var(--ease);
  }

  .reset:hover {
    background: var(--raised);
    color: var(--ink);
  }
</style>
