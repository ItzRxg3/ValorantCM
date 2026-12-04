<script lang="ts">
  import { shapes, type CrosshairSet } from "../lib/crosshair";
  import { t } from "../i18n/index.svelte";

  let {
    set,
    scale = 3,
    width = 160,
    height = 110,
    ties = false,
    label = "",
  }: {
    set: CrosshairSet | undefined | null;
    scale?: number;
    width?: number;
    height?: number;
    /** Form-tie holes in the corners, like a poured concrete range wall. */
    ties?: boolean;
    label?: string;
  } = $props();

  const vw = $derived(width / scale);
  const vh = $derived(height / scale);
  const rects = $derived(shapes(set ?? undefined));
</script>

<div class="plate" class:ties style:width="{width}px" style:height="{height}px" role="img" aria-label={label || t("crosshair.label")}>
  {#if set}
    <svg viewBox="{-vw / 2} {-vh / 2} {vw} {vh}" {width} {height} shape-rendering="crispEdges" aria-hidden="true">
      {#each rects as r, i (i)}
        <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={r.fill} fill-opacity={r.opacity} />
      {/each}
    </svg>
    {#if set.bHideCrosshair}
      <span class="note">{t("crosshair.hidden")}</span>
    {/if}
  {:else}
    <span class="note">{t("crosshair.none")}</span>
  {/if}
</div>

<style>
  .plate {
    position: relative;
    flex: none;
    overflow: hidden;
    border-radius: var(--r-s);
    background-color: var(--concrete);
    background-image:
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .28 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
      radial-gradient(130% 100% at 28% 12%, rgb(255 255 255 / 0.12), transparent 62%),
      linear-gradient(180deg, var(--concrete-hi), var(--concrete-lo));
    box-shadow:
      inset 0 0 0 1px rgb(0 0 0 / 0.28),
      inset 0 -30px 40px -34px rgb(0 0 0 / 0.5);
  }

  .plate.ties::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    --hole: radial-gradient(circle, rgb(30 28 24 / 0.55) 0 3px, rgb(255 255 255 / 0.18) 3.5px, transparent 4.5px);
    background:
      var(--hole) 14px 14px / 12px 12px no-repeat,
      var(--hole) calc(100% - 14px) 14px / 12px 12px no-repeat,
      var(--hole) 14px calc(100% - 14px) / 12px 12px no-repeat,
      var(--hole) calc(100% - 14px) calc(100% - 14px) / 12px 12px no-repeat;
  }

  svg {
    position: absolute;
    inset: 0;
  }

  .note {
    position: absolute;
    inset: auto 0 6px;
    text-align: center;
    font-size: 11px;
    color: rgb(30 28 24 / 0.7);
  }
</style>
