// Quick tooltips. The native `title` tooltip waits about a second; this one shows after a short
// pause. Elements keep their `title` (Svelte owns the attribute): while one is hovered or
// focused, its text moves into the tooltip and comes back when the pointer leaves.
const DELAY = 140;
const GAP = 8;
const EDGE = 6;

let tip: HTMLDivElement | null = null;
let target: HTMLElement | null = null;
let timer = 0;

/** Svelte may rewrite `title` while the text is in the tooltip (a click toggles a hint): keep up. */
const watch = new MutationObserver(() => {
  const el = target;
  if (!el?.hasAttribute("title")) return;
  const text = el.getAttribute("title") ?? "";
  el.removeAttribute("title");
  el.dataset.tip = text;
  if (!tip?.classList.contains("on")) return;
  if (text) place(el, text);
  else tip.classList.remove("on");
});

function box(): HTMLDivElement {
  if (!tip) {
    tip = document.createElement("div");
    tip.className = "tip";
    tip.id = "app-tip";
    tip.setAttribute("role", "tooltip");
    document.body.append(tip);
  }
  return tip;
}

function place(el: HTMLElement, text: string) {
  if (!el.isConnected) return;
  const d = box();
  d.textContent = text;
  const r = el.getBoundingClientRect();
  const w = d.offsetWidth;
  const h = d.offsetHeight;
  const x = Math.min(Math.max(r.left + r.width / 2 - w / 2, EDGE), innerWidth - w - EDGE);
  let y = r.bottom + GAP;
  if (y + h > innerHeight - EDGE) y = r.top - h - GAP;
  d.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  d.classList.add("on");
  el.setAttribute("aria-describedby", d.id);
}

/** Hides the tooltip; the text stays aside until the pointer leaves, so the native one can't pop up. */
function dismiss() {
  clearTimeout(timer);
  tip?.classList.remove("on");
}

function hide() {
  clearTimeout(timer);
  watch.disconnect();
  if (target) {
    const text = target.dataset.tip;
    if (text !== undefined && !target.hasAttribute("title")) target.setAttribute("title", text);
    delete target.dataset.tip;
    if (target.getAttribute("aria-describedby") === "app-tip") target.removeAttribute("aria-describedby");
    target = null;
  }
  tip?.classList.remove("on");
}

function start(el: HTMLElement | null, delay: number) {
  if (el === target) return;
  hide();
  const text = el?.getAttribute("title");
  if (!el || !text) return;
  el.dataset.tip = text;
  el.removeAttribute("title");
  target = el;
  watch.observe(el, { attributes: true, attributeFilter: ["title"] });
  timer = window.setTimeout(() => place(el, text), delay);
}

const owner = (e: Event) => (e.target instanceof Element ? e.target.closest<HTMLElement>("[title], [data-tip]") : null);

export function installTooltips() {
  document.addEventListener("pointerover", (e) => start(owner(e), DELAY), true);
  document.addEventListener(
    "pointerout",
    (e) => {
      if (target && !(e.relatedTarget instanceof Node && target.contains(e.relatedTarget))) hide();
    },
    true,
  );
  document.addEventListener(
    "focusin",
    (e) => {
      const el = owner(e);
      if (el?.matches(":focus-visible")) start(el, 0);
    },
    true,
  );
  document.addEventListener("focusout", hide, true);
  for (const ev of ["pointerdown", "keydown", "wheel", "scroll"]) document.addEventListener(ev, dismiss, true);
  window.addEventListener("blur", hide);
}
