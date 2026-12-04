<script lang="ts">
  // The category list of the apply and sync dialogs: tick categories, open one to tick single
  // values, pick which crosshair profiles to add.
  import { fade, slide } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import type { Category, Config } from "../lib/api";
  import { isPartial, keptRows, optIn, skipKey, skipped, type ChangeRow, type Choice } from "../lib/changes";
  import { readCrosshair } from "../lib/edit";
  import { catHint, catTitle } from "../lib/labels";
  import { dur } from "../lib/prefs.svelte";
  import { t, tp } from "../i18n/index.svelte";
  import CrosshairPlate from "./CrosshairPlate.svelte";
  import Segmented from "./Segmented.svelte";

  let {
    config,
    cats,
    counts,
    rows,
    choice = $bindable(),
    running = false,
    lockSame = false,
    replaceLabel,
    appendLabel,
  }: {
    config: Config;
    cats: Category[];
    /** Changes per category: null while loading; a category left out has no count to show. */
    counts: Partial<Record<Category, number | null>> | null;
    rows: Partial<Record<Category, ChangeRow[]>>;
    choice: Choice;
    running?: boolean;
    /** A category with nothing to change can't be ticked (applying to one account). */
    lockSame?: boolean;
    replaceLabel: string;
    appendLabel: string;
  } = $props();

  let open = $state<Partial<Record<Category, boolean>>>({});
  const roll = () => ({ duration: dur(200), easing: cubicOut });

  const profiles = $derived(
    config.categories.crosshair ? (readCrosshair(config.categories.crosshair)?.profiles ?? []) : [],
  );
  const adding = $derived(!!choice.picked.crosshair && choice.mode === "append");
  const keptProfiles = $derived(profiles.filter((_, i) => !choice.profileSkip[i]).length);

  // The count fades in once, when the changes arrive; ticking values then updates it in place.
  function countText(c: Category): string {
    if (counts === null) return "…";
    if (c === "crosshair" && adding && profiles.length) return `${keptProfiles}/${profiles.length}`;
    if (!(c in counts)) return "";
    const n = counts[c];
    if (n === null || n === undefined) return t("apply.noFiles");
    if (n === 0) return t("apply.same");
    if (isPartial(choice, c, rows[c])) return t("apply.chosenOf", { n: keptRows(choice, c, rows[c]).length, all: tp("plural.changes", n) });
    return tp("plural.changes", n);
  }

  const partly = (c: Category) =>
    isPartial(choice, c, rows[c]) || (c === "crosshair" && adding && keptProfiles < profiles.length);

  function toggleCategory(c: Category, on: boolean) {
    choice.picked[c] = on;
    for (const r of rows[c] ?? []) delete choice.skip[skipKey(c, r.key)];
    if (c === "crosshair") choice.profileSkip = {};
  }

  function toggleItem(c: Category, key: string, on: boolean) {
    if (on && !choice.picked[c]) {
      // the first value ticked in an unticked category: just that one
      choice.picked[c] = true;
      for (const r of rows[c] ?? []) choice.skip[skipKey(c, r.key)] = r.key !== key;
      return;
    }
    choice.skip[skipKey(c, key)] = !on;
    if (!keptRows(choice, c, rows[c]).length) toggleCategory(c, false);
  }

  function toggleProfile(i: number, on: boolean) {
    choice.profileSkip[i] = !on;
  }
</script>

<ul class="cats">
  {#each cats as c (c)}
    {@const unavailable = lockSame && counts !== null && !counts[c]}
    {@const choosable = !unavailable && !!rows[c]?.length}
    <li>
      <div class="head">
        <label class:off={unavailable}>
          <input
            type="checkbox"
            class="check"
            checked={!!choice.picked[c]}
            {@attach (el) => {
              el.indeterminate = partly(c);
            }}
            onchange={(e) => toggleCategory(c, e.currentTarget.checked)}
            disabled={unavailable || running}
          />
          <span class="t">
            <span class="name">{catTitle(c)}</span>
            <span class="hint">{catHint(c)}</span>
          </span>
        </label>
        {#if choosable}
          <button
            class="n num hot more"
            title={t("apply.choose")}
            aria-expanded={!!open[c]}
            aria-controls="pick-items-{c}"
            onclick={() => (open[c] = !open[c])}
          >
            {#key counts === null}<span in:fade={{ duration: dur(140) }}>{countText(c)}</span>{/key}
            <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M5 7.5l5 5 5-5" /></svg>
          </button>
        {:else}
          <span class="n num" class:hot={!!counts?.[c]}
            >{#key counts === null}<span in:fade={{ duration: dur(140) }}>{countText(c)}</span>{/key}</span
          >
        {/if}
      </div>

      {#if choosable && open[c]}
        <ul class="items" id="pick-items-{c}" aria-label={t("apply.choose")} transition:slide={roll()}>
          {#each rows[c] ?? [] as r (r.key)}
            <li>
              <label>
                <input
                  type="checkbox"
                  class="check"
                  checked={!!choice.picked[c] && !skipped(choice, c, r.key)}
                  onchange={(e) => toggleItem(c, r.key, e.currentTarget.checked)}
                  disabled={running}
                />
                <span class="il"
                  >{r.label}{#if optIn(r.key)}<span class="note">{t("apply.optInHint")}</span>{/if}</span
                >
                {#if r.to !== null}
                  <span class="vals"
                    >{#if r.from !== null}<span class="from">{r.from}</span><span class="arrow" aria-hidden="true">→</span
                      >{/if}<span class="to">{r.to}</span></span
                  >
                {/if}
              </label>
            </li>
          {/each}
        </ul>
      {/if}

      {#if c === "crosshair" && choice.picked.crosshair}
        <!-- one block, so the profile list folds together with the mode switch -->
        <div class="fold" transition:slide={roll()}>
          <div class="mode">
            <Segmented
              bind:value={choice.mode}
              label={t("apply.crosshairModeLabel")}
              disabled={running}
              options={[
                { value: "replace", label: replaceLabel },
                { value: "append", label: appendLabel },
              ]}
            />
          </div>
          {#if adding && profiles.length > 1}
            <div class="fold" transition:slide={roll()}>
              <ul class="profiles" aria-label={t("apply.pickProfiles")}>
                {#each profiles as p, i (i)}
                  <li>
                    <label class="profile">
                      <input
                        type="checkbox"
                        class="check"
                        checked={!choice.profileSkip[i]}
                        onchange={(e) => toggleProfile(i, e.currentTarget.checked)}
                        disabled={running}
                      />
                      <CrosshairPlate set={p.primary} width={52} height={34} scale={1.5} label={p.profileName} />
                      <span class="pname">{p.profileName}</span>
                    </label>
                  </li>
                {/each}
              </ul>
              {#if keptProfiles === 0}
                <p class="empty" role="alert" transition:slide={roll()}>{t("apply.pickOne")}</p>
              {/if}
            </div>
          {/if}
        </div>
      {/if}
    </li>
  {/each}
</ul>

<style>
  .cats {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .cats > li {
    border-bottom: 1px solid var(--line);
  }

  .cats > li:last-child {
    border-bottom: 0;
  }

  .head {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  label {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    cursor: pointer;
  }

  .head label {
    flex: 1;
    min-width: 0;
  }

  label.off {
    cursor: default;
    opacity: 0.6;
  }

  .t {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .name {
    font-weight: 560;
  }

  .hint {
    font-size: var(--fs-xs);
    color: var(--ink-2);
  }

  .n {
    font-size: var(--fs-s);
    color: var(--ink-3);
    white-space: nowrap;
  }

  .n.hot {
    color: var(--ink);
  }

  .more {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-inline-end: -6px;
    padding: 4px 6px;
    border: 0;
    border-radius: var(--r-s);
    background: transparent;
    font: inherit;
    font-size: var(--fs-s);
    cursor: pointer;
  }

  .more:hover {
    background: var(--raised);
  }

  .more svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform var(--t-1) var(--ease);
  }

  .more[aria-expanded="true"] svg {
    transform: rotate(180deg);
  }

  /* Lists scroll only up and down: a row reaching past the edge would add a horizontal scrollbar,
     and the height it takes would jump in when the slide ends. */
  .items {
    display: grid;
    max-height: 264px;
    overflow: hidden auto;
    scrollbar-gutter: stable;
    margin: -4px 0 10px;
    padding: 0;
    padding-inline-start: 22px;
    list-style: none;
  }

  .items label {
    gap: 10px;
    padding: 6px 8px;
    border-radius: var(--r-s);
    font-size: var(--fs-s);
    transition: background-color var(--t-1) var(--ease);
  }

  .items label:hover,
  .profile:hover {
    background: color-mix(in srgb, var(--raised) 60%, transparent);
  }

  .il {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .note {
    font-size: var(--fs-xs);
    color: var(--ink-2);
  }

  .vals {
    display: inline-flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 6px;
    max-width: 55%;
    text-align: end;
  }

  .from,
  .arrow {
    color: var(--ink-3);
  }

  .arrow:dir(rtl) {
    transform: scaleX(-1);
  }

  .to {
    font-weight: 560;
  }

  /* A folding block keeps its children's margins inside it. Otherwise they would collapse out of it
     once the slide (which clips with overflow: hidden) ends, and the row below would jump. */
  .fold {
    display: flow-root;
  }

  .mode {
    margin: 0 0 12px;
    padding-inline-start: 30px;
  }

  .profiles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 2px 6px;
    max-height: 220px;
    overflow: hidden auto;
    scrollbar-gutter: stable;
    margin: -4px 0 12px;
    padding: 0;
    padding-inline-start: 24px;
    list-style: none;
  }

  .profile {
    gap: 8px;
    padding: 4px 6px;
    border-radius: var(--r-s);
    transition: background-color var(--t-1) var(--ease);
  }

  .profile :global(.plate) {
    transition:
      opacity var(--t-2) var(--ease),
      filter var(--t-2) var(--ease);
  }

  .profile:has(.check:not(:checked)) :global(.plate) {
    opacity: 0.45;
    filter: grayscale(0.8);
  }

  .empty {
    margin: -6px 0 12px;
    padding-inline-start: 30px;
    font-size: var(--fs-xs);
    color: var(--warn);
  }

  .pname {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--fs-s);
  }
</style>
