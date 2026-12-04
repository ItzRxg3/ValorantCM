// Listens for the next key, mouse button or wheel step and reports it as VALORANT's key name.
import { ueKeyFromKeyboard, ueKeyFromMouse, ueKeyFromWheel } from "./edit";

/** Starts listening; `done` gets the key name, or null when cancelled (Esc). Returns a stop function. */
export function captureKey(done: (key: string | null) => void): () => void {
  let active = true;
  const opts = { capture: true };
  const swallow = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const finish = (key: string | null, e: Event) => {
    swallow(e);
    stop(e.type === "mousedown");
    done(key);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") return finish(null, e);
    const k = ueKeyFromKeyboard(e);
    if (k) finish(k, e);
    else e.preventDefault();
  };
  const onMouse = (e: MouseEvent) => finish(ueKeyFromMouse(e), e);
  const onWheel = (e: WheelEvent) => {
    const k = ueKeyFromWheel(e);
    if (k) finish(k, e);
  };

  // attach after the click that started the capture has finished
  const timer = setTimeout(() => {
    if (!active) return;
    window.addEventListener("keydown", onKey, opts);
    window.addEventListener("mousedown", onMouse, opts);
    window.addEventListener("wheel", onWheel, { capture: true, passive: false });
    window.addEventListener("contextmenu", swallow, opts);
  });

  function stop(afterMouse = false) {
    if (!active) return;
    active = false;
    clearTimeout(timer);
    window.removeEventListener("keydown", onKey, opts);
    window.removeEventListener("mousedown", onMouse, opts);
    window.removeEventListener("wheel", onWheel, opts);
    // the click that follows a captured mouse button must not press anything
    if (afterMouse) window.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => {
      window.removeEventListener("click", swallow, opts);
      window.removeEventListener("contextmenu", swallow, opts);
    }, 300);
  }

  return () => stop();
}
