import "@fontsource-variable/geologica/full.css";
import "./app.css";
import { mount } from "svelte";
import App from "./App.svelte";
import { initI18n } from "./i18n/index.svelte";
import { initPrefs } from "./lib/prefs.svelte";
import { blockBrowserChrome } from "./lib/chrome";
import { installTooltips } from "./lib/tooltip";

blockBrowserChrome();
installTooltips();
initPrefs();
initI18n().finally(() => mount(App, { target: document.getElementById("app")! }));
