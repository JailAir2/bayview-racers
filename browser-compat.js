/* Firefox compatibility: the extension code uses the promise-based Chrome
   extension API. Firefox provides the same promises on the browser namespace.
   Point chrome at browser so the shared code works in both browsers. */
(function () {
  if (typeof browser === 'undefined' || !browser || !browser.runtime) return;
  try {
    Object.defineProperty(globalThis, 'chrome', { value: browser, configurable: true, writable: true });
  } catch (e) {
    try { globalThis.chrome = browser; } catch (_) {}
  }
})();
