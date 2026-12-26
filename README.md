# Bayview Racers 1.0.6

Chrome extension for [nfsu2.xyz](https://nfsu2.xyz/) with live timing, a customizable HUD and local race history.

## Load in Chrome

[Download the repository ZIP](https://github.com/zeezala/bayview-racers/archive/refs/heads/main.zip) and extract it. Open chrome://extensions, enable Developer mode, select **Load unpacked** and choose the folder containing manifest.json.

This is the unpacked QA build. Back up your garage before switching installations. The Chrome Web Store package omits the public key in manifest.json. Online features depend on server availability and account access.

## Tests

Run each `tests/*.test.cjs` with Node.js. Browser tests use Python and Playwright. Migration tests require the matching Chrome Web Store ZIP as an argument. Historical comparisons require separate development history or fixtures.

## Load in Firefox (Firefox build)
Download or build the Firefox ZIP (`bayview-racers-firefox.zip`) and extract it, or use this folder directly.
Open `about:debugging#/runtime/this-firefox`, select **Load Temporary Add-on** and choose the `manifest.json` in the folder.
The temporary add-on stays until Firefox closes. For a permanent install, sign it through addons.mozilla.org (AMO) or use Firefox Developer Edition with `xpinstall.signatures.required` set to false.
The database page opens from the toolbar button. The options page is `database.html`. It needs Firefox 140 or newer.

Notes on this build:
- The Chrome `key` is removed and `browser_specific_settings.gecko.id` is added (`bayview-racers@zeezala`).
- The background service worker is now a Firefox event page: `background.service_worker` is replaced by `background.scripts`, and the old `importScripts(...)` line is listed there in order instead.
- `browser-compat.js` runs first in every content script, background page and extension page. It points `chrome` at Firefox's promise-based `browser` namespace, because the shared code uses the promise form of the extension API.
