// Settings shared by the desktop and every app (the web's retroui.json).
const KEY = "retroui.config";
let data = {};
try {
  data = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
} catch {
  data = {};
}

export const get = (key, fallback = null) => (key in data ? data[key] : fallback);

export function set(changes) {
  for (const [k, v] of Object.entries(changes)) {
    if (v === null || v === undefined) delete data[k];
    else data[k] = v;
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // private browsing or a full disk: settings last until the page closes
  }
}
