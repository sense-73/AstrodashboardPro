// sw.js — Service Worker AstroDashboard PRO
// Strategia: Network First per index.html, Cache First per statici, Network Only per API
// ============================================================

// CACHE_NAME usa un timestamp fisso aggiornato ad ogni deploy
// Non serve più incrementare manualmente — basta cambiare questa data
const CACHE_TIMESTAMP = '20261201-001';
const CACHE_NAME = 'astrodash-' + CACHE_TIMESTAMP;
const APP_VERSION = CACHE_TIMESTAMP;

const FILES_TO_CACHE = [
    './',
    './index.html',
    './css/style.css',
    './database.js',
    './js/i18n.js',
    './js/globals.js',
    './js/core.js',
    './js/equipment.js',
    './js/weather.js',
    './js/planetarium.js',
    './js/fov.js',
    './js/smart.js',
    './js/pro.js',
    './js/export.js',
    './js/multinight.js',
    './js/night_popup.js',
    './js/horizon.js',
    './js/report.js',
    './js/userimg.js',
    './js/lite.js',
    './js/smarttel.js',
    './js/catalogs.json',
    './manifest.json',
    './rive.js',
    './star_adp.riv',
    './css/fonts/Audiowide-Regular.ttf'
];

const NETWORK_ONLY_DOMAINS = [
    'open-meteo.com',
    'nominatim.openstreetmap.org',
    'cds.unistra.fr',
    'wikipedia.org',
    'aladin.cds.unistra.fr',
    'alasky.unistra.fr',       // log di avvio di Aladin (A15)
    'esac.esa.int',            // immagini ESA di riserva per Aladin (A15)
    'stpubdata.s3.us-east-1.amazonaws.com', // immagini MAST di riserva (A15)
    'goatcounter.com',   // contatore visite (mai in cache)
    'zgo.at'             // script GoatCounter (gc.zgo.at)
];

// ── INSTALL ────────────────────────────────────────────────────
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE.map(u => new Request(u, { cache: 'reload' })))) // A16: sempre dal server, mai dalla cache HTTP
    );
    self.skipWaiting();
});

// ── ACTIVATE: pulisce cache vecchie e notifica le tab aperte ───
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames =>
            Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            )
        ).then(() => {
            return self.clients.matchAll({ type: 'window' }).then(clients => {
                clients.forEach(client => client.postMessage({ type: 'SW_UPDATED' }));
            });
        })
    );
    self.clients.claim();
});

// ── FETCH ──────────────────────────────────────────────────────
self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);

    // 0. Ignora schemi non-web (chrome-extension://, data:, ecc.).
    //    La Cache API non li supporta: cache.put lancerebbe un'eccezione,
    //    rendendo il SW instabile e impedendo a Chrome di concedere la
    //    persistenza dello storage (localStorage cancellato alla chiusura).
    if (!url.protocol.startsWith('http')) return;

    // 1. API live + CDN esterni → sempre dalla rete, con fallback silenzioso
    if (NETWORK_ONLY_DOMAINS.some(domain => url.hostname.includes(domain))) {
        event.respondWith(
            fetch(event.request).catch(() => {
                // CDN non raggiungibile — risposta vuota per non bloccare l'app
                return new Response('', { status: 503, statusText: 'Service Unavailable' });
            })
        );
        return;
    }

    // 2. index.html → Network First
    //    L'HTML viene sempre scaricato dalla rete (con i nuovi ?v=).
    //    Solo offline usa la cache come fallback.
    const isHtml = url.pathname === '/'
        || url.pathname.endsWith('/')
        || url.pathname.endsWith('/index.html');

    if (isHtml) {
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    let clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                    return response;
                })
                .catch(() => caches.match(event.request))
        );
        return;
    }

    // 3. File JS, CSS, PNG e RIV → Cache First
    //    La cache è sempre aggiornata durante l'install del nuovo SW.
    //    Cache First = caricamento immediato senza round-trip di rete.
    const isJsOrCss = url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.riv');
    const isPng     = url.pathname.endsWith('.png') || url.pathname.endsWith('.jpg') || url.pathname.endsWith('.webp');

    if (isJsOrCss || isPng) {
        event.respondWith(
            caches.match(event.request).then(cached => {
                if (cached) return cached;
                // Non in cache (primo avvio o risorsa non elencata) → rete
                return fetch(event.request).then(response => {
                    if (!response || response.status !== 200) return response;
                    let clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                    return response;
                });
            })
        );
        return;
    }

    // 4. Tutto il resto (immagini, font, manifest) → Cache First
    event.respondWith(
        caches.match(event.request).then(cached => {
            if (cached) return cached;
            return fetch(event.request).then(response => {
                if (!response || response.status !== 200) return response;
                let clone = response.clone();
                caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                return response;
            }).catch(() => {
                console.warn('[SW] Risorsa non disponibile offline:', event.request.url);
            });
        })
    );
});
