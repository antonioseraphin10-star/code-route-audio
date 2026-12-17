/* Service Worker — Code de la Route Révision Audio
   Stratégie : app-shell en cache (offline), réseau d'abord pour la navigation. */
const CACHE = "cdlr-v18";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./data.js",
  "./visuals.js",
  "./priorites.js",
  "./images.js",
  "./ecf_data.js",
  "./tts.js",
  "./reperes.js",
  "./media/Car_battery.jpg",
  "./media/Car_battery.mp4",
  "./media/Car_windscreen_washer.jpg",
  "./media/Car_windscreen_washer.mp4",
  "./media/Checking_the_oil_level_in_a_car_engine.jpg",
  "./media/Checking_the_oil_level_in_a_car_engine.mp4",
  "./media/Hazard_warning_flasher_button.jpg",
  "./media/Hazard_warning_flasher_button.mp4",
  "./media/Rear-view_mirror.jpg",
  "./media/Rear-view_mirror.mp4",
  "./media/Renault_Clio_Phase_2_interior.jpg",
  "./media/Renault_Clio_Phase_2_interior.mp4",
  "./media/Tire_code.jpg",
  "./media/Tire_code.mp4",
  "./media/Treadwear_indicators.jpg",
  "./media/Treadwear_indicators.mp4",
  "./media/Brake_fluid_reservoir.jpg",
  "./media/Breath_alcohol_tube.jpg",
  "./media/Constat_amiable.jpg",
  "./media/Coolant_expansion_tank.jpg",
  "./media/Cruise_control_stalk.jpg",
  "./media/Daytime_running_lights.jpg",
  "./media/Fuel_filler_cap.jpg",
  "./media/Headlight_bulb.jpg",
  "./media/Headlight_switch.jpg",
  "./media/Isofix_anchorpoints.jpg",
  "./media/Oil_filler_cap.jpg",
  "./media/Passenger_airbag_switch.jpg",
  "./media/Rear_fog_light.jpg",
  "./media/Safety_vest.jpg",
  "./media/Side_turn_signal.jpg",
  "./media/Third_brake_light.jpg",
  "./media/Warning_triangle.jpg",
  "./media/Washer_fluid_filling.jpg",
  "./media/Wiper_stalk.jpg",
  "./media/Plate_France.jpg",
  "./media/Wiper_blade.jpg",
  "./media/Climate_controls.jpg",
  "./media/Warning_lights.jpg",
  "./media/Door_open_display.jpg",
  "./media/Reversing_light.jpg",
  "./media/Trunk_open.jpg",
  "./media/Dipped_beam.jpg",
  "./media/Tyre_placard.jpg",
  "./media/Headrest.jpg",
  "./media/Position_lights.jpg",
  "./app.js",
  "./tracks.js",
  "./audio/0000.mp3",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./icon-32.png"
];

function sameOrigin(req) {
  try { return new URL(req.url).origin === self.location.origin; }
  catch (e) { return false; }
}

function canCache(req, res) {
  return sameOrigin(req) && res && res.ok && (res.type === "basic" || res.type === "default");
}

function cacheIfSafe(req, res) {
  // Copie faite tout de suite : plus tard, le corps de la réponse est déjà lu
  // par la page et clone() échoue (« body already used »).
  if (canCache(req, res)) {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
  }
  return res;
}

self.addEventListener("install", e => {
  // cache: "reload" contourne le cache HTTP du navigateur (GitHub Pages : 10 min),
  // sinon une nouvelle version pourrait s'installer avec l'ancien app.js.
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ASSETS.map(url => new Request(url, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => /^cdlr-v\d+$/.test(k) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (!sameOrigin(req)) return;
  if (/\.mp[34]$/.test(new URL(req.url).pathname)) {
    e.respondWith(mediaResponse(req));
    return;
  }
  // Pages : réseau d'abord (pour récupérer les mises à jour), repli cache hors-ligne.
  // L'app n'a qu'une page : on la range toujours sous ./index.html, pour que des
  // adresses avec paramètres (?utm=…) ne remplissent pas le cache.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(res => {
        const isPage = /text\/html/.test(res.headers.get("content-type") || "");
        return isPage ? cacheIfSafe(new Request("./index.html"), res) : res;
      })
        .catch(() => caches.match("./index.html")
          .then(r => r || caches.match(req, { ignoreSearch: true }))
          .then(r => r || Response.error()))
    );
    return;
  }
  // Autres ressources : cache d'abord, complète au réseau
  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      return cacheIfSafe(req, res);
    }).catch(() => Response.error()))
  );
});

// Safari demande souvent les médias par tranches, même hors connexion.
// Conserver uniquement les fichiers complets pour les prochaines lectures.
async function mediaResponse(req) {
  const url = new URL(req.url);
  let file = await caches.match(req.url);
  if (!file) {
    const response = await fetch(req.url);
    if (!response.ok || response.status !== 200) return response;
    const copy = response.clone();
    try {
      const cache = await caches.open("cdlr-audio-1");
      await cache.put(req.url,copy);
    } catch { /* La lecture reste possible si le stockage est plein. */ }
    file = response;
  }
  const match = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get("Range") || "");
  if (!match) return file;
  const blob = await file.blob();
  const start = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), blob.size - 1) : blob.size - 1;
  if (start > end) return new Response(null, {status:416, headers:{"Content-Range":"bytes */"+blob.size}});
  return new Response(blob.slice(start,end+1), {
    status:206,
    headers:{
      "Content-Type":url.pathname.endsWith(".mp3")?"audio/mpeg":"video/mp4",
      "Content-Length":String(end-start+1),
      "Content-Range":`bytes ${start}-${end}/${blob.size}`,
      "Accept-Ranges":"bytes"
    }
  });
}
