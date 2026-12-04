<script lang="ts">
  import { onMount, type Snippet } from "svelte";
  import { fade, fly, scale } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { dur } from "../lib/prefs.svelte";

  let {
    title,
    subtitle = "",
    width = 520,
    onclose,
    children,
    footer,
  }: {
    title: string;
    subtitle?: string;
    width?: number;
    onclose: () => void;
    children: Snippet;
    footer?: Snippet;
  } = $props();

  let dialog: HTMLDialogElement;

  onMount(() => dialog.showModal());
</script>

<!-- Full-window transparent dialog: the scrim and the panel are ours, so both can animate in and out. -->
<dialog
  bind:this={dialog}
  aria-label={title}
  oncancel={(e) => {
    e.preventDefault();
    onclose();
  }}
  onclick={(e) => {
    if (e.target === dialog || (e.target as HTMLElement).classList.contains("scrim")) onclose();
  }}
  transition:fade={{ duration: dur(170) }}
>
  <div class="scrim"></div>
  <div
    class="panel"
    style:width="{width}px"
    in:fly={{ y: 12, duration: dur(220), easing: cubicOut }}
    out:scale={{ start: 0.97, duration: dur(150), easing: cubicOut }}
  >
    <header>
      <h2>{title}</h2>
      {#if subtitle}<p class="muted">{subtitle}</p>{/if}
    </header>
    <div class="body">{@render children()}</div>
    {#if footer}
      <footer>{@render footer()}</footer>
    {/if}
  </div>
</dialog>

<style>
  dialog {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--ink);
    overflow: hidden;
  }

  dialog[open] {
    display: grid;
    place-items: center;
  }

  dialog::backdrop {
    background: transparent;
  }

  .scrim {
    position: absolute;
    inset: 0;
    background: var(--scrim);
  }

  .panel {
    position: relative;
    display: flex;
    flex-direction: column;
    max-width: calc(100vw - 48px);
    max-height: calc(100vh - 48px);
    border: 1px solid var(--line);
    border-radius: var(--r-l);
    background: var(--surface);
    box-shadow: 0 24px 64px var(--shadow);
  }

  header {
    padding: 22px 24px 0;
  }

  header p {
    margin-top: 4px;
  }

  /* The scrollbar (10px, app.css) gets its room up front: a list opened inside a tall dialog then
     adds the bar without pushing the content aside. The end padding makes up the rest of the 24px. */
  .body {
    padding-block: 18px;
    padding-inline: 24px 14px;
    overflow: hidden auto;
    scrollbar-gutter: stable;
  }

  footer {
    display: flex;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 10px;
    padding: 14px 24px 20px;
    border-top: 1px solid var(--line);
  }
</style>
