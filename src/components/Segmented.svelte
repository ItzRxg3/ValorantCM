<script lang="ts" generics="T extends string">
  let {
    value = $bindable(),
    options,
    label,
    disabled = false,
  }: {
    value: T;
    options: { value: T; label: string }[];
    label: string;
    disabled?: boolean;
  } = $props();

  const index = $derived(Math.max(0, options.findIndex((o) => o.value === value)));
</script>

<div
  class="seg"
  role="radiogroup"
  aria-label={label}
  style:--n={options.length}
  style:--i={index}
>
  <span class="thumb" aria-hidden="true"></span>
  {#each options as o (o.value)}
    <button
      type="button"
      role="radio"
      aria-checked={o.value === value}
      class:on={o.value === value}
      {disabled}
      onclick={() => (value = o.value)}>{o.label}</button
    >
  {/each}
</div>

<style>
  .seg {
    position: relative;
    display: inline-grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    padding: 3px;
    border-radius: var(--r-m);
    background: var(--bg);
    box-shadow: inset 0 0 0 1px var(--line);
  }

  /* one thumb slides under the selected option */
  .thumb {
    position: absolute;
    top: 3px;
    bottom: 3px;
    inset-inline-start: 3px;
    width: calc((100% - 6px) / var(--n));
    border-radius: var(--r-s);
    background: var(--raised-2);
    transform: translateX(calc(var(--i) * 100%));
    transition: transform var(--t-2) var(--ease);
  }

  :global([dir="rtl"]) .thumb {
    transform: translateX(calc(var(--i) * -100%));
  }

  button {
    position: relative;
    height: 30px;
    padding: 0 14px;
    border: 0;
    background: transparent;
    color: var(--ink-2);
    font-size: var(--fs-s);
    white-space: nowrap;
    cursor: pointer;
    transition: color var(--t-1) var(--ease);
  }

  button:hover:not(:disabled) {
    color: var(--ink);
  }

  button.on {
    color: var(--ink);
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
</style>
