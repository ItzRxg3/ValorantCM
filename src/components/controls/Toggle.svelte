<script lang="ts">
  let {
    checked,
    onchange,
    label,
    disabled = false,
  }: { checked: boolean; onchange: (v: boolean) => void; label: string; disabled?: boolean } = $props();
</script>

<button
  class="switch"
  role="switch"
  aria-checked={checked}
  aria-label={label}
  class:on={checked}
  {disabled}
  onclick={() => onchange(!checked)}><i></i></button
>

<style>
  .switch {
    position: relative;
    width: 38px;
    height: 22px;
    flex: none;
    padding: 0;
    border: 1px solid var(--line);
    border-radius: 11px;
    background: var(--raised);
    cursor: pointer;
    transition:
      background-color var(--t-2) var(--ease),
      border-color var(--t-2) var(--ease);
  }

  .switch:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .switch i {
    position: absolute;
    top: 2px;
    inset-inline-start: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--ink-2);
    transition:
      transform var(--t-2) var(--ease),
      background-color var(--t-2) var(--ease);
  }

  .switch.on {
    border-color: var(--signal);
    background: var(--signal);
  }

  .switch.on i {
    background: var(--signal-ink);
    transform: translateX(16px);
  }

  :global([dir="rtl"]) .switch.on i {
    transform: translateX(-16px);
  }
</style>
