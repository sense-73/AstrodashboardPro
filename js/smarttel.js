// smarttel.js — Sequenza per SMART TELESCOPE (fase 2, 30/11/2026)
// ============================================================
// Funzioni parallele all'algoritmo avanzato, nello stile di lite.js.
// NON modifica calcolaTempi(), generaSequenzaOttimale(), calcolaTempiLite()
// né altre funzioni esistenti: le "avvolge" e, solo quando nel Setup è scelto
// uno smart telescope (equipment.js, _adpSmartAttivo), usa il calcolo di questo file.
//
// Con uno smart telescope:
//  • posa scelta tra quelle del modello (menu a tendina), altazimutale / EQ;
//    automatica = la più lunga permessa che non supera quella suggerita per la
//    categoria dell'oggetto (stessa tabella _catExpMap di smart.js / lite.js)
//  • pose = (finestra − avvio) / (posa + tempi morti del modello)
//  • filtro integrato ON/OFF (Seestar, DWARF 3, DWARF mini) → filtro OSC dual-band
//    per l'Analisi Strategica (non salvato: al ritorno torna il filtro dell'utente)
//  • nascosti: PRO, Mono/Colore, Dark/Bias/HDR, dithering, autofocus, flip,
//    gain/offset/bin, esportazioni N.I.N.A./ASIAIR (resta il Report HTML)
// Fonti delle pose: claude/ADP_smart_telescope.md
// ============================================================

// ── Pose disponibili per modello (secondi) ─────────────────────────────────
// az = altazimutale, eq = modalità equatoriale (null = non disponibile)
// ovh = tempo morto per posa (s); ditherOgni/ditherSec = dithering automatico
// filtro = filtro integrato (dbVal per _impostaFiltroOSC) oppure null
const _ADP_ST_SEESTAR = { az: [10, 20, 30], eq: [10, 20, 30, 60], ovh: 3, ditherOgni: 5, ditherSec: 16, filtro: 'dual|30|Seestar-LP' };
const _ADP_ST_POSE = {
    'ZWO Seestar S30':                   _ADP_ST_SEESTAR,
    'ZWO Seestar S30 Pro':               _ADP_ST_SEESTAR,
    'ZWO Seestar S50':                   _ADP_ST_SEESTAR,
    'ZWO Seestar S50 Pro':               _ADP_ST_SEESTAR,
    'DWARFLAB DWARF II':                 { az: [5, 10, 15],              eq: null,                               ovh: 3, filtro: null },
    'DWARFLAB DWARF 3':                  { az: [10, 15],                 eq: [10, 15, 20, 30, 45, 60],           ovh: 3, filtro: 'dual|30|DWARF-Duo-Band' },
    'DWARFLAB DWARF mini':               { az: [10, 15, 20, 30],         eq: [10, 15, 20, 30, 45, 60, 90],       ovh: 3, filtro: 'dual|30|DWARF-Duo-Band' },
    'DWARFLAB Draco':                    { az: [30, 60, 120, 180, 240, 300], eq: [30, 60, 120, 180, 240, 300],   ovh: 3, filtro: null },
    'Vaonis Vespera':                    { az: [10, 15, 20, 25],         eq: null,                               ovh: 3, filtro: null },
    'Vaonis Vespera II':                 { az: [10, 15, 20, 25],         eq: null,                               ovh: 3, filtro: null },
    'Vaonis Vespera 3':                  { az: [10, 15, 20, 25],         eq: null,                               ovh: 3, filtro: null },
    'Vaonis Vespera Pro':                { az: [10, 15, 20, 25],         eq: null,                               ovh: 3, filtro: null },
    'Vaonis Vespera Pro II':             { az: [10, 15, 20, 25],         eq: null,                               ovh: 3, filtro: null },
    'Unistellar eVscope 2 / eQuinox 2':  { az: [4],                      eq: null,                               ovh: 0.5, filtro: null },
    'Unistellar Odyssey / Odyssey Pro':  { az: [4],                      eq: null,                               ovh: 0.5, filtro: null },
    'Celestron Origin (RASA 6)':         { az: [10, 15, 30],             eq: null,                               ovh: 3, filtro: null },
    'Celestron Origin Mark II (RASA 6)': { az: [10, 15, 30],             eq: null,                               ovh: 3, filtro: null }
};
const _ADP_ST_AVVIO_SEC = 300;   // avvio sessione dello smart telescope (allineamento, fuoco, puntamento): 5 min

const _ADP_ST_IT = {             // testi di riserva se manca la traduzione in i18n.js
    st_seq_notice: '{tel}: l’app sceglie la posa tra quelle del telescopio. Gain, dithering, autofocus e calibrazione li gestisce lo smart telescope.',
    st_mount: 'Montatura',
    st_mount_az: 'Altazimutale',
    st_mount_eq: 'EQ',
    st_poses: 'Pose possibili',
    st_filter: 'Filtro integrato',
    st_filter_on: 'ON',
    st_filter_off: 'OFF',
    st_auto: 'auto',
    st_exp_notice: 'Smart telescope: le esportazioni N.I.N.A. e ASIAIR non servono. Il Report HTML contiene il piano della serata (orari, posa, numero di pose).'
};
function _stT(k) {
    let v = (typeof t === 'function') ? t(k) : k;
    return (v && v !== k) ? v : (_ADP_ST_IT[k] || k);
}

// ── Stato ──────────────────────────────────────────────────────────────────
function adpStModello() {
    let st = (typeof _adpSmartAttivo === 'function') ? _adpSmartAttivo() : null;
    return (st && _ADP_ST_POSE[st.nome]) ? st : null;
}
function _stDati(st)   { return _ADP_ST_POSE[st.nome]; }
function _stEq(st)     { return !!_stDati(st).eq && localStorage.getItem('ad_st_eq') === '1'; }
function _stPose(st)   { return _stEq(st) ? _stDati(st).eq : _stDati(st).az; }
function _stFiltroOn(st) { return !!_stDati(st).filtro && localStorage.getItem('ad_st_filtro') === '1'; }

// Posa scelta a mano (vale finché non cambia telescopio/montatura o si rigenera la sequenza)
let _stPosaManuale = null;

// Categoria e posa suggerita (logica identica a calcolaEsposizioneLite / generaSequenzaOttimale)
function _stPosaSuggerita() {
    if (!targetSelezionato) return 120;
    const nG = (targetSelezionato.name || '').toUpperCase().replace(/\s+/g, '');
    const tL = (targetSelezionato.type || '').toLowerCase();
    let c = null;
    if      (nG.startsWith('SH2') || nG.includes('SH2-'))            c = 'sh2';
    else if (nG.startsWith('LBN'))                                     c = 'lbn';
    else if (nG.startsWith('LDN'))                                     c = 'ldn';
    else if (nG.startsWith('VDB'))                                     c = 'vdb';
    else if (tL.includes('supernova') || tL.includes('snr'))           c = 'snr';
    else if (tL.includes('planetari') || tL.includes('planetary'))     c = 'planetaria';
    else if (tL.includes('galassi')   || tL.includes('galaxy'))        c = 'galassia';
    else if (tL.includes('globulare') || tL.includes('globular'))      c = 'globulare';
    else if (tL.includes('aperto')    || tL.includes('open cluster'))  c = 'aperto';
    else if (tL.includes('h ii') || tL.includes('emissio') || tL.includes('emission')) c = 'hii';
    else if (tL.includes('riflessione') || tL.includes('reflection')) c = 'vdb';
    else if (tL.includes('oscura') || tL.includes('dark'))            c = 'ldn';
    const m = { sh2: 300, lbn: 180, ldn: 120, vdb: 180, snr: 300, hii: 180, galassia: 120, planetaria: 60, globulare: 30, aperto: 60 };
    return c ? (m[c] || 120) : 120;
}
// La più lunga permessa che non supera la suggerita (se nessuna: la più corta)
function _stPosaAuto(st) {
    const pose = _stPose(st), sugg = _stPosaSuggerita();
    let ok = pose.filter(p => p <= sugg);
    return ok.length ? ok[ok.length - 1] : pose[0];
}
function _stPosaCorrente(st) {
    const pose = _stPose(st);
    return (_stPosaManuale && pose.indexOf(_stPosaManuale) >= 0) ? _stPosaManuale : _stPosaAuto(st);
}

// ── Calcolo (parallelo a calcolaTempi / calcolaTempiLite) ──────────────────
function _stCalcola() {
    const st = adpStModello();
    if (!st) return;
    const _el = id => document.getElementById(id);
    _stDecoraGriglia();
    const tS = (_el('time-start') || {}).value, tE = (_el('time-end') || {}).value;
    if (!tS || !tE) return;
    const fmtS = typeof formatSeconds === 'function' ? formatSeconds
        : s => `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
    let dS = new Date('1970-01-01T' + tS + ':00'), dE = new Date('1970-01-01T' + tE + ':00');
    if (dE <= dS) dE.setDate(dE.getDate() + 1);
    const finestra = (tS === tE) ? 0 : (dE - dS) / 1000;

    const d = _stDati(st);
    const posa = _stPosaCorrente(st);
    const ciclo = posa + d.ovh + (d.ditherOgni ? d.ditherSec / d.ditherOgni : 0);
    const budget = Math.max(0, finestra - _ADP_ST_AVVIO_SEC);
    const pose = ciclo > 0 ? Math.floor(budget / ciclo) : 0;
    const tLight = pose * ciclo;
    const tSec = finestra > 0 ? tLight + _ADP_ST_AVVIO_SEC : 0;

    // Griglia: solo Light (Dark/Bias/HDR a zero: li gestisce lo smart telescope)
    const chk = _el('c-light-check'); if (chk) chk.checked = true;
    if (_el('c-light-count')) _el('c-light-count').value = pose;
    if (_el('c-light-exp'))   _el('c-light-exp').value   = posa;
    if (_el('c-light-tot'))   _el('c-light-tot').innerHTML = fmtS(tLight);
    ['c-dark-count', 'c-bias-count', 'c-light-hdr-count'].forEach(id => { if (_el(id)) _el(id).value = '0'; });
    if (_el('c-light-hdr')) _el('c-light-hdr').value = '';
    const sel = _el('adp-st-exp');
    if (sel && String(sel.value) !== String(posa)) sel.value = String(posa);

    // Riepilogo (stessi elementi di calcolaTempi / calcolaTempiLite)
    if (_el('calc-available')) _el('calc-available').innerHTML = fmtS(finestra);
    if (_el('calc-total'))     _el('calc-total').innerText     = fmtS(tSec);
    const residuo = finestra - tSec;
    const rD = _el('calc-residual'), wD = _el('calc-warning');
    if (rD) { rD.innerText = residuo >= 0 ? fmtS(residuo) : '- ' + fmtS(Math.abs(residuo)); rD.className = residuo >= 0 ? 'text-green' : 'text-red'; }
    if (wD) wD.style.display = (finestra === 0 || residuo < 0) ? 'block' : 'none';
    const fillBar = _el('smart-fill-bar'), fillText = _el('smart-fill-text');
    if (fillBar && finestra > 0) {
        const pct = Math.min((tSec / finestra) * 100, 999);
        fillBar.style.width = Math.min(100, pct) + '%';
        fillBar.style.background = pct < 90 ? '#44ff44' : pct <= 100 ? '#ffaa00' : '#ff4444';
        if (fillText) fillText.innerText = `${fmtS(tSec)} / ${fmtS(finestra)} (${Math.round(pct)}%)`;
    }
    if (typeof aggiornaAI === 'function') aggiornaAI();
    if (typeof modaLite !== 'undefined' && modaLite && typeof aggiornaBarraLite === 'function') aggiornaBarraLite();
}

// ── Interfaccia: riquadro sopra la griglia + menu delle pose nella riga Light ──
function _stDecoraGriglia() {
    const st = adpStModello();
    const cont = document.getElementById('frames-container');
    let box = document.getElementById('adp-st-box');
    if (!st || !cont) { if (box) box.remove(); return; }
    const d = _stDati(st), eq = _stEq(st), pose = _stPose(st);
    if (!box) {
        box = document.createElement('div');
        box.id = 'adp-st-box';
        box.style.cssText = 'margin:0 0 10px; padding:9px 12px; background:rgba(88,166,255,0.08); border-left:3px solid #58a6ff; border-radius:4px; color:#c9d1d9; font-size:0.85em; line-height:1.6;';
        // Sopra l'intestazione delle colonne: su smartphone in verticale style.css nasconde
        // il div subito prima di #frames-container (div:has(+ #frames-container)), che deve restare l'intestazione
        const prima = cont.previousElementSibling;
        cont.parentNode.insertBefore(box, (prima && prima.tagName === 'DIV') ? prima : cont);
    }
    const chip = (on, txt, az) => `<button type="button" data-st="${az}" style="background:transparent; border:1px solid ${on ? '#58a6ff' : '#444'}; color:${on ? '#58a6ff' : '#8b98a9'}; border-radius:14px; padding:2px 12px; margin:0 4px 0 0; cursor:pointer; font-size:0.95em; width:auto;">${txt}</button>`;
    let h = '🤖 ' + _stT('st_seq_notice').replace('{tel}', '<b style="color:#fff;">' + st.nome + '</b>');
    h += '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px 14px; margin-top:6px;">';
    if (d.eq) {
        h += `<span><span style="color:#8b98a9; margin-right:6px;">${_stT('st_mount')}</span>`
           + chip(!eq, _stT('st_mount_az'), 'az') + chip(eq, _stT('st_mount_eq') + ' (' + d.eq[d.eq.length - 1] + ' s)', 'eq') + '</span>';
    }
    if (d.filtro) {
        const fOn = _stFiltroOn(st);
        h += `<span><span style="color:#8b98a9; margin-right:6px;">${_stT('st_filter')}</span>`
           + chip(fOn, _stT('st_filter_on'), 'fon') + chip(!fOn, _stT('st_filter_off'), 'foff') + '</span>';
    }
    h += `<span style="color:#8b98a9;">${_stT('st_poses')}: ${pose.join(' · ')} s</span></div>`;
    box.innerHTML = h;
    box.querySelectorAll('button[data-st]').forEach(b => b.addEventListener('click', () => {
        const a = b.getAttribute('data-st');
        if (a === 'az' || a === 'eq') { localStorage.setItem('ad_st_eq', a === 'eq' ? '1' : '0'); _stPosaManuale = null; }
        if (a === 'fon' || a === 'foff') { localStorage.setItem('ad_st_filtro', a === 'fon' ? '1' : '0'); _stApplicaFiltro(); }
        _stCalcola();
    }));

    // Menu delle pose al posto del campo secondi della riga Light
    const exp = document.getElementById('c-light-exp');
    if (exp) {
        let sel = document.getElementById('adp-st-exp');
        if (!sel) {
            sel = document.createElement('select');
            sel.id = 'adp-st-exp';
            sel.style.cssText = 'width:100%; padding:4px; background:#1a1a1a; color:#fff; border:1px solid #58a6ff; border-radius:4px;';
            sel.addEventListener('change', () => { _stPosaManuale = parseFloat(sel.value) || null; _stCalcola(); });
            exp.parentNode.insertBefore(sel, exp);
        }
        const cur = _stPosaCorrente(st), auto = _stPosaAuto(st);
        sel.innerHTML = pose.map(p => `<option value="${p}">${p} s${p === auto ? ' (' + _stT('st_auto') + ')' : ''}</option>`).join('');
        sel.value = String(cur);
    }
}

// Filtro integrato → filtro OSC mostrato (senza salvarlo); al ritorno: filtro dell'utente
function _stApplicaFiltro() {
    const st = adpStModello();
    if (typeof _impostaFiltroOSC !== 'function') return;
    if (st) {
        if (_stFiltroOn(st)) _impostaFiltroOSC('dual', _stDati(st).filtro);
        else _impostaFiltroOSC('none', 'none');
    } else {
        _impostaFiltroOSC('none', 'none');
        if (typeof _ripristinaFiltroOSC === 'function') _ripristinaFiltroOSC();
    }
    if (typeof aggiornaFiltroOSC === 'function') aggiornaFiltroOSC();
}

// ── Attivazione / disattivazione ───────────────────────────────────────────
let _stEraAttivo = false;
function adpStAggiorna() {
    const st = adpStModello();
    const attivo = !!st;
    document.body.classList.toggle('adp-st', attivo);
    _stAvvisoExport(attivo);
    if (attivo) {
        // PRO non disponibile: torna Smart
        if (sessionStorage.getItem('ad_current_view') === 'pro' && typeof setCalcMode === 'function') setCalcMode('smart');
        // Sensore a colori
        const sT = document.getElementById('sensor-type');
        if (sT && sT.value !== 'color') { sT.value = 'color'; if (typeof toggleSensorMode === 'function') toggleSensorMode(); }
        _stPosaManuale = null;
        _stApplicaFiltro();
        _stCalcola();
    } else {
        const b = document.getElementById('adp-st-box'); if (b) b.remove();
        const s = document.getElementById('adp-st-exp'); if (s) s.remove();
        if (_stEraAttivo) {
            _stApplicaFiltro();                                     // filtro OSC dell'utente
            if (typeof toggleSensorMode === 'function') toggleSensorMode();   // griglia con i valori predefiniti
            if (typeof modaLite !== 'undefined' && modaLite && typeof calcolaTempiLite === 'function') calcolaTempiLite();
            else if (typeof calcolaTempi === 'function') calcolaTempi();
        }
    }
    _stEraAttivo = attivo;
}

function _stAvvisoExport(attivo) {
    const exp = document.getElementById('btn-report-pdf');
    let n = document.getElementById('adp-st-exp-notice');
    if (!attivo || !exp) { if (n) n.remove(); return; }
    const panel = exp.closest('[data-adp-sez="exp"]');
    if (!panel) return;
    if (!n) {
        n = document.createElement('div');
        n.id = 'adp-st-exp-notice';
        n.style.cssText = 'margin:6px 0 14px; padding:9px 12px; background:rgba(88,166,255,0.08); border-left:3px solid #58a6ff; border-radius:4px; color:#c9d1d9; font-size:0.88em; line-height:1.5;';
        panel.insertBefore(n, panel.firstChild);
    }
    n.textContent = '🤖 ' + _stT('st_exp_notice');
}

// ── CSS: cosa nascondere con uno smart telescope ───────────────────────────
(function _stCss() {
    const s = document.createElement('style');
    s.id = 'adp-st-css';
    s.textContent = [
        'body.adp-st #btn-mode-pro, body.adp-st #mode-pro-section, body.adp-st #sensor-type, body.adp-st #filter-osc-wrap { display:none !important; }',
        'body.adp-st button[onclick^="apriModalResetFi"] { display:none !important; }',
        'body.adp-st .calc-row:has(#dither-duration), body.adp-st #af-budget-row, body.adp-st #flip-warning-row { display:none !important; }',
        'body.adp-st [data-smart-hdr-row], body.adp-st #c-light-lock, body.adp-st #c-light-count-lock, body.adp-st #c-light-exp { display:none !important; }',
        'body.adp-st #frames-container [data-smart-row]:has(#c-dark-count), body.adp-st #frames-container [data-smart-row]:has(#c-bias-count) { display:none !important; }',
        'body.adp-st #frames-container [data-smart-row] > div:nth-child(n+4):nth-child(-n+7), body.adp-st #smart-grid-header > div:nth-child(n+4):nth-child(-n+7) { visibility:hidden !important; }',
        'body.adp-st [data-adp-sez="exp"] > h3, body.adp-st [data-adp-sez="exp"] > div:has(#nina-cool), body.adp-st #btn-export-asiair { display:none !important; }',
        'body.adp-st [data-adp-sez="exp"] > div:has(> div[style*="monospace"]) { display:none !important; }',
        'body.adp-st button[onclick="apriMultiNight(\'smart\')"], body.adp-st #btn-smart-overflow-mn { display:none !important; }'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
})();

// ── Avvolgimento delle funzioni esistenti (senza modificarle) ──────────────
(function _stInit() {
    function avvolgi(nome, sostituto) {
        const orig = window[nome];
        if (typeof orig !== 'function' || orig._adpSt) return;
        const w = function () { return sostituto(orig, this, arguments); };
        w._adpSt = true;
        window[nome] = w;
    }
    function avvia() {
        // Calcolo delle pose: con uno smart telescope usa _stCalcola
        ['calcolaTempi', 'calcolaTempiLite'].forEach(n => avvolgi(n, (orig, ctx, args) => adpStModello() ? _stCalcola() : orig.apply(ctx, args)));
        // "Genera Sequenza Ottimale": posa automatica
        ['generaSequenzaOttimale', '_generaSequenzaLite'].forEach(n => avvolgi(n, (orig, ctx, args) => {
            if (!adpStModello()) return orig.apply(ctx, args);
            if (!targetSelezionato) { if (typeof mostraAvviso === 'function') mostraAvviso(t('alert_planetarium'), 'warn'); return; }
            _stPosaManuale = null;
            _stCalcola();
        }));
        // Griglia ricostruita (cambio oggetto / sensore): rimette il menu delle pose
        avvolgi('toggleSensorMode', (orig, ctx, args) => { const r = orig.apply(ctx, args); if (adpStModello()) _stCalcola(); return r; });
        // PRO non disponibile con uno smart telescope
        avvolgi('setCalcMode', (orig, ctx, args) => orig.apply(ctx, (adpStModello() && args[0] === 'pro') ? ['smart'] : args));
        // Cambio telescopio (dopo l'onchange del menu e dopo equipment.js)
        const sel = document.getElementById('preset-telescope');
        if (sel) {
            sel.addEventListener('change', () => setTimeout(adpStAggiorna, 0));
            if (window.MutationObserver) new MutationObserver(() => setTimeout(adpStAggiorna, 0)).observe(sel, { childList: true });
        }
        // "Crea personalizzato da questo modello" e altri cambi di valore senza evento: controllo leggero
        document.addEventListener('input', e => { if (e.target && e.target.id === 'focal-length') setTimeout(adpStAggiorna, 0); }, true);
        adpStAggiorna();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(avvia, 0));
    else setTimeout(avvia, 0);
})();
