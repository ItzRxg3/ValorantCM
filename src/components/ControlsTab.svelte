<script lang="ts">
  import { onDestroy } from "svelte";
  import type { Config } from "../lib/api";
  import { mutate, working } from "../lib/state.svelte";
  import { actionLabel, groupBinds, keyLabel, mappingsOf, type Mapping } from "../lib/labels";
  import { BIND_GROUPS, defaultKey } from "../lib/catalog";
  import { captureKey } from "../lib/capture";
  import { t } from "../i18n/index.svelte";

  let { config }: { config: Config } = $props();

  const work = $derived(working(config));
  const data = $derived(work.categories.binds);
  const stored = $derived(mappingsOf(data));

  const general = (m: Mapping) => !m.characterName || m.characterName === "None";
  const agentBinds = $derived(groupBinds(stored.filter((m) => !general(m))));

  /** Actions with a stored general bind that the default list doesn't know. */
  const extra = $derived.by(() => {
    const known = new Set(BIND_GROUPS.flatMap((g) => g.actions));
    return [...new Set(stored.filter((m) => general(m) && !known.has(m.name)).map((m) => m.name))];
  });
  const groups = $derived.by(() => {
    if (!extra.length) return BIND_GROUPS;
    const other = BIND_GROUPS.find((g) => g.id === "other");
    return [
      ...BIND_GROUPS.filter((g) => g !== other),
      { id: "other", actions: [...(other?.actions ?? []), ...extra] },
    ];
  });

  function storedBind(name: string, slot: number): Mapping | undefined {
    return stored.find((m) => general(m) && m.name === name && (m.bindIndex ?? 0) === slot);
  }

  /** null: nothing stored and the game's default for this slot isn't known */
  function shown(name: string, slot: number): Mapping | null {
    const m = storedBind(name, slot);
    if (m) return m;
    const def = defaultKey(name, slot);
    return def === undefined ? null : { name, bindIndex: slot, key: def };
  }

  const changed = (name: string, slot: number) => {
    const m = storedBind(name, slot);
    const def = defaultKey(name, slot);
    return !!m && (def === undefined || m.key !== def || !!(m.shift || m.ctrl || m.alt));
  };

  /** Sets a general bind; the default key removes the stored entry, as the game does. */
  function setBind(name: string, slot: number, key: string | null) {
    mutate(config, (d) => {
      const cat = (d.categories.binds ??= {});
      const extraData = (cat.extra ??= {});
      const list = (extraData.actionMappings ??= []) as Mapping[];
      const i = list.findIndex((m) => general(m) && m.name === name && (m.bindIndex ?? 0) === slot);
      const def = defaultKey(name, slot);
      if (key === null || key === def) {
        if (i >= 0) list.splice(i, 1);
      } else if (i >= 0) {
        Object.assign(list[i], { key, shift: false, ctrl: false, alt: false });
      } else {
        const withHold = list.some((m) => "tapHoldType" in m);
        list.push({
          alt: false,
          bindIndex: slot,
          characterName: "None",
          cmd: false,
          ctrl: false,
          key,
          name,
          shift: false,
          ...(withHold ? { tapHoldType: "None" } : {}),
        } as Mapping);
      }
    });
  }

  // ---------- movement (axis mappings: W/S on MoveForward, D/A on MoveRight) ----------

  interface Axis {
    name: string;
    scale: number;
    bindIndex?: number;
    characterName?: string;
    key: string;
  }

  const MOVES = [
    { id: "MoveForward+", name: "MoveForward", scale: 1, def: "W" },
    { id: "MoveForward-", name: "MoveForward", scale: -1, def: "S" },
    { id: "MoveRight-", name: "MoveRight", scale: -1, def: "A" },
    { id: "MoveRight+", name: "MoveRight", scale: 1, def: "D" },
    { id: "MoveUp+", name: "MoveUp", scale: 1, def: "SpaceBar" },
    { id: "MoveUp-", name: "MoveUp", scale: -1, def: "LeftControl" },
    { id: "ObserverMoveUp+", name: "ObserverMoveUp", scale: 1, def: "E" },
    { id: "ObserverMoveUp-", name: "ObserverMoveUp", scale: -1, def: "Q" },
  ];

  const axes = $derived(
    (Array.isArray(data?.extra?.axisMappings) ? data.extra.axisMappings : []) as Axis[],
  );

  const sameAxis = (a: Axis, name: string, scale: number, slot: number) =>
    general(a as Mapping) && a.name === name && Math.sign(a.scale) === Math.sign(scale) && (a.bindIndex ?? 0) === slot;

  function axisKey(mv: (typeof MOVES)[number], slot: number): string {
    return axes.find((a) => sameAxis(a, mv.name, mv.scale, slot))?.key ?? (slot === 0 ? mv.def : "None");
  }

  const axisChanged = (mv: (typeof MOVES)[number], slot: number) =>
    axisKey(mv, slot) !== (slot === 0 ? mv.def : "None");

  function setAxis(mv: (typeof MOVES)[number], slot: number, key: string | null) {
    mutate(config, (d) => {
      const extraData = ((d.categories.binds ??= {}).extra ??= {});
      const list = (extraData.axisMappings ??= []) as Axis[];
      const i = list.findIndex((a) => sameAxis(a, mv.name, mv.scale, slot));
      const def = slot === 0 ? mv.def : "None";
      if (key === null || key === def) {
        if (i >= 0) list.splice(i, 1);
      } else if (i >= 0) list[i].key = key;
      else list.push({ bindIndex: slot, characterName: "None", key, name: mv.name, scale: mv.scale });
    });
  }

  function setAgentBind(target: Mapping, key: string | null) {
    mutate(config, (d) => {
      const list = (d.categories.binds?.extra?.actionMappings ?? []) as Mapping[];
      const i = list.findIndex(
        (m) => m.name === target.name && m.characterName === target.characterName && (m.bindIndex ?? 0) === (target.bindIndex ?? 0),
      );
      if (i < 0) return;
      if (key === null) list.splice(i, 1);
      else Object.assign(list[i], { key, shift: false, ctrl: false, alt: false });
    });
  }

  // ---------- capture ----------

  let listening = $state<string | null>(null);
  let stop: (() => void) | null = null;

  function listen(id: string, apply: (key: string) => void) {
    stop?.();
    listening = id;
    stop = captureKey((key) => {
      listening = null;
      stop = null;
      if (key) apply(key);
    });
  }

  onDestroy(() => stop?.());
</script>

{#if !data}
  <p class="muted note">{t("tabs.notInConfig")}</p>
{:else}
  <h2 class="kb">{t("tabs.keybinds")}</h2>
  <p class="muted hintline">{t("tabs.bindsHint")}</p>

  <h3>{t("bindGroups.movement")}</h3>
  <ul class="binds">
    <li class="head" aria-hidden="true">
      <span></span><span>{t("tabs.primaryKey")}</span><span>{t("tabs.secondaryKey")}</span><span></span>
    </li>
    {#each MOVES as mv (mv.id)}
      {@const isChanged = axisChanged(mv, 0) || axisChanged(mv, 1)}
      <li class:changed={isChanged}>
        <span class="lab">{t(`moves.${mv.id}`)}</span>
        {#each [0, 1] as slot (slot)}
          {@const key = axisKey(mv, slot)}
          {@const id = `${mv.id}|${slot}`}
          <button
            class="key"
            class:none={key === "None"}
            class:listening={listening === id}
            title={t("editor.rebind")}
            onclick={() => listen(id, (k) => setAxis(mv, slot, k))}
            oncontextmenu={(e) => {
              e.preventDefault();
              setAxis(mv, slot, "None");
            }}
          >
            <span class:off={listening === id}>{keyLabel({ name: mv.name, key })}</span><span
              class:off={listening !== id}
              aria-hidden={listening !== id}>{t("editor.pressKey")}</span
            >
          </button>
        {/each}
        <span class="reset-slot">
          {#if isChanged}
            <button
              class="reset"
              title={t("tabs.resetDefault")}
              aria-label={t("tabs.resetDefault")}
              onclick={() => {
                setAxis(mv, 0, null);
                setAxis(mv, 1, null);
              }}>↺</button
            >
          {/if}
        </span>
      </li>
    {/each}
  </ul>

  {#each groups as g (g.id)}
    {#if g.id === "spectating"}
      <details class="fold">
        <summary><h3>{t(`bindGroups.${g.id}`)}</h3></summary>
        {@render group(g)}
      </details>
    {:else}
      {#if g.id !== "movement"}<h3>{t(`bindGroups.${g.id}`)}</h3>{/if}
      {@render group(g)}
    {/if}
  {/each}

  {#snippet group(g: { id: string; actions: string[] })}
    <ul class="binds" class:joined={g.id === "movement"}>
      {#if g.id !== "movement"}
        <li class="head" aria-hidden="true">
          <span></span><span>{t("tabs.primaryKey")}</span><span>{t("tabs.secondaryKey")}</span><span></span>
        </li>
      {/if}
      {#each g.actions as name (name)}
        {@const isChanged = changed(name, 0) || changed(name, 1)}
        <li class:changed={isChanged}>
          <span class="lab">{actionLabel(name)}</span>
          {#each [0, 1] as slot (slot)}
            {@const m = shown(name, slot)}
            {@const id = `${name}|${slot}`}
            <button
              class="key"
              class:none={!m || m.key === "None"}
              class:listening={listening === id}
              title={t("editor.rebind")}
              onclick={() => listen(id, (k) => setBind(name, slot, k))}
              oncontextmenu={(e) => {
                e.preventDefault();
                setBind(name, slot, "None");
              }}
            >
              <span class:off={listening === id}>{m ? keyLabel(m) : t("tabs.gameDefault")}</span><span
                class:off={listening !== id}
                aria-hidden={listening !== id}>{t("editor.pressKey")}</span
              >
            </button>
          {/each}
          <span class="reset-slot">
            {#if isChanged}
              <button
                class="reset"
                title={t("tabs.resetDefault")}
                aria-label={t("tabs.resetDefault")}
                onclick={() => {
                  setBind(name, 0, null);
                  setBind(name, 1, null);
                }}>↺</button
              >
            {/if}
          </span>
        </li>
      {/each}
    </ul>
  {/snippet}

  {#if agentBinds.length}
    <h3>{t("bindGroups.agents")}</h3>
    {#each agentBinds as [agent, maps] (agent)}
      <h4>{t("detail.agent", { name: agent })}</h4>
      <ul class="binds agent">
        {#each maps as m, i (`${m.name}|${m.bindIndex ?? 0}|${i}`)}
          {@const id = `${agent}|${m.name}|${m.bindIndex ?? 0}`}
          <li class="changed">
            <span class="lab"
              >{actionLabel(m.name)}{#if (m.bindIndex ?? 0) > 0}<span class="muted">{t("detail.secondary")}</span>{/if}</span
            >
            <button class="key" class:none={m.key === "None"} class:listening={listening === id} onclick={() => listen(id, (k) => setAgentBind(m, k))}>
              <span class:off={listening === id}>{keyLabel(m)}</span><span class:off={listening !== id} aria-hidden={listening !== id}
                >{t("editor.pressKey")}</span
              >
            </button>
            <span></span>
            <span class="reset-slot">
              <button class="reset" title={t("editor.removeBind")} aria-label={t("editor.removeBind")} onclick={() => setAgentBind(m, null)}
                >↺</button
              >
            </span>
          </li>
        {/each}
      </ul>
    {/each}
  {/if}
{/if}

<style>
  .note {
    padding: 24px 0;
  }

  .kb {
    margin: 30px 0 0;
    padding-top: 18px;
    border-top: 1px solid var(--line);
    font-size: var(--fs-l);
  }

  .hintline {
    padding-top: 6px;
    font-size: var(--fs-xs);
  }

  .fold summary {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    list-style: none;
  }

  .fold summary::-webkit-details-marker {
    display: none;
  }

  .fold summary::before {
    content: "";
    width: 7px;
    height: 7px;
    margin-top: 18px;
    border-right: 2px solid var(--ink-3);
    border-bottom: 2px solid var(--ink-3);
    transform: rotate(-45deg);
    transition: transform var(--t-2) var(--ease);
  }

  .fold[open] summary::before {
    transform: rotate(45deg);
  }

  h3 {
    margin: 24px 0 6px;
    font-size: var(--fs-m);
  }

  h4 {
    margin: 14px 0 4px;
    font-size: var(--fs-s);
    color: var(--ink-2);
  }

  .binds {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .binds li {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 150px 150px 26px;
    align-items: center;
    gap: 10px;
    min-height: 44px;
    padding-inline: 14px 6px;
    border-bottom: 1px solid color-mix(in srgb, var(--line) 60%, transparent);
    font-size: var(--fs-s);
  }

  .binds li.head {
    min-height: 28px;
    border-bottom: 0;
    font-size: var(--fs-xs);
    color: var(--ink-3);
    text-align: center;
  }

  .binds li::before {
    content: "";
    position: absolute;
    inset-block: 11px;
    inset-inline-start: 0;
    width: 3px;
    border-radius: 2px;
    background: var(--signal);
    opacity: 0;
    transition: opacity var(--t-2) var(--ease);
  }

  .binds li.changed::before {
    opacity: 1;
  }

  .binds.joined {
    margin-top: -1px;
  }

  .lab {
    min-width: 0;
  }

  .key {
    display: inline-grid;
    height: 30px;
    padding: 0 10px;
    border: 1px solid var(--line);
    border-bottom-width: 2px;
    border-radius: var(--r-s);
    background: var(--raised);
    font-size: var(--fs-xs);
    font-weight: 560;
    white-space: nowrap;
    cursor: pointer;
    transition:
      border-color var(--t-1) var(--ease),
      background-color var(--t-1) var(--ease);
  }

  .key > span {
    grid-area: 1 / 1;
    align-self: center;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .key > .off {
    visibility: hidden;
  }

  .key:hover {
    border-color: var(--ink-3);
  }

  .key.none {
    border-style: dashed;
    background: transparent;
    color: var(--ink-3);
  }

  .key.listening {
    border-color: var(--signal);
    color: var(--signal-text);
    animation: listen 1.2s var(--ease-io) infinite;
  }

  @keyframes listen {
    50% {
      border-color: color-mix(in srgb, var(--signal) 35%, transparent);
    }
  }

  .reset-slot {
    width: 26px;
  }

  .reset {
    width: 26px;
    height: 26px;
    padding: 0;
    border: 0;
    border-radius: var(--r-s);
    background: transparent;
    color: var(--ink-3);
    font-size: 15px;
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
