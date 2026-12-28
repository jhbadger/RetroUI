import * as fs from "./fs.js";
import { restyle } from "./theme.js";
import { h } from "./ui.js";
import "./apps/index.js";
import * as shell from "./shell.js";
import { giveBooks } from "./books.js";
import { start as startReminders } from "./apps/calendar-store.js";

// A new version was fetched in the background: offer it, never force it.
function offerUpdate() {
  if (document.querySelector(".update")) return;
  document.body.append(h("div.update", "A new version of RetroUI is ready.",
    h("button", { onclick: () => location.reload() }, "Use It"), h("button", { onclick: (e) => e.target.parentNode.remove() }, "Later")));
}
if ("serviceWorker" in navigator) {
  const before = navigator.serviceWorker.controller?.scriptURL;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (before && navigator.serviceWorker.controller?.scriptURL === before) offerUpdate();
  });
  navigator.serviceWorker.addEventListener("message", (e) => e.data?.type === "new-version" && offerUpdate());
  navigator.serviceWorker.startMessages();
  const check = () => navigator.serviceWorker.getRegistration().then((r) => r?.update()).catch(() => {});
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && check());
  setInterval(check, 3600e3);
}

restyle();
await fs.start();
shell.start();
giveBooks();
startReminders();
