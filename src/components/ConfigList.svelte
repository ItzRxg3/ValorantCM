<script lang="ts">
  import { app, editor, editorDirty, stopEditing } from "../lib/state.svelte";
  import { currentProfile } from "../lib/crosshair";
  import { CATEGORY_ORDER, catTitle } from "../lib/labels";
  import { flip } from "svelte/animate";
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { t } from "../i18n/index.svelte";
  import { dur } from "../lib/prefs.svelte";
  import { shortDate } from "../lib/format";
  import CrosshairPlate from "./CrosshairPlate.svelte";

  /** Another config has unsaved changes: finish those first. */
  const blocked = $derived(editorDirty() ? editor.id : null);

  function open(id: string) {
    if (editor.id && editor.id !== id) stopEditing();
    app.selectedId = id;
  }
</script>

<ul class="list" aria-label={t("configs.listLabel")}>
  {#each app.configs as c (c.id)}
    <li animate:flip={{ duration: dur(200), easing: cubicOut }} in:fly={{ x: -10, duration: dur(200), easing: cubicOut }}>
      <button
        class="item"
        class:active={c.id === app.selectedId}
        disabled={!!blocked && blocked !== c.id}
        title={blocked && blocked !== c.id ? t("editor.finishFirst") : undefined}
        onclick={() => open(c.id)}
      >
        <CrosshairPlate set={currentProfile(c)?.primary} width={64} height={48} scale={2} label={t("configs.crosshairOfConfig")} />
        <span class="text">
          <span class="name" dir="auto">{c.name}</span>
          <span class="meta num">{shortDate(c.createdAt)}</span>
          <span class="strip" title={CATEGORY_ORDER.filter((k) => c.categories[k]).map(catTitle).join(", ")}>
            {#each CATEGORY_ORDER as k (k)}
              <i class:on={!!c.categories[k]}></i>
            {/each}
          </span>
        </span>
      </button>
    </li>
  {/each}
</ul>

<style>
  .list {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0;
    padding: 8px;
    list-style: none;
    overflow-y: auto;
  }

  .item {
    display: flex;
    gap: 12px;
    align-items: center;
    width: 100%;
    padding: 8px;
    border: 0;
    border-radius: var(--r-m);
    background: transparent;
    text-align: start;
    cursor: pointer;
    transition:
      background-color var(--t-1) var(--ease),
      box-shadow var(--t-2) var(--ease);
  }

  .item:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .item:hover:not(:disabled) {
    background: var(--panel);
  }

  .item.active {
    background: var(--raised);
    box-shadow: inset 3px 0 0 var(--signal);
  }

  :global([dir="rtl"]) .item.active {
    box-shadow: inset -3px 0 0 var(--signal);
  }

  .text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .name {
    font-weight: 560;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .meta {
    font-size: var(--fs-xs);
    color: var(--ink-2);
  }

  /* one segment per category, in fixed order: lit = included in the config */
  .strip {
    display: flex;
    gap: 3px;
    margin-top: 5px;
  }

  .strip i {
    width: 12px;
    height: 3px;
    border-radius: 1px;
    background: var(--line);
    transition: background-color var(--t-2) var(--ease);
  }

  .strip i.on {
    background: var(--ink-2);
  }

  .item.active .strip i.on {
    background: var(--signal);
  }
</style>
