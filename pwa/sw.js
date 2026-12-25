// Keeps a copy of every file, so that RetroUI opens at once and without a network.
// VERSION and FILES are written by tools/make_sw.py: run it after changing
// anything, or pages that were visited before will not see the change.
// (serve.py does the same by itself, each time it is asked for this file.)
const VERSION = "14abfe1c5270";
const FILES = [
  "./",
  "buddy/clip.png",
  "buddy/germ.png",
  "buddy/girl.png",
  "buddy/gorilla.png",
  "buddy/kitten.png",
  "buddy/toast.png",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "js/accessories.js",
  "js/app.js",
  "js/appearance.js",
  "js/apps/abacus.js",
  "js/apps/browser.js",
  "js/apps/buddy-data.js",
  "js/apps/buddy.js",
  "js/apps/builder-model.js",
  "js/apps/builder-run.js",
  "js/apps/builder.js",
  "js/apps/calculator.js",
  "js/apps/clock-faces.js",
  "js/apps/clock.js",
  "js/apps/common.js",
  "js/apps/deck-engine.js",
  "js/apps/deck-model.js",
  "js/apps/deck-view.js",
  "js/apps/deck-windows.js",
  "js/apps/doll-figure.js",
  "js/apps/doll-kit.js",
  "js/apps/doll-rules.js",
  "js/apps/doll-scene.js",
  "js/apps/doll-wardrobe.js",
  "js/apps/drafting-objects.js",
  "js/apps/drafting.js",
  "js/apps/easel-art.js",
  "js/apps/easel.js",
  "js/apps/epub.js",
  "js/apps/files.js",
  "js/apps/fittingroom.js",
  "js/apps/from-python.js",
  "js/apps/genbank.js",
  "js/apps/genome-map.js",
  "js/apps/genome.js",
  "js/apps/grognard.js",
  "js/apps/grognard/engine.js",
  "js/apps/grognard/games/agincourt.js",
  "js/apps/grognard/games/belem.js",
  "js/apps/grognard/games/belleau.js",
  "js/apps/grognard/games/carrhae.js",
  "js/apps/grognard/games/chapultepec.js",
  "js/apps/grognard/games/cork.js",
  "js/apps/grognard/games/cowpens.js",
  "js/apps/grognard/games/crossroads.js",
  "js/apps/grognard/games/cuba.js",
  "js/apps/grognard/games/dracula.js",
  "js/apps/grognard/games/drvar.js",
  "js/apps/grognard/games/emberroad.js",
  "js/apps/grognard/games/farsuns.js",
  "js/apps/grognard/games/fulda.js",
  "js/apps/grognard/games/hastings.js",
  "js/apps/grognard/games/heights.js",
  "js/apps/grognard/games/hollow.js",
  "js/apps/grognard/games/itter.js",
  "js/apps/grognard/games/juniper.js",
  "js/apps/grognard/games/maida.js",
  "js/apps/grognard/games/mandible.js",
  "js/apps/grognard/games/nagashino.js",
  "js/apps/grognard/games/nightspire.js",
  "js/apps/grognard/games/northag.js",
  "js/apps/grognard/games/pegasus.js",
  "js/apps/grognard/games/pickett.js",
  "js/apps/grognard/games/rorkes.js",
  "js/apps/grognard/games/roundtop.js",
  "js/apps/grognard/games/saltmarsh.js",
  "js/apps/grognard/games/sanjuan.js",
  "js/apps/grognard/games/sealion.js",
  "js/apps/grognard/games/severn.js",
  "js/apps/grognard/games/tanga.js",
  "js/apps/grognard/games/terminator.js",
  "js/apps/grognard/games/tours.js",
  "js/apps/grognard/games/trafalgar.js",
  "js/apps/grognard/index.js",
  "js/apps/grognard/py.js",
  "js/apps/grognard/sounds.js",
  "js/apps/gutenberg.js",
  "js/apps/iconedit.js",
  "js/apps/index.js",
  "js/apps/jigsaw.js",
  "js/apps/magicdeck.js",
  "js/apps/mines.js",
  "js/apps/music.js",
  "js/apps/paint-icons.js",
  "js/apps/paint.js",
  "js/apps/penultimate.js",
  "js/apps/penultimate/game.js",
  "js/apps/penultimate/shell.js",
  "js/apps/penultimate/sounds.js",
  "js/apps/penultimate/tiles.js",
  "js/apps/present.js",
  "js/apps/program.js",
  "js/apps/reader.js",
  "js/apps/settings.js",
  "js/apps/sheet-core.js",
  "js/apps/sheet.js",
  "js/apps/sliderule.js",
  "js/apps/solitaire.js",
  "js/apps/sysinfo.js",
  "js/apps/taskmgr.js",
  "js/apps/teletext.js",
  "js/apps/terminal-editor.js",
  "js/apps/terminal-worker.js",
  "js/apps/terminal.js",
  "js/apps/tilerpg.js",
  "js/apps/tilerpg/dialogs.js",
  "js/apps/tilerpg/engine.js",
  "js/apps/tilerpg/games/ashenclover.js",
  "js/apps/tilerpg/games/brokenmoon.js",
  "js/apps/tilerpg/games/clovervale.js",
  "js/apps/tilerpg/games/daffodil.js",
  "js/apps/tilerpg/games/deaddrop.js",
  "js/apps/tilerpg/games/ghostgambit.js",
  "js/apps/tilerpg/games/goodhomes.js",
  "js/apps/tilerpg/games/handmedowns.js",
  "js/apps/tilerpg/games/homeroom.js",
  "js/apps/tilerpg/games/kalokairi.js",
  "js/apps/tilerpg/games/larkspur.js",
  "js/apps/tilerpg/games/lazarus.js",
  "js/apps/tilerpg/games/miskatonic.js",
  "js/apps/tilerpg/games/ninelives.js",
  "js/apps/tilerpg/games/sametuesday.js",
  "js/apps/tilerpg/games/sixpetals.js",
  "js/apps/tilerpg/games/wishful.js",
  "js/apps/tilerpg/index.js",
  "js/apps/tilerpg/shell.js",
  "js/apps/tilerpg/sounds.js",
  "js/apps/tilerpg/table.js",
  "js/apps/tour.js",
  "js/apps/viewer.js",
  "js/apps/writer-doc.js",
  "js/apps/writer.js",
  "js/bits.js",
  "js/cairo.js",
  "js/codeedit.js",
  "js/config.js",
  "js/dialogs.js",
  "js/draw.js",
  "js/fs.js",
  "js/icons.js",
  "js/main.js",
  "js/menus.js",
  "js/pdf.js",
  "js/pyish.js",
  "js/script.js",
  "js/shell-art.js",
  "js/shell.js",
  "js/sound.js",
  "js/theme-base.js",
  "js/theme.js",
  "js/themes/amiga.js",
  "js/themes/beos.js",
  "js/themes/bevel.js",
  "js/themes/cde.js",
  "js/themes/gem.js",
  "js/themes/geos.js",
  "js/themes/index.js",
  "js/themes/luna.js",
  "js/themes/motif.js",
  "js/themes/nextstep.js",
  "js/themes/openlook.js",
  "js/themes/palmos.js",
  "js/themes/platinum.js",
  "js/themes/riscos.js",
  "js/themes/star.js",
  "js/themes/sunview.js",
  "js/themes/system6.js",
  "js/themes/tiger.js",
  "js/themes/turbovision.js",
  "js/themes/warp4.js",
  "js/themes/win31.js",
  "js/themes/win95.js",
  "js/tkcanvas.js",
  "js/ui.js",
  "js/windows.js",
  "js/zip.js",
  "manifest.webmanifest",
  "style.css",
  "vendor/acorn/acorn.js",
  "vendor/pdfjs/pdf.min.mjs",
  "vendor/pdfjs/pdf.worker.min.mjs",
  "vendor/three/Reflector.js",
  "vendor/three/three.core.min.js",
  "vendor/three/three.module.min.js",
];

const CACHE = "retroui-" + VERSION, HOME = new URL("./", self.location).href;

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("retroui-") && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const { request } = e, url = request.url.split(/[?#]/)[0];
  if (request.method !== "GET" || !url.startsWith(HOME)) return;
  if (request.mode === "navigate" && (url === HOME || url === HOME + "index.html")) e.respondWith(page(e));
  else e.respondWith(caches.match(url, { cacheName: CACHE }).then((hit) => hit || fetch(request)));
});

// The page comes from the cache, always: a slow network must not hold it up.
// Then, in the background, look whether there is a newer one.
async function page(e) {
  const hit = await caches.match(HOME, { cacheName: CACHE });
  if (!hit) return fetch(e.request);
  const was = hit.clone().text(); // before the answer is handed over
  e.waitUntil((async () => {
    try {
      const now = await fetch(HOME, { cache: "no-cache" });
      if (!now.ok || now.redirected) return;
      const copy = now.clone();
      if ((await now.text()) === (await was)) return;
      await (await caches.open(CACHE)).put(HOME, copy);
      const client = await self.clients.get(e.resultingClientId);
      client?.postMessage({ type: "new-version" });
    } catch {
      // no network: nothing to do
    }
  })());
  return hit;
}
