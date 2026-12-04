<script lang="ts">
  import { flip } from "svelte/animate";
  import { fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { dismiss, toasts } from "../lib/state.svelte";
  import { dur } from "../lib/prefs.svelte";
  import { i18n, t } from "../i18n/index.svelte";

  const dir = $derived(i18n.locale === "ar" ? -1 : 1);
</script>

<div class="stack" aria-live="polite">
  {#each toasts as item (item.id)}
    <div
      class="toast {item.kind}"
      role={item.kind === "error" ? "alert" : "status"}
      animate:flip={{ duration: dur(200), easing: cubicOut }}
      in:fly={{ x: 28 * dir, duration: dur(220), easing: cubicOut }}
      out:fade={{ duration: dur(140) }}
    >
      <p>{item.text}</p>
      {#if item.action}
        <button
          class="btn small"
          onclick={() => {
            item.action?.run();
            dismiss(item.id);
          }}>{item.action.label}</button
        >
      {/if}
      <button class="close" aria-label={t("common.close")} onclick={() => dismiss(item.id)}>×</button>
    </div>
  {/each}
</div>

<style>
  .stack {
    position: fixed;
    inset-inline-end: 20px;
    bottom: 20px;
    z-index: 50;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, calc(100vw - 40px));
  }

  .toast {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 10px 12px 16px;
    border: 1px solid var(--line);
    border-inline-start: 3px solid var(--ok);
    border-radius: var(--r-m);
    background: var(--raised);
    box-shadow: 0 12px 32px var(--shadow);
  }

  .toast.warn {
    border-inline-start-color: var(--warn);
  }

  .toast.error {
    border-inline-start-color: var(--danger);
  }

  p {
    flex: 1;
    font-size: var(--fs-s);
    user-select: text;
  }

  .close {
    width: 26px;
    height: 26px;
    flex: none;
    border: 0;
    border-radius: var(--r-s);
    background: transparent;
    color: var(--ink-2);
    font-size: 18px;
    line-height: 1;
    cursor: pointer;
    transition:
      background-color var(--t-1) var(--ease),
      color var(--t-1) var(--ease);
  }

  .close:hover {
    background: var(--raised-2);
    color: var(--ink);
  }
</style>
