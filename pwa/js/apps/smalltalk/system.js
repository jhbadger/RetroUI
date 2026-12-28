// The Smalltalk system, away from the page: mini-smalltalk's own virtual machine (st.wasm, made from its C),
// its files in memory, and the jobs it is given, one after another.
//
// It has no windows: `post` sends what happens to whoever made it (worker.js, or a check under node).
import makeMachine from "./st.mjs";
import { unzip } from "../../zip.js";

export const HOME = "/Documents/Smalltalk"; // where changes.st and st.image are, and where names without a folder lead
const KERNEL = "/st", OWN = /^\/(st|dev|proc|tmp|home)(\/|$)/; // folders that are not the desktop's
const MORE = 1, WAITING = 2, DONE = 4, FAILED = 8, OTHER_FAILED = 16, SLICE = 30;
const NUMBERS = new Set(["web_length", "web_changes_count", "web_changes_failures", "web_eval", "web_send", "web_run", "web_stop", "web_result", "web_debug", "web_is_nil", "web_is_text", "web_field", "web_globals"]);
const NOTHING = new Set(["web_release", "web_arg_text", "web_arg_int", "web_answer", "web_accept_comment", "web_remove_method", "web_remove_class", "web_collect"]);
const LISTS = new Set(["web_strings", "web_fields", "web_categories", "web_classes", "web_protocols", "web_selectors", "web_find", "web_menu"]);
export const SEEN_BY_PAGE = new Set([...LISTS, "web_text", "web_class_name", "web_field", "web_release", "web_source", "web_protocol_of", "web_category_of", "web_comment", "web_definition", "web_accept", "web_accept_comment",
  "web_remove_method", "web_remove_class", "web_file_out", "web_collect"]);

// a turn of the event loop, sooner than setTimeout gives one
const channel = new MessageChannel(), turns = [];
channel.port1.onmessage = () => turns.shift()?.();
channel.port1.unref?.();
const soon = () => new Promise((ok) => {
  turns.push(ok);
  channel.port1.ref?.();
  channel.port2.postMessage(0);
});

export async function makeSystem({ zip, wasm, disk = [], post, oldImage = false }) {
  const event = (kind, a, b, c, n) => {
    if (kind === "transcript") said += a;
    else post({ event: kind, a, b, c, n });
  };
  let said = "";
  const machine = await makeMachine({ event, ...(wasm ? { wasmBinary: wasm } : {}), print: () => {}, printErr: () => {} }), { FS } = machine;
  const call = (name, ...args) => {
    const r = machine.ccall(name, NUMBERS.has(name) ? "number" : NOTHING.has(name) ? null : "string", args.map((a) => typeof a), args);
    return LISTS.has(name) ? r.split("\x1e").slice(0, -1) : r;
  };
  // Text can have a NUL in it, which "string" would stop at.  (Nothing else here can.)
  const text = (h) => call("web_text", h);

  // ---- files: the desktop's, copied into memory, and what is changed there, told to the page
  const touched = new Set(), known = new Set();
  let quiet = true;
  const touch = (path) => quiet || !path || OWN.test(path) || touched.add(path);
  const inside = (path) => {
    touch(path);
    try {
      if (FS.isDir(FS.stat(path).mode)) for (const n of FS.readdir(path)) if (n !== "." && n !== "..") inside(`${path}/${n}`);
    } catch { /* it is gone */ }
  };
  Object.assign(FS.trackingDelegate, {
    onWriteToFile: touch, onDeletePath: touch, onMakeDirectory: touch, willMovePath: inside,
    onMovePath: (a, b) => inside(b), onOpenFile: (path, flags) => flags & 3 && touch(path),
  });
  const quietly = (fn) => {
    const was = quiet;
    quiet = true;
    try {
      return fn();
    } finally {
      quiet = was;
    }
  };
  const exists = (path) => FS.analyzePath(path).exists;
  const remove = (path) => {
    if (!exists(path)) return;
    if (FS.isDir(FS.stat(path).mode)) {
      for (const n of FS.readdir(path)) if (n !== "." && n !== "..") remove(`${path}/${n}`);
      FS.rmdir(path);
    } else FS.unlink(path);
  };
  // A file that is listed, but whose contents are still on the desktop's disk: they come when they are first asked for.
  function putLater({ path, size, time }) {
    FS.writeFile(path, "");
    const { node } = FS.lookupPath(path), { getattr, setattr } = node.node_ops;
    let here = false;
    node.node_ops = { ...node.node_ops, getattr: (n) => ({ ...getattr(n), ...(here ? {} : { size }) }), setattr: (n, attr) => {
      if (attr.size !== undefined) here = true; // it is being written afresh
      setattr(n, attr);
    } };
    node.stream_ops = { ...node.stream_ops, open: () => {
      if (here) return;
      post({ need: path });
      throw new FS.ErrnoError(6);
    } };
    FS.utime(path, time, time);
  }
  const bring = (files) => quietly(() => {
    for (const f of files) {
      if (OWN.test(f.path) || f.path === "/") continue;
      try {
        if (f.gone) {
          known.delete(f.path);
          remove(f.path);
          continue;
        }
        known.add(f.path);
        if (f.dir) {
          FS.mkdirTree(f.path);
          continue;
        }
        FS.mkdirTree(f.path.slice(0, f.path.lastIndexOf("/")) || "/");
        remove(f.path);
        if (f.data) {
          FS.writeFile(f.path, f.data);
          FS.utime(f.path, f.time, f.time);
        } else putLater(f);
      } catch (e) {
        console.warn(f.path, e);
      }
    }
  });
  function tell() { // what has been written, said, and changed since the last time
    for (const path of touched) {
      if (!exists(path)) {
        if (known.delete(path)) post({ op: "trash", args: [path] });
        continue;
      }
      known.add(path);
      post(FS.isDir(FS.stat(path).mode) ? { op: "mkdir", args: [path] } : { op: "write", args: [path, FS.readFile(path)] });
    }
    touched.clear();
    if (said) post({ transcript: said });
    said = "";
    const now = [call("web_changes_count"), call("web_changes_failures"), call("web_globals")];
    if (now.some((n, i) => n !== before[i])) post({ changed: { count: now[0], failed: now[1] - before[1], path: call("web_changes_path") } });
    before = now;
  }
  let before = [0, 0, 0];

  // ---- starting
  const parts = unzip(zip), made = +new TextDecoder().decode(parts.get("made")()) * 1000;
  for (const [name, get] of parts) {
    if (name.endsWith("/")) continue;
    const path = `${KERNEL}/${name}`;
    FS.mkdirTree(path.slice(0, path.lastIndexOf("/")));
    FS.writeFile(path, get());
  }
  FS.mkdirTree(HOME);
  bring(disk);
  FS.chdir(HOME);
  machine.ENV.HOME = "/Documents";
  const image = `${HOME}/st.image`, there = exists(image), old = there && +FS.stat(image).mtime < made;
  let notice = "", from = "";
  if (there && (!old || oldImage)) {
    notice = call("web_start", KERNEL, image, `${KERNEL}/web.st`);
    from = image;
    if (notice) return { failed: notice }; // it may have left half of itself behind: begin again without it
  } else notice = call("web_start", KERNEL, "", `${KERNEL}/web.st`);
  quiet = false;
  const wrong = call("web_changes");
  before = [call("web_changes_count"), call("web_changes_failures"), call("web_globals")];
  tell();

  // ---- jobs
  let current = null, looping = false, wake = null;
  const queue = [];
  async function loop() {
    if (looping) return;
    looping = true;
    for (;;) {
      const r = call("web_run", SLICE);
      if (r & (DONE | FAILED) && current) {
        const job = current;
        current = null;
        job(r & DONE ? { handle: call("web_result") } : { error: call("web_error"), walkback: call("web_walkback") });
      }
      if (r & OTHER_FAILED) {
        const error = call("web_error"), walkback = call("web_walkback");
        if (!call("web_debug")) post({ event: "failed", a: error, b: walkback });
      }
      tell();
      if (r & MORE) await soon();
      else if (r & WAITING) await new Promise((ok) => {
        const t = setTimeout(ok, 8);
        wake = () => (clearTimeout(t), ok());
      });
      else if (!current) {
        await soon(); // (what follows the job may start another)
        if (!current) break;
      } else await new Promise((ok) => (wake = ok)); // it waits for an answer
      wake = null;
    }
    looping = false;
    post({ idle: true });
  }
  const running = (start) => new Promise((ok) => {
    if (!start()) return ok({ error: call("web_error"), walkback: "" });
    current = ok;
    wake?.();
    loop();
  });
  let turn = Promise.resolve(), stopped = 0;
  // One after another: FN gets to run Smalltalk with nothing else of the page's in between.
  const inTurn = (fn) => {
    const mine = stopped, p = turn.then(() => (mine === stopped ? fn() : { error: "Interrupted", stopped: true }));
    turn = p.catch(() => {});
    return p;
  };
  const failed = (r) => {
    if (!r.stopped) r.shown = !!call("web_debug");
    tell();
    return r;
  };
  const printed = async (h) => {
    const r = await running(() => {
      return call("web_send", h, "", "printString");
    });
    if (r.error) return r.stopped ? r : { text: "<error in printString>" };
    const s = call("web_is_text", r.handle) ? text(r.handle) : "<not a string>";
    call("web_release", r.handle);
    return { text: s };
  };
  const REQUESTS = {
    /** evaluate SRC with RECEIVER as self, or have the class TOOL do it; want: do, print, inspect */
    eval: ({ src, receiver = 0, tool, want = "do" }) => inTurn(async () => {
      const r = await running(() => {
        if (!tool) return call("web_eval", receiver, src);
        call("web_arg_text", src);
        return call("web_send", 0, tool, "evaluate:");
      });
      if (r.error) return failed(r);
      if (want === "inspect") return { handle: r.handle };
      const out = want !== "print" ? {} : tool && call("web_is_text", r.handle) ? { text: text(r.handle) } : await printed(r.handle);
      call("web_release", r.handle);
      tell();
      return out;
    }),
    print: ({ handle }) => inTurn(() => printed(handle)),
    /** a message to a class, or to Smalltalk: the answer as text (null when it is not a String), or as a list */
    send: ({ to, selector, args = [], list = false }) => inTurn(async () => {
      const r = await running(() => {
        for (const a of args) typeof a === "number" ? call("web_arg_int", a) : call("web_arg_text", a);
        return call("web_send", 0, to, selector);
      });
      if (r.error) return failed(r);
      const out = list ? { list: call("web_strings", r.handle) } : { text: call("web_is_text", r.handle) ? text(r.handle) : null };
      call("web_release", r.handle);
      tell();
      return out;
    }),
    fileIn: ({ path }) => inTurn(() => {
      const error = call("web_file_in", path);
      tell();
      return error ? { error } : {};
    }),
    call: ({ name, args = [] }) => {
      if (!SEEN_BY_PAGE.has(name)) throw new Error(`no ${name}`);
      const value = call(name, ...args);
      tell();
      return { value };
    },
  };
  return {
    notice, wrong, old: old && !from, from, made, FS, call,
    async ask(what) {
      try {
        return await REQUESTS[what.request](what);
      } catch (e) {
        if (e instanceof WebAssembly.RuntimeError || e.name === "ExitStatus") throw e; // nothing can be trusted after this
        return { error: String(e.message || e), walkback: "" };
      }
    },
    bring: (files) => {
      bring(files);
    },
    answer: (handle, reply) => {
      call("web_answer", handle, reply ?? "", reply === null ? 0 : 1);
      wake?.();
      loop();
    },
    /** stop what is running, and forget what was waiting to */
    stop() {
      if (current) {
        const job = current;
        current = null;
        stopped++;
        call("web_stop");
        job({ error: "Interrupted", walkback: call("web_walkback"), stopped: true });
      } else call("web_stop");
      wake?.();
      tell();
    },
    get busy() {
      return !!current;
    },
  };
}
