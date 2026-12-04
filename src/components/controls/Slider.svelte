<script lang="ts">
  import { i18n } from "../../i18n/index.svelte";

  /** A range with a number box next to it. `scale` shows 0–1 values as 0–100 (percent). */
  let {
    value,
    min,
    max,
    step = 1,
    scale = 1,
    unit = "",
    onchange,
    label,
    disabled = false,
  }: {
    value: number;
    min: number;
    max: number;
    step?: number;
    scale?: number;
    unit?: string;
    onchange: (v: number) => void;
    label: string;
    disabled?: boolean;
  } = $props();

  const decimals = $derived(Math.max(0, (String(step * scale).split(".")[1] ?? "").length));
  const shown = $derived(
    new Intl.NumberFormat(i18n.locale, { maximumFractionDigits: decimals, useGrouping: false }).format(value * scale),
  );

  function typed(el: HTMLInputElement) {
    const n = Number(el.value.replace(",", "."));
    if (el.value.trim() === "" || !Number.isFinite(n)) {
      el.value = shown;
      return;
    }
    const v = Math.min(max, Math.max(min, n / scale));
    onchange(Math.round(v / step) * step);
    el.value = shown;
  }
</script>

<div class="slider" class:disabled>
  <input
    type="range"
    {min}
    {max}
    {step}
    {value}
    {disabled}
    aria-label={label}
    style:--p="{((value - min) / (max - min || 1)) * 100}%"
    oninput={(e) => onchange(Number(e.currentTarget.value))}
  />
  <span class="box">
    <input
      class="num"
      inputmode="decimal"
      value={shown}
      {disabled}
      aria-label={label}
      onchange={(e) => typed(e.currentTarget)}
      onkeydown={(e) => e.key === "Enter" && e.currentTarget.blur()}
    />{#if unit}<span class="unit">{unit}</span>{/if}
  </span>
</div>

<style>
  .slider {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .disabled {
    opacity: 0.45;
  }

  input[type="range"] {
    width: 150px;
    height: 20px;
    margin: 0;
    background: transparent;
    appearance: none;
    cursor: pointer;
  }

  input[type="range"]::-webkit-slider-runnable-track {
    height: 4px;
    border-radius: 2px;
    background: linear-gradient(to right, var(--signal) var(--p), var(--raised-2) var(--p));
  }

  :global([dir="rtl"]) input[type="range"]::-webkit-slider-runnable-track {
    background: linear-gradient(to left, var(--signal) var(--p), var(--raised-2) var(--p));
  }

  input[type="range"]::-webkit-slider-thumb {
    width: 14px;
    height: 14px;
    margin-top: -5px;
    border: 2px solid var(--bg);
    border-radius: 50%;
    background: var(--signal);
    appearance: none;
    transition: transform var(--t-1) var(--ease);
  }

  input[type="range"]:hover::-webkit-slider-thumb {
    transform: scale(1.15);
  }

  .box {
    display: inline-flex;
    align-items: center;
    width: 76px;
    height: 30px;
    padding: 0 8px;
    border: 1px solid var(--line);
    border-radius: var(--r-s);
    background: var(--bg);
    transition: border-color var(--t-1) var(--ease);
  }

  .box:focus-within {
    border-color: var(--ink-2);
  }

  .box input {
    width: 100%;
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    font-size: var(--fs-s);
    text-align: end;
    outline: none;
  }

  .unit {
    margin-inline-start: 2px;
    font-size: var(--fs-xs);
    color: var(--ink-3);
  }
</style>
