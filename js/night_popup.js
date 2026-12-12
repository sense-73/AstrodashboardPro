// night_popup.js — Popup analisi condizioni notturne
// Dipendenze: globals.js, weather.js (_calcolaSeeing, datiMeteo, latCorrente, lonCorrente,
//             sessionDateLabel, getSessionDate, adLoad),
//             i18n.js (t, lang), SunCalc (CDN), dsoDatabase (database.js)
// ============================================================

// ── Legge il FOV del setup ottico da localStorage ─────────────────────────────
// Restituisce { fovW, fovH, fovMin, fovMax } in arcominuti e scala in "/px
// (null se il pixel non è noto), oppure null se il setup non è ancora stato
// configurato dall'utente.
// Il setup è salvato da equipment.js in 'ad_instrument' (JSON con gli ID dei campi).
function _npGetFov() {
    let inst = {};
    try { inst = JSON.parse(localStorage.getItem('ad_instrument') || '{}') || {}; } catch (e) { inst = {}; }
    const fl  = parseFloat(inst['focal-length'])  || 0;
    const sw  = parseFloat(inst['sensor-width'])  || 0;
    const sh  = parseFloat(inst['sensor-height']) || 0;
    const px  = parseFloat(inst['pixel-size'])    || 0;   // µm (0 = non disponibile)
    const fat = parseFloat(localStorage.getItem('ad_accessorio_fattore') || '1.0');
    if (!fl || !sw || !sh) return null;
    const flEff = fl * fat;
    const fovW  = 2 * Math.atan(sw / (2 * flEff)) * (180 / Math.PI) * 60; // arcmin
    const fovH  = 2 * Math.atan(sh / (2 * flEff)) * (180 / Math.PI) * 60; // arcmin
    const scala = px ? (px / flEff) * 206.265 : null;                       // "/px, BIN 1×1
    return { fovW, fovH, fovMin: Math.min(fovW, fovH), fovMax: Math.max(fovW, fovH), scala };
}

// ── Il DSO è fotografabile con il setup? ──────────────────────────────────────
// Escluso se più grande del lato lungo del FOV (servirebbe un mosaico) oppure
// se copre meno di NP_MIN_PIXEL pixel sul sensore. Se il pixel non è noto,
// il limite minimo diventa il 10% del lato corto del FOV.
const NP_MIN_PIXEL      = 150;   // pixel (BIN 1×1)
const NP_MIN_FRAZ_LATO  = 0.10;  // fallback senza pixel-size

function _npEntraNelCampo(sz, fov) {
    if (sz > fov.fovMax) return false;
    if (fov.scala) return (sz * 60) / fov.scala >= NP_MIN_PIXEL;
    return sz >= fov.fovMin * NP_MIN_FRAZ_LATO;
}

// ── Finestra di buio della notte della sessione ──────────────────────────────
// Notte astronomica (Sole sotto −18°); se non esiste (es. estate sopra ~48,5°
// di latitudine) notte nautica (sotto −12°); altrimenti null. Usata dal popup
// (che poi ripiega sul crepuscolo civile) e dalle ore utili delle card (0 ore).
// SunCalc 1.9.0 restituisce null quando l'evento non avviene; il controllo
// accetta solo Date valide, quindi regge anche un eventuale Invalid Date.
function _npDataValida(d) { return !!d && typeof d.getTime === 'function' && !isNaN(d.getTime()); }

function _npFinestraBuio(oggi, domani) {
    if (_npDataValida(oggi.night) && _npDataValida(domani.nightEnd) && oggi.night < domani.nightEnd)
        return { inizio: oggi.night, fine: domani.nightEnd, tipo: 'astro' };
    if (_npDataValida(oggi.nauticalDusk) && _npDataValida(domani.nauticalDawn) && oggi.nauticalDusk < domani.nauticalDawn)
        return { inizio: oggi.nauticalDusk, fine: domani.nauticalDawn, tipo: 'nautico' };
    return null;
}

// ── Calcola l'analisi della notte astronomica ──────────────────────────────────
// Restituisce un oggetto con categoria, statistiche medie e finestra notturna,
// oppure null se i dati meteo non sono disponibili.
// ── Previsione della notte v2 (12/12/2026) ───────────────────────────────────
// Cause corrette: nubi basse fino al 69% contavano come ora buona, umidità
// ignorata, ore contate solo "sì/no", seeing usato come veto.
// 1. Trasparenza = nubi + umidità (≤70% 0; 85% −5; 95% −15; 100% −30).
// 2. Ore utili frazionarie: 0 a trasparenza 35 → 1 a trasparenza 80 (35 e non 30:
//    con notti di 11 ore "peggiora a metà" cadeva sul 70% = promettente).
// 3. Categoria con le soglie di prima (70/50/31%) + qualità: "promettente" solo
//    con trasparenza media ≥ 70, "perfetta" solo con ≥ 90.
// 4. Seeing (media pesata sulle ore utili) non più veto: "perfetta" vuole ≥ 4
//    (≥ 3 sopra 2,5″/px); ≤ 2,5 = "turbolenta" e un livello in meno sotto
//    1,5″/px, fra 1,5 e 2,5″/px solo se < 1,5, mai sopra 2,5″/px.
//    Campionamento dal setup (_npGetFov), riserva 1,5″/px.
// 5. Consigli (max 3, per priorità): orari, umidità, seeing, tipo di nubi, seeing buono.
//    Con uno smart telescope (_adpSmartAttivo, equipment.js) varianti per umidità,
//    seeing, cirri e nubi basse: niente fasce, binning o pose di guida.
const NP_CATEGORIE = ['lascia_perdere', 'non_vale_la_pena', 'incerta', 'promettente', 'perfetta'];
const NP_SCALA_RISERVA = 1.5;   // ″/px senza setup (come la stella simulata)

function _npPenUmidita(u) {
    return u <= 70 ? 0
         : u <= 85 ? (u - 70) / 15 * 5
         : u <= 95 ? 5 + (u - 85) / 10 * 10
         :           15 + (Math.min(u, 100) - 95) / 5 * 15;
}
function _npFrazioneUtile(transp) { return Math.max(0, Math.min(1, (transp - 35) / 45)); }

function _npAnalisiNotte() {
    if (!datiMeteo || !datiMeteo.time) return null;

    const sessionDate  = getSessionDate();
    const sunTimesToday = SunCalc.getTimes(sessionDate, latCorrente, lonCorrente);
    const nextDay       = new Date(sessionDate.getTime() + 86400000);
    const sunTimesNext  = SunCalc.getTimes(nextDay, latCorrente, lonCorrente);

    // Notte astronomica, poi nautica (_npFinestraBuio, come le ore utili delle
    // card); se mancano entrambe, il crepuscolo civile.
    const buio = _npFinestraBuio(sunTimesToday, sunTimesNext);
    const nightStart = buio ? buio.inizio : sunTimesToday.dusk;
    const nightEnd   = buio ? buio.fine   : sunTimesNext.dawn;

    if (!_npDataValida(nightStart) || !_npDataValida(nightEnd) || nightStart >= nightEnd) return null;

    const fov   = _npGetFov();
    const scala = (fov && fov.scala) ? fov.scala : NP_SCALA_RISERVA;
    const conSetup = !!(fov && fov.scala);

    const ore = [];
    let sumTransp = 0, sumMoon = 0, sumSeeAll = 0, sumUtili = 0, sumSeeUtili = 0;

    for (let i = 0; i < datiMeteo.time.length; i++) {
        const ora = parseMeteoTime(datiMeteo.time[i]);
        if (ora < nightStart || ora > nightEnd) continue;

        const b       = datiMeteo.cloud_cover_low[i]             || 0;
        const m       = datiMeteo.cloud_cover_mid[i]             || 0;
        const a       = datiMeteo.cloud_cover_high[i]            || 0;
        const jet     = datiMeteo.wind_speed_250hPa[i]           || 0;
        const um      = datiMeteo.relative_humidity_2m
                        ? (datiMeteo.relative_humidity_2m[i] || 0) : 0;
        const raffica = datiMeteo.wind_gusts_10m
                        ? (datiMeteo.wind_gusts_10m[i] || 0) : 0;
        const li      = datiMeteo.lifted_index
                        ? (datiMeteo.lifted_index[i]   || 0) : 0;
        const cape    = datiMeteo.cape
                        ? (datiMeteo.cape[i]           || 0) : 0;

        // Trasparenza: ogni strato contribuisce indipendentemente, poi si sommano
        // Nuvole basse: le più bloccanti
        const penBasse = b <= 20 ? 0
                       : b <= 50 ? (b - 20) / 30 * 35
                       : 35 + (b - 50) / 50 * 25;
        // Nuvole medie: significative
        const penMedie = m <= 30 ? m / 30 * 15
                       : m <= 60 ? 15 + (m - 30) / 30 * 25
                       : 40 + (m - 60) / 40 * 15;
        // Nuvole alte (cirri): filtrano ma non bloccano completamente
        const penAlte  = a <= 20 ? 0
                       : a <= 50 ? (a - 20) / 30 * 30
                       : 30 + (a - 50) / 50 * 38;
        // Umidità: aerosol igroscopici, foschia e condensa (v2)
        const penUm = _npPenUmidita(um);
        const transp = Math.max(0, 100 - Math.min(100, penBasse + penMedie + penAlte + penUm));
        const f = _npFrazioneUtile(transp);

        // Seeing con formula scientifica (condivisa con weather.js)
        const seeingVal = _calcolaSeeing(jet, raffica, li, cape);

        // Inquinamento lunare (solo statistica, non entra nel verdetto)
        const mPos     = SunCalc.getMoonPosition(ora, latCorrente, lonCorrente);
        const moonFrac = SunCalc.getMoonIllumination(ora).fraction;
        const inqL     = mPos.altitude > 0
            ? Math.max(0, Math.round(moonFrac * Math.sin(mPos.altitude) * 100))
            : 0;

        sumTransp += transp; sumMoon += inqL; sumSeeAll += seeingVal;
        sumUtili += f; sumSeeUtili += seeingVal * f;
        ore.push({ ora, f, um, penBasse, penMedie, penAlte });
    }

    const oreTotali = ore.length;
    if (oreTotali === 0) return null;

    const pct       = Math.round((sumUtili / oreTotali) * 100);
    const avgSee    = sumUtili > 0.01 ? sumSeeUtili / sumUtili : sumSeeAll / oreTotali;
    const avgTransp = Math.round(sumTransp / oreTotali);
    const avgMoon   = Math.round(sumMoon / oreTotali);

    // Categoria dalle ore utili, poi i controlli di qualità
    let c = pct >= 70 ? 3 : pct >= 50 ? 2 : pct >= 31 ? 1 : 0;
    if (c === 3 && avgTransp < 70) c = 2;
    const grandeCampo = scala > 2.5, fine = scala < 1.5;
    if (c === 3 && pct >= 85 && avgTransp >= 90 && avgSee >= (grandeCampo ? 3 : 4)) c = 4;
    const turbolenta = avgSee <= 2.5;
    if (turbolenta && (fine || (!grandeCampo && avgSee < 1.5))) c = Math.max(0, c - 1);
    const categoria = NP_CATEGORIE[c];

    return {
        categoria, pct,
        avgSeeing:  Math.round(avgSee * 10) / 10,
        avgTransp,  avgMoon,
        nightStart, nightEnd,
        turbolenta,
        consigli: _npConsigli(ore, { avgSee, scala, conSetup, categoria, smart: _npSmartTelescope() })
    };
}

// true se nel Setup è scelto uno smart telescope (funzione di equipment.js)
function _npSmartTelescope() {
    try { return (typeof _adpSmartAttivo === 'function') && !!_adpSmartAttivo(); } catch (e) { return false; }
}

// Testo tradotto con riserva italiana (chiave mancante → testo italiano)
function _npT(k, it) { const v = (typeof t === 'function') ? t(k) : k; return (v && v !== k) ? v : it; }

function _npOraBreve(d) {
    const loc = { it: 'it-IT', en: 'en-GB', es: 'es-ES', zh: 'zh-CN' }[lang] || 'it-IT';
    return d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
}

// Consigli della notte: al massimo 3, in ordine di priorità
function _npConsigli(ore, ctx) {
    const out = [];
    const n = ore.length;

    // 1. Orari: notte buona in una metà e cattiva nell'altra
    if (n >= 4) {
        const meta = Math.floor(n / 2);
        const media = (arr) => arr.reduce((s, o) => s + o.f, 0) / arr.length;
        const m1 = media(ore.slice(0, meta)), m2 = media(ore.slice(meta));
        if (m1 >= 0.45 && m1 - m2 >= 0.3) {
            let k = 0; while (k < n && ore[k].f >= 0.4) k++;              // prima ora che peggiora
            if (k > 0 && k < n)
                out.push(_npT('np_cons_inizio', 'Il cielo è migliore a inizio notte, fino alle {ora}: conviene partire presto.').replace('{ora}', _npOraBreve(ore[k].ora)));
        } else if (m2 >= 0.45 && m2 - m1 >= 0.3) {
            let k = n - 1; while (k >= 0 && ore[k].f >= 0.4) k--;          // il tratto buono finale inizia dopo k
            if (k >= 0 && k < n - 1)
                out.push(_npT('np_cons_fine', 'Il cielo migliora nella seconda parte della notte, dalle {ora}.').replace('{ora}', _npOraBreve(ore[k + 1].ora)));
        }
    }

    // 2. Umidità: almeno 2 ore sopra soglia
    const oreUm = (s) => ore.filter(o => o.um > s).length;
    if (oreUm(95) >= 2)
        out.push(_npT('np_cons_nebbia', 'Possibili foschia o nebbia: trasparenza ridotta e condensa molto probabile.'));
    else if (oreUm(85) >= 2)
        out.push(ctx.smart
            ? _npT('np_cons_umido_st', 'Umidità alta: attiva l\'anticondensa del tuo smart telescope, se ne ha uno integrato; altrimenti usa un paraluce o una fascia riscaldante.')
            : _npT('np_cons_umido', 'Umidità alta: accendi le fasce anticondensa fin dall\'inizio.'));

    // 3. Seeing scarso, in base al campionamento
    if (ctx.avgSee <= 2.5 && ctx.smart) {
        out.push(_npT('np_cons_see_st', 'Seeing scarso: stelle un po\' più morbide del solito. Preferisci nebulose e soggetti estesi alle galassie piccole.'));
    } else if (ctx.avgSee <= 2.5) {
        let s = ctx.scala < 1.5 ? _npT('np_cons_see_fine', 'Cielo libero ma turbolento: con il tuo campionamento le stelle saranno gonfie. Valuta binning 2×2 o soggetti estesi.')
              : ctx.scala <= 2.5 ? _npT('np_cons_see_medio', 'Seeing scarso: stelle un po\' più grandi del solito. Allunga le pose di guida (2–4 s).')
              :                    _npT('np_cons_see_largo', 'Seeing scarso, ma a grande campo incide poco.');
        if (!ctx.conSetup) s += ' ' + _npT('np_cons_setup', '(configura il setup per un consiglio preciso)');
        out.push(s);
    }

    // 4. Tipo di nubi: quale strato pesa di più (se le nubi pesano davvero)
    const tot = ore.reduce((acc, o) => { acc.b += o.penBasse; acc.m += o.penMedie; acc.a += o.penAlte; return acc; }, { b: 0, m: 0, a: 0 });
    const penMedia = (tot.b + tot.m + tot.a) / n;
    if (penMedia >= 10) {
        if (tot.a > (tot.b + tot.m))
            out.push(ctx.smart
                ? _npT('np_cons_cirri_st', 'Velature di cirri: trasparenza variabile e gradienti più forti; se il tuo smart telescope ha un filtro dual-band, conviene usarlo.')
                : _npT('np_cons_cirri', 'Velature di cirri: trasparenza variabile e gradienti più forti; la banda stretta ne risente meno.'));
        else if (tot.b >= tot.m && tot.b >= tot.a)
            out.push(ctx.smart
                ? _npT('np_cons_basse_st', 'Nubi basse a tratti: lo smart telescope può perdere le stelle e interrompere l\'impilamento. Metti in conto pause.')
                : _npT('np_cons_basse', 'Nubi basse a tratti: metti in conto interruzioni e qualche posa da scartare.'));
    }

    // 5. Seeing buono con campionamento fine, nelle notti buone
    if (ctx.avgSee >= 4 && ctx.conSetup && ctx.scala < 1.5 && (ctx.categoria === 'perfetta' || ctx.categoria === 'promettente'))
        out.push(_npT('np_cons_see_buono', 'Seeing buono: notte adatta a galassie piccole e dettagli fini.'));

    return out.slice(0, 3);
}

// ── Seleziona i DSO migliori per la notte ─────────────────────────────────────
// Un istante è "utile" se il DSO è sopra NP_ALT_MIN e sopra il profilo
// d'orizzonte personalizzato (stessa regola della finestra utile in fov.js).
// Punteggio = ore utili pesate per altezza: ogni campione vale sin(alt), quindi
// conta di più quando l'oggetto è alto (meno atmosfera). Campionamento 10 min.
// Se il setup è configurato, esclude i DSO che non sono fotografabili con il FOV.
const NP_ALT_MIN    = 30;      // gradi
const NP_STEP_MIN   = 10;      // minuti tra un campione e l'altro
const NP_HZ_MARGINE = 3;       // gradi: entro questo margine sopra il profilo l'oggetto è "al limite"

function _npHorizonAt(az) {
    // hzAtAzGlobal (fov.js) restituisce 0 se non c'è un profilo o in Modalità Base
    return (typeof hzAtAzGlobal === 'function') ? hzAtAzGlobal(az) : 0;
}

// ── Profilo d'orizzonte attivo? ───────────────────────────────────────────────
// Ignorato in Modalità Base (horizon.js sospende hzProfile). Usato dal popup
// (riga dei consigli) e dalle card del planetario (colore del punto cardinale,
// ordine delle card).
function npProfiloAttivo() {
    const base = (typeof modaLite !== 'undefined' && modaLite);
    return !base && !!(window.hzProfile && window.hzProfile.length);
}

// ── Stato rispetto all'orizzonte in un istante (punto cardinale delle card) ──
// 'none' = nessun profilo attivo (grigio) · 'ok' = libero, oltre NP_HZ_MARGINE
// sopra il profilo (verde) · 'edge' = sopra il profilo ma entro il margine
// (arancio) · 'hid' = nascosto dal profilo (rosso).
function npStatoOrizzonte(alt, az) {
    if (!npProfiloAttivo()) return 'none';
    const hz = _npHorizonAt(az);
    if (alt <= hz)                 return 'hid';
    if (alt <= hz + NP_HZ_MARGINE) return 'edge';
    return 'ok';
}

// ── Campionamento di un DSO in una finestra di tempo ─────────────────────────
// Funzione comune al popup e alle card, così i due non si contraddicono mai.
// Un istante è "utile" se il DSO è sopra NP_ALT_MIN e sopra il profilo
// d'orizzonte personalizzato (stessa regola della finestra utile in fov.js).
// Ogni campione rappresenta l'intervallo [cur, cur+10 min); l'ultimo conta solo
// per la parte che cade prima della fine della finestra.
// Restituisce minuti utili, punteggio (ore utili pesate per sin(alt)), altezza
// massima e ora migliore nella parte utile; con conSegmenti = true anche i
// segmenti per la barra della notte:
//   'ok'  = utile (verde) · 'low' = sopra l'orizzonte ma sotto NP_ALT_MIN
//   (arancio) · 'hid' = sotto l'orizzonte personalizzato o sotto 0° (rosso).
// Ogni segmento: { stato, min } con i minuti consecutivi dello stesso stato.
function _npCampionaDso(dso, inizio, fine, conSegmenti) {
    const stepMs = NP_STEP_MIN * 60000;
    let minutiUtili = 0, score = 0, maxAlt = -90, bestTime = null;
    const segmenti = conSegmenti ? [] : null;

    let cur = new Date(inizio.getTime());
    while (cur < fine) {
        const durMin = Math.min(stepMs, fine - cur) / 60000;
        const pos = calcolaAltAz(dso.ra, dso.dec, latCorrente, lonCorrente, cur);
        const sopraOrizzonte = pos.alt > _npHorizonAt(pos.az);
        const utile = pos.alt >= NP_ALT_MIN && sopraOrizzonte;
        if (utile) {
            minutiUtili += durMin;
            score       += (durMin / 60) * Math.sin(pos.alt * Math.PI / 180);
            if (pos.alt > maxAlt) { maxAlt = pos.alt; bestTime = new Date(cur.getTime()); }
        }
        if (segmenti) {
            const stato = utile ? 'ok' : (sopraOrizzonte && pos.alt > 0 ? 'low' : 'hid');
            const ultimo = segmenti[segmenti.length - 1];
            if (ultimo && ultimo.stato === stato) ultimo.min += durMin;
            else segmenti.push({ stato, min: durMin });
        }
        cur = new Date(cur.getTime() + stepMs);
    }
    return { minutiUtili, score, maxAlt, bestTime, segmenti };
}

// ── Seleziona i DSO migliori per la notte (popup) ────────────────────────────
// Finestra = notte astronomica. Punteggio = ore utili pesate per altezza: conta
// di più quando l'oggetto è alto (meno atmosfera). Se il setup è configurato,
// esclude i DSO che non sono fotografabili con il FOV.
function _npSelezionaDso(nightStart, nightEnd) {
    const fov = _npGetFov();

    const candidati = dsoDatabase
    .filter(dso => !fov || _npEntraNelCampo(dso.size || 30, fov)) // size in arcmin
    .map(dso => {
        const c = _npCampionaDso(dso, nightStart, nightEnd, false);
        return { dso, maxAlt: Math.round(c.maxAlt), minutiUtili: Math.round(c.minutiUtili), score: c.score, bestTime: c.bestTime };
    })
    .filter(d => d.minutiUtili > 0)
    .sort((a, b) => (b.score - a.score) || (b.maxAlt - a.maxAlt))
    .slice(0, 4);

    return candidati;
}

// ── Visibilità dei DSO per la notte della sessione (card del planetario) ─────
// Barra = dal tramonto all'alba (si vede anche il crepuscolo, a volte usato);
// ore utili = solo nella notte astronomica, come nel popup (fallback: nautica).
// Calcolata una volta per data, località e profilo d'orizzonte, poi letta dalla
// cache: lo slider non ricalcola nulla. Restituisce
//   { inizio, fine, buioInizio, buioFine, buioTipo ('astro' | 'nautico' | null),
//     perId: { [dso.id]: { minutiUtili, segmenti } } }
// oppure null se il Sole non tramonta o non sorge (latitudini polari).
let _npVisCache = { chiave: null, dati: null };

function _npFirmaProfilo() {
    if (!npProfiloAttivo()) return 'nohz';
    const p = window.hzProfile;
    let s = 0;
    for (let i = 0; i < p.length; i++) s += p[i].az * 0.001 + p[i].alt;
    return p.length + ':' + s.toFixed(3);
}

function npVisibilitaNotte() {
    if (typeof dsoDatabase === 'undefined' || typeof SunCalc === 'undefined') return null;

    const sessionDate = getSessionDate();
    const chiave = sessionDate.toDateString() + '|' + latCorrente + '|' + lonCorrente + '|' + _npFirmaProfilo();
    if (_npVisCache.chiave === chiave) return _npVisCache.dati;

    const oggi    = SunCalc.getTimes(sessionDate, latCorrente, lonCorrente);
    const domani  = SunCalc.getTimes(new Date(sessionDate.getTime() + 86400000), latCorrente, lonCorrente);
    const inizio  = oggi.sunset;
    const fine    = domani.sunrise;

    let dati = null;
    if (_npDataValida(inizio) && _npDataValida(fine) && inizio < fine) {
        // Buio in cui si contano le ore utili (_npFinestraBuio): notte
        // astronomica, poi nautica; se mancano entrambe le ore utili sono 0.
        const buio = _npFinestraBuio(oggi, domani);
        const buioInizio = buio ? buio.inizio : null;
        const buioFine   = buio ? buio.fine   : null;
        const buioTipo   = buio ? buio.tipo   : null;

        // Barra: tutta la finestra tramonto → alba (segmenti colorati).
        // Ore utili: solo nella finestra di buio, con le stesse regole.
        const perId = {};
        dsoDatabase.forEach(dso => {
            const barra = _npCampionaDso(dso, inizio, fine, true);
            const buio  = buioTipo ? _npCampionaDso(dso, buioInizio, buioFine, false) : null;
            perId[dso.id] = { minutiUtili: buio ? Math.round(buio.minutiUtili) : 0, segmenti: barra.segmenti };
        });
        dati = { inizio, fine, buioInizio, buioFine, buioTipo, perId };
    }
    _npVisCache = { chiave, dati };
    return dati;
}

// ── Riga sotto "Target consigliati": su quali dati si basano i consigli ──────
// Setup = stesso controllo del filtro FOV (_npGetFov); orizzonte = profilo
// salvato, ignorato in Modalità Base (come in hzAtAzGlobal).
function _npAggiornaHint(container) {
    let hint = document.getElementById('np-dso-hint');
    if (!hint) {
        hint = document.createElement('div');
        hint.id = 'np-dso-hint';
        hint.style.cssText = 'font-size:11px;color:#6e7a8a;text-align:center;' +
                             'line-height:1.4;margin:-4px 0 10px;';
        container.parentNode.insertBefore(hint, container);
    }
    const base   = (typeof modaLite !== 'undefined' && modaLite);
    const setup  = _npGetFov() !== null;
    const orizz  = npProfiloAttivo();
    let key;
    if (base)                key = setup ? 'np_hint_setup_base' : 'np_hint_none_base';
    else if (setup && orizz) key = 'np_hint_full';
    else if (setup)          key = 'np_hint_setup';
    else if (orizz)          key = 'np_hint_sky';
    else                     key = 'np_hint_none';
    hint.textContent = t(key);
}

// ── Popola il DOM del popup con i dati calcolati ──────────────────────────────
function _npPopolaPopup(analisi, dsoList) {
    const { categoria, pct, avgSeeing, avgTransp, avgMoon } = analisi;

    // Config per categoria — usa t() per la traduzione
    const cfgMap = {
        perfetta:         { emoji: '🌟', label: t('np_perfetta'),         color: '#2ecc71', tagline: t('np_perfetta_tag') },
        promettente:      { emoji: '✨', label: t('np_promettente'),       color: '#c49a3c', tagline: t('np_promettente_tag') },
        incerta:          { emoji: '🌥️', label: t('np_incerta'),          color: '#e67e22', tagline: t('np_incerta_tag') },
        non_vale_la_pena: { emoji: '☁️', label: t('np_non_vale'),         color: '#c0392b', tagline: t('np_non_vale_tag') },
        lascia_perdere:   { emoji: '🌩️', label: t('np_lascia_perdere'),   color: '#7f1f1f', tagline: t('np_lascia_perdere_tag') }
    };
    const cfg = cfgMap[categoria];

    // Badge principale
    document.getElementById('np-emoji').textContent    = cfg.emoji;
    document.getElementById('np-categoria').textContent = cfg.label;
    document.getElementById('np-categoria').style.color = cfg.color;
    document.getElementById('np-tagline').textContent   = cfg.tagline;
    // v2: etichetta "turbolenta" e consigli della notte (creati qui, sotto la frase)
    if (analisi.turbolenta) document.getElementById('np-categoria').textContent = cfg.label + ' · ' + _npT('np_turbolenta', 'turbolenta');
    let consEl = document.getElementById('np-consigli');
    if (!consEl) {
        consEl = document.createElement('ul');
        consEl.id = 'np-consigli';
        consEl.style.cssText = 'list-style:none;margin:10px auto 0;padding:0;max-width:300px;text-align:left;font-size:12px;line-height:1.5;color:#c9d1d9;';
        const tag = document.getElementById('np-tagline');
        tag.parentNode.insertBefore(consEl, tag.nextSibling);
    }
    consEl.innerHTML = '';
    (analisi.consigli || []).forEach(txt => {
        const li = document.createElement('li');
        li.style.cssText = 'padding-left:14px;position:relative;margin-top:4px;';
        li.innerHTML = '<span style="position:absolute;left:0;color:' + cfg.color + '">•</span>';
        li.appendChild(document.createTextNode(txt));
        consEl.appendChild(li);
    });
    consEl.style.display = consEl.children.length ? '' : 'none';
    const badge = document.getElementById('np-badge');
    badge.style.borderColor = cfg.color + '55';
    badge.style.background  = cfg.color + '12';

    // Data e location
    document.getElementById('np-date').textContent = sessionDateLabel(lang);
    const locName = localStorage.getItem('ad_location_name') || '';
    const locEl   = document.getElementById('np-location');
    if (locEl) locEl.textContent = locName ? '📍 ' + locName : '';

    // Warning approssimazione
    const warnEl = document.getElementById('np-warning');
    if (warnEl) warnEl.textContent = t('np_warning');

    // Pillole statistiche
    document.getElementById('np-stat-transp').textContent = avgTransp + '%';
    document.getElementById('np-stat-moon').textContent   = avgMoon   + '%';

    const seeRound = Math.round(avgSeeing);
    const seeEl    = document.getElementById('np-stat-seeing');
    seeEl.textContent  = seeRound + '/5';
    const seeColors = { 1:'#8e44ad', 2:'#e74c3c', 3:'#e67e22', 4:'#f1c40f', 5:'#2ecc71' };
    seeEl.style.color  = seeColors[seeRound] || '#c49a3c';

    // Colore trasparenza in base al valore
    const transpEl = document.getElementById('np-stat-transp');
    transpEl.style.color = avgTransp >= 75 ? '#2ecc71'
                         : avgTransp >= 50 ? '#c49a3c'
                         : '#e74c3c';

    // ── Mappa immagini DSO ────────────────────────────────────────────────────
    // Priorità: images/dso/ poi images/ext/ — se non trovata usa SVG eye-star
    const _DSO_IMGS = {
        // images/dso/
        'ic434':'images/dso/ic434.png','ic1396':'images/dso/ic1396.png',
        'ic1805':'images/dso/ic1805.png',
        'm1':'images/dso/m1.png','m13':'images/dso/m13.png',
        'm16':'images/dso/m16.png','m27':'images/dso/m27.png',
        'm31':'images/dso/m31.png','m33':'images/dso/m33.png',
        'm42':'images/dso/m42.png','m43':'images/dso/m43.png',
        'm45':'images/dso/m45.png','m51':'images/dso/m51.png',
        'm81':'images/dso/m81.png','m82':'images/dso/m82.png',
        'ngc891':'images/dso/ngc891.png','ngc1499':'images/dso/ngc1499.png',
        'ngc2244':'images/dso/ngc2244.png','ngc2359':'images/dso/ngc2359.png',
        'ngc4631':'images/dso/ngc4631.png','ngc5907':'images/dso/ngc5907.png',
        'ngc6888':'images/dso/ngc6888.png','ngc6946':'images/dso/ngc6946.png',
        'ngc7023':'images/dso/ngc7023.png','ngc7331':'images/dso/ngc7331.png',
        'ngc7380':'images/dso/ngc7380.png','sh2-101':'images/dso/sh2-101.png',
        // images/ext/
        'm3':'images/ext/m3.png','m4':'images/ext/m4.png',
        'm6':'images/ext/m6.png','m7':'images/ext/m7.png',
        'm8':'images/ext/m8.png','m11':'images/ext/m11.png',
        'm15':'images/ext/m15.png','m17':'images/ext/m17.png',
        'm20':'images/ext/m20.png','m22':'images/ext/m22.png',
        'm35':'images/ext/m35.png','m44':'images/ext/m44.png',
        'm57':'images/ext/m57.png','m63':'images/ext/m63.png',
        'm64':'images/ext/m64.png','m65':'images/ext/m65.png',
        'm66':'images/ext/m66.png','m74':'images/ext/m74.png',
        'm76':'images/ext/m76.png','m78':'images/ext/m78.png',
        'm83':'images/ext/m83.png','m92':'images/ext/m92.png',
        'm97':'images/ext/m97.png','m101':'images/ext/m101.png',
        'm104':'images/ext/m104.png','m106':'images/ext/m106.png',
        'ngc253':'images/ext/ngc253.png','ngc281':'images/ext/ngc281.png',
        'ngc869':'images/ext/ngc869.png','ngc2070':'images/ext/ngc2070.png',
        'ngc2174':'images/ext/ngc2174.png','ngc2264':'images/ext/ngc2264.png',
        'ngc2392':'images/ext/ngc2392.png','ngc2403':'images/ext/ngc2403.png',
        'ngc3242':'images/ext/ngc3242.png','ngc3372':'images/ext/ngc3372.png',
        'ngc3628':'images/ext/ngc3628.png','ngc4038':'images/ext/ngc4038.png',
        'ngc4565':'images/ext/ngc4565.png','ngc5092':'images/ext/ngc5092.png',
        'ngc5128':'images/ext/ngc5128.png','ngc5139':'images/ext/ngc5139.png',
        'ngc6334':'images/ext/ngc6334.png','ngc6357':'images/ext/ngc6357.png',
        'ngc6543':'images/ext/ngc6543.png','ngc6960':'images/ext/ngc6960.png',
        'ngc6992':'images/ext/ngc6992.png','ngc7000':'images/ext/ngc7000.png',
        'ngc7293':'images/ext/ngc7293.png','ngc7789':'images/ext/ngc7789.png',
        'ic410':'images/ext/ic410.png','ic1848':'images/ext/ic1848.png',
        'ic2177':'images/ext/ic2177.png','ic5070':'images/ext/ic5070.png',
        'ic5146':'images/ext/ic5146.png',
        'sh2-155':'images/ext/sh2_155.png','sh2-240':'images/ext/sh2_240.png',
        'sh2-308':'images/ext/sh2_308.png',
        'lmc':'images/ext/lmc.png','smc':'images/ext/smc.png',
        'stephan':'images/ext/stephan.png','markarian':'images/ext/markarian.png',
        'ou4':'images/ext/ou4.png'
    };

    const _SVG_EYESTAR_HTML = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44"
        viewBox="0 0 24 24" fill="none" stroke="#c49a3c" stroke-width="1.5"
        stroke-linecap="round" stroke-linejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/>
        <path d="M9.608 17.682c-2.558-.71-4.76-2.603-6.608-5.682c2.4-4 5.4-6 9-6c3.6 0 6.6 2 9 6"/>
        <path d="M17.8 20.817l-2.172 1.138a.392.392 0 0 1-.568-.41l.415-2.411l-1.757-1.707
            a.389.389 0 0 1 .217-.665l2.428-.352l1.086-2.193a.392.392 0 0 1 .702 0l1.086 2.193
            l2.428.352a.39.39 0 0 1 .217.665l-1.757 1.707l.414 2.41a.39.39 0 0 1-.567.411
            l-2.172-1.138"/>
    </svg>`;

    // Lista DSO
    const container = document.getElementById('np-dso-list');
    container.innerHTML = '';
    _npAggiornaHint(container);

    if (dsoList.length === 0) {
        container.innerHTML = `<div style="font-size:12px;color:#6e7a8a;padding:4px 0;">${t('np_no_dso')}</div>`;
        return;
    }

    dsoList.forEach(({ dso, maxAlt, minutiUtili, bestTime }) => {
        const nome   = dso[lang] || dso.it || dso.name;
        const imgSrc = _DSO_IMGS[dso.id] || null;

        // Contenitore icona — costruito via DOM per evitare problemi di escape
        const iconWrap = document.createElement('div');
        iconWrap.style.cssText = 'width:56px;height:56px;flex-shrink:0;border-radius:8px;overflow:hidden;border:1px solid #21293a;background:#0a0e14;display:flex;align-items:center;justify-content:center;';

        if (imgSrc) {
            const img = document.createElement('img');
            img.src   = imgSrc;
            img.alt   = dso.name;
            img.style.cssText = 'width:56px;height:56px;object-fit:cover;display:block;';
            img.onerror = () => { iconWrap.innerHTML = _SVG_EYESTAR_HTML; };
            iconWrap.appendChild(img);
        } else {
            iconWrap.innerHTML = _SVG_EYESTAR_HTML;
        }

        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #161b22;cursor:pointer;transition:background .15s;';
        row.onmouseenter = () => { row.style.background = '#161b22'; };
        row.onmouseleave = () => { row.style.background = 'transparent'; };

        const textDiv = document.createElement('div');
        textDiv.style.cssText = 'flex:1;min-width:0;';
        textDiv.innerHTML = `
            <div style="font-size:12px;color:#c9d1d9;font-weight:600;">${dso.name}
                <span style="font-weight:400;color:#6e7a8a;"> — ${nome}</span>
            </div>`;

        // "10h 10m · max 75°" — ore utili (bianco) e altezza massima nella finestra utile (oro)
        const ore = Math.floor(minutiUtili / 60);
        const min = minutiUtili % 60;
        const altSpan = document.createElement('span');
        altSpan.style.cssText = 'font-size:11px;color:#c49a3c;flex-shrink:0;font-family:\'Audiowide\',sans-serif;white-space:nowrap;';
        const oreSpan = document.createElement('span');
        oreSpan.style.color = '#c9d1d9';
        oreSpan.textContent = ore + 'h ' + String(min).padStart(2, '0') + 'm';
        const sepSpan = document.createElement('span');
        sepSpan.style.cssText = 'color:#3d4852;margin:0 4px;';
        sepSpan.textContent = '·';
        altSpan.appendChild(oreSpan);
        altSpan.appendChild(sepSpan);
        altSpan.appendChild(document.createTextNode(t('np_max') + ' ' + maxAlt + '°'));

        row.appendChild(iconWrap);
        row.appendChild(textDiv);
        row.appendChild(altSpan);

        // Click → chiude popup, apre il carosello DSO all'ora migliore e scrolla alla card
        row.onclick = () => _npApriNelPlanetario(dso, bestTime);

        container.appendChild(row);
    });
}

// ── Entry point pubblico ───────────────────────────────────────────────────────
// Chiamata da scaricaDatiPrevisionali() dopo il caricamento dei dati meteo.
// Se l'onboarding non è completo, l'apertura viene messa in coda e ripresa
// alla fine del flusso onboarding (da _chiudiOnboardingConfirm in globals.js).
let _nightPopupPending = false;
function mostraNightPopup() {
    // Onboarding non completo: metti in coda e attendi.
    // Usa le chiavi primarie (lang_chosen + mode_chosen) invece di ad_onboarding_complete
    // per evitare problemi di timing al riavvio (il meteo si carica prima del DOMContentLoaded).
    if (!localStorage.getItem('ad_lang_chosen') || !localStorage.getItem('ad_mode_chosen')) {
        _nightPopupPending = true;
        return;
    }

    // Scelta A: nessuna posizione impostata → non mostrare il popup.
    // Apparirà automaticamente la prossima volta che l'utente torna
    // con la posizione già salvata e i dati meteo caricati.
    const hasPosition = localStorage.getItem('ad_lat') || localStorage.getItem('ad_location-lat');
    if (!hasPosition) return;

    const analisi = _npAnalisiNotte();
    if (!analisi) return;

    const dsoList = _npSelezionaDso(analisi.nightStart, analisi.nightEnd);
    _npPopolaPopup(analisi, dsoList);

    const modal = document.getElementById('night-popup-modal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

/** Ripresa night-popup dopo la fine dell'onboarding. */
function riprendiNightPopupSePendente() {
    if (_nightPopupPending) {
        _nightPopupPending = false;
        // Chiamata diretta — onboarding ora è completo
        mostraNightPopup();
    }
}

// ── Navigazione al planetario ─────────────────────────────────────────────────
// Apre la dashboard, porta lo slider orario all'ora migliore del DSO (massima
// altezza nella finestra utile), ricalcola il carosello, scorre fino alla card
// e la evidenzia per qualche secondo.
function _npApriNelPlanetario(dso, bestTime) {
    chiudiNightPopup();
    if (typeof vaiPlanetario === 'function') vaiPlanetario();
    if (!bestTime || typeof syncSliders !== 'function') return;
    const step = _npStepPerOra(bestTime);
    if (step === null) return;
    syncSliders(step);
    // vaiPlanetario scorre al campo di ricerca dopo 200 ms: si scorre alla card dopo
    setTimeout(() => _npEvidenziaCard(dso.id), 350);
}

// Ora mostrata dallo slider per un dato step.
// DEVE restare allineata al calcolo di dOra in cambiaOraAstro() (planetarium.js).
function _npOraDelloStep(step) {
    if (!isSessionDateToday()) {
        const base = getSessionDate();
        base.setHours(18, 0, 0, 0);
        return new Date(base.getTime() + step * 3600000);
    }
    if (datiMeteo && datiMeteo.time && datiMeteo.time[indicePartenza + step]) {
        return new Date(datiMeteo.time[indicePartenza + step]);
    }
    const base = new Date();
    base.setHours(18, 0, 0, 0);
    return new Date(base.getTime() + step * 3600000);
}

// Step dello slider la cui ora è più vicina a "quando"; null se lo slider non c'è.
function _npStepPerOra(quando) {
    const slider = document.getElementById('astroSlider');
    if (!slider) return null;
    const min = parseInt(slider.min) || 0;
    const max = parseInt(slider.max) || 23;
    let best = min, bestDiff = Infinity;
    for (let s = min; s <= max; s++) {
        const diff = Math.abs(_npOraDelloStep(s) - quando);
        if (diff < bestDiff) { bestDiff = diff; best = s; }
    }
    return best;
}

// Scorre il carosello fino alla card del DSO e la evidenzia per 3 secondi.
function _npEvidenziaCard(dsoId) {
    const list = document.getElementById('dso-list');
    if (!list) return;
    const card = Array.from(list.querySelectorAll('[data-dso-id]')).find(el => el.dataset.dsoId === dsoId);
    if (!card) { list.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    card.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    card.style.outline       = '2px solid #4fc3f7';
    card.style.outlineOffset = '-2px';
    card.style.boxShadow     = '0 0 18px rgba(79,195,247,0.45)';
    setTimeout(() => {
        card.style.outline = '';
        card.style.outlineOffset = '';
        card.style.boxShadow = '';
    }, 3000);
}

function chiudiNightPopup() {
    const modal = document.getElementById('night-popup-modal');
    if (!modal) return;
    // Fade-out fluido prima della chiusura
    modal.style.transition = 'opacity .25s ease';
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
        modal.style.opacity = '';
        modal.style.transition = '';
    }, 250);
}
