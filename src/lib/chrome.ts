/**
 * The window is a WebView: without this it behaves like a browser tab (right-click menu with
 * Back/Reload/Print, F5, Ctrl+P, find bar, mouse back/forward). Text fields keep their
 * right-click menu so codes can still be pasted with the mouse.
 */
export function blockBrowserChrome() {
  const editable = (t: EventTarget | null) =>
    t instanceof HTMLElement && !!t.closest("input, textarea, [contenteditable='true']");

  window.addEventListener("contextmenu", (e) => {
    if (!editable(e.target)) e.preventDefault();
  });

  window.addEventListener(
    "keydown",
    (e) => {
      const k = e.key.toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      const blocked =
        k === "f5" ||
        k === "f3" ||
        k === "f7" ||
        (e.altKey && (k === "arrowleft" || k === "arrowright")) ||
        (ctrl && ["r", "p", "f", "g", "j", "h", "u", "s", "o"].includes(k)) ||
        (ctrl && e.shiftKey && ["r", "p"].includes(k));
      if (blocked) e.preventDefault();
    },
    { capture: true },
  );

  // mouse back/forward buttons would navigate the WebView history
  window.addEventListener("mouseup", (e) => {
    if (e.button === 3 || e.button === 4) e.preventDefault();
  });
}
