// smart.js — Calcolatore Smart: AI predittivo, sequenza ottimale, filtri NINA
// ============================================================
        window._sequenzaGenerata = false;
        window._afModoManuale    = false;  // true = utente ha scritto af-count a mano

        // ── Wrapper cella griglia filtri (card mobile) ─────────────────────
        // Su PC .adp-cell ha display:contents → layout tabella invariato.
        // Su smartphone verticale (style.css) diventa una cella card con etichetta.
        function _adpCell(cls, lbl, html) {
            return '<div class="adp-cell adp-c-' + cls + '"' + (lbl ? ' data-lbl="' + lbl + '"' : '') + '>' + html + '</div>';
        }
function toggleLock(id) {
            let el = document.getElementById(id + '-lock');
            if (!el) return;
            const locked = el.dataset.locked === '1';
            if (!locked) {
                el.innerHTML = "<svg width='15' height='15' style='vertical-align:middle'><use href='#i-lock'/></svg>";
                el.dataset.locked = '1';
                el.style.opacity = '1';
                el.classList.add('locked');
            } else {
                el.innerHTML = "<svg width='15' height='15' style='vertical-align:middle'><use href='#i-lock-open'/></svg>";
                el.dataset.locked = '0';
                el.style.opacity = '0.4';
                el.classList.remove('locked');
            }
        }

        // Mostra/nasconde il dropdown filtro OSC e il campo nome NINA
        function aggiornaFiltroOSC() {
            let isM = document.getElementById('sensor-type').value === 'mono';
            let wrapSmart = document.getElementById('filter-osc-wrap');
            let wrapPro   = document.getElementById('pro-filter-osc-wrap');
            if (wrapSmart) wrapSmart.style.display = isM ? 'none' : 'inline-flex';
            if (wrapPro)   wrapPro.style.display   = isM ? 'none' : 'inline-flex';
            // Sincronizza i due dropdown
            let selSmart = document.getElementById('filter-osc-type');
            let selPro   = document.getElementById('pro-filter-osc-type');
            if (selSmart && selPro) selPro.value = selSmart.value;
            // Mostra/nascondi campi nome filtro NINA (Smart e PRO)
            let filterType = selSmart ? selSmart.value : 'none';
            let active = !isM && filterType !== 'none';
            let nameWrap    = document.getElementById('nina-osc-filter-name-wrap');
            let nameWrapPro = document.getElementById('pro-nina-osc-filter-name-wrap');
            if (nameWrap)    nameWrap.style.display    = active ? 'block' : 'none';
            if (nameWrapPro) nameWrapPro.style.display = active ? 'block' : 'none';
            // Carica valore salvato e sincronizza entrambi i campi
            let saved = localStorage.getItem('nina_osc_filter_name') || '';
            let nameInput    = document.getElementById('nina-osc-filter-name');
            let nameInputPro = document.getElementById('pro-nina-osc-filter-name');
            if (nameInput    && !nameInput.value)    nameInput.value    = saved;
            if (nameInputPro && !nameInputPro.value) nameInputPro.value = saved;
            // Etichetta coerente con il tipo (es. ritorno da Base: globals.js ripristina il tipo ma non l'etichetta)
            let _lbl = document.getElementById('filter-osc-label');
            if (_lbl && (filterType === 'none') !== (_lbl.getAttribute('data-i18n') === 'filter_osc_none'))
                _impostaFiltroOSC(filterType, filterType === 'none' ? 'none' : (localStorage.getItem('filter_osc_db') || 'none'));
            _aggiornaBadgeIR();
        }

        // ── Lookup pixel_size → {rn, qe} per il calcolo filtro ────────
        // Chiave: pixel_size arrotondato a 2 decimali
        const _sensorLookup = {
            '1.85': {rn:0.7,  qe:0.80, label:'IMX715 (~1.85µm)'},
            '2.00': {rn:0.7,  qe:0.80, label:'IMX678 (~2.0µm)'},
            '2.32': {rn:1.5,  qe:0.90, label:'IMX492 native (~2.315µm)'},
            '2.40': {rn:1.5,  qe:0.75, label:'IMX178/183 (~2.4µm)'},
            '2.90': {rn:0.8,  qe:0.80, label:'IMX290/585 (~2.9µm)'},
            '3.21': {rn:1.0,  qe:0.80, label:'IMX561 (~3.2µm)'},
            '3.69': {rn:1.2,  qe:0.78, label:'Atik Horizon (~3.7µm)'},
            '3.75': {rn:1.5,  qe:0.80, label:'ASI120/224 (~3.75µm)'},
            '3.76': {rn:1.3,  qe:0.80, label:'IMX571/455/533 (~3.76µm)'},
            '3.80': {rn:1.8,  qe:0.75, label:'IMX183/1600 (~3.8µm)'},
            '3.89': {rn:2.0,  qe:0.65, label:'Nikon/Sony APS-C (~3.9µm)'},
            '4.09': {rn:2.0,  qe:0.65, label:'Canon 7D (~4.1µm)'},
            '4.22': {rn:2.0,  qe:0.65, label:'Nikon D7500 (~4.2µm)'},
            '4.29': {rn:2.0,  qe:0.65, label:'Canon DSLR (~4.3µm)'},
            '4.30': {rn:2.5,  qe:0.60, label:'Canon 60Da (~4.3µm)'},
            '4.35': {rn:2.0,  qe:0.65, label:'Nikon D850 (~4.4µm)'},
            '4.39': {rn:2.0,  qe:0.65, label:'Canon Ra (~4.4µm)'},
            '4.51': {rn:2.0,  qe:0.65, label:'Sony A7R (~4.5µm)'},
            '4.54': {rn:2.0,  qe:0.65, label:'Atik 460EX (~4.5µm)'},
            '4.63': {rn:1.2,  qe:0.75, label:'IMX294 (~4.63µm)'},
            '4.65': {rn:2.5,  qe:0.60, label:'Atik 314L+ (~4.65µm)'},
            '4.88': {rn:2.0,  qe:0.65, label:'QHY367C (~4.9µm)'},
            '5.40': {rn:2.5,  qe:0.60, label:'Atik 383L+ (~5.4µm)'},
            '5.60': {rn:2.5,  qe:0.60, label:'Atik Infinity (~5.6µm)'},
            '5.74': {rn:2.0,  qe:0.65, label:'Canon 6D MkII (~5.7µm)'},
            '5.86': {rn:2.5,  qe:0.65, label:'IMX174 (~5.9µm)'},
            '5.94': {rn:2.5,  qe:0.60, label:'ZWO ASI2400/DSLR FF (~5.9µm)'},
            '5.97': {rn:2.0,  qe:0.65, label:'Sony A7 III (~6.0µm)'},
            '6.00': {rn:2.5,  qe:0.60, label:'Atik 16200 (~6.0µm)'},
            '6.54': {rn:2.5,  qe:0.60, label:'Canon 6D (~6.5µm)'},
            '9.00': {rn:3.0,  qe:0.55, label:'IMX432 (~9.0µm)'},
        };

        function getSensorParams() {
            let px  = parseFloat((document.getElementById('pixel-size')||{}).value) || 3.76;
            let key = px.toFixed(2);
            // Cerca corrispondenza esatta, poi la più vicina
            let entry = _sensorLookup[key];
            if (!entry) {
                let best = null, bestDiff = 99;
                Object.keys(_sensorLookup).forEach(k => {
                    let diff = Math.abs(parseFloat(k) - px);
                    if (diff < bestDiff) { bestDiff = diff; best = k; }
                });
                entry = _sensorLookup[best] || {rn:2.0, qe:0.70, label:'Sensore (~'+px+'µm)'};
            }
            // Leggi anche il nome dal preset-sensor se disponibile
            let presetEl = document.getElementById('preset-sensor');
            let sensorName = entry.label;
            if (presetEl && presetEl.selectedIndex > 0) {
                sensorName = presetEl.options[presetEl.selectedIndex].text.replace('⭐ ','');
            }
            return { rn: entry.rn, qe: entry.qe, px, label: sensorName };
        }

        // ── Database flusso Bortle OSC (e/px/s, f/5, QE 80%, px 3.8µm) ─
        const _bortleFluxOSC = {1:0.013,2:0.027,3:0.05,4:0.10,5:0.20,6:0.40,7:0.83,8:1.67,9:3.33};
        // ── Luminosità del fondo cielo per classe Bortle (SQM, mag/arcsec²) ─
        // Valori centrali delle zone descritte nei tooltip lp_z* (i18n.js)
        const _bortleSqm = {1:21.9,2:21.7,3:21.4,4:20.9,5:20.0,6:19.2,7:18.6,8:18.0,9:17.5};

        // ── Modal Filtro OSC ──────────────────────────────────────────
        function apriModalFiltroOSC() {
            let modal = document.getElementById('filter-osc-modal');
            if (!modal) return;
            let bortle = (document.getElementById('bortle-class')||{}).value || '5';
            let fL = getFocalEffettiva ? getFocalEffettiva() : (parseFloat((document.getElementById('focal-length')||{}).value)||400);
            let ap = parseFloat((document.getElementById('aperture')||{}).value)||72;
            let fR = (fL/ap).toFixed(1);
            document.getElementById('foctx-bortle').textContent = 'Bortle ' + bortle;
            document.getElementById('foctx-fratio').textContent = 'f/' + fR;
            let curType  = (document.getElementById('filter-osc-type')||{}).value || 'none';
            let curBw    = localStorage.getItem('filter_osc_bw') || (curType==='quad'?'20':'14');
            let curDb    = localStorage.getItem('filter_osc_db') || 'none';
            // 9.0: voci del database cambiate (L-QEF e Antlia → antinquinamento; bande Altair/Triad
            // corrette; SkyMatic tolto). Le scelte salvate vengono ricondotte alle voci nuove.
            const _dbConv = { 'quad|20|L-Quad Enhance':'lp|140|L-QEF', 'quad|20|Antlia Quad':'lp|220|Antlia Quad',
                              'quad|20|QuadBand':'quad|70|QuadBand', 'quad|24|Triad Ultra':'quad|17|Triad Ultra', 'quad|20|SkyMatic':'custom' };
            if (_dbConv[curDb]) {
                curDb = _dbConv[curDb];
                if (curDb !== 'custom') curBw = curDb.split('|')[1];
                localStorage.setItem('filter_osc_db', curDb); localStorage.setItem('filter_osc_bw', curBw);
            }
            // Il tipo segue la voce del menu salvata (il campo nascosto dopo una ricarica vale "none":
            // con Applica si sarebbe applicato "Nessun filtro" pur vedendo il filtro nel menu)
            if (curDb !== 'none' && curDb !== 'custom') curType = curDb.split('|')[0];
            else if (curDb === 'custom') curType = localStorage.getItem('filter_osc_type') || curType;
            let _lpGroup = document.getElementById('filter-db-lp-group');
            if (_lpGroup) _lpGroup.label = t('filter_osc_lp');
            _stileRispostaIR(localStorage.getItem('filter_osc_ir') || 'nonso');
            let typeEl   = document.getElementById('filter-modal-type');
            let bwEl     = document.getElementById('filter-modal-bw');
            let sensEl   = document.getElementById('filter-modal-sensor');
            let dbEl     = document.getElementById('filter-db-select');
            if (typeEl) typeEl.value = curType;
            if (bwEl)   bwEl.value  = curBw;
            if (dbEl)   { try { dbEl.value = curDb; } catch(e){} }
            // Sincronizza sensore dal FOV (pixel-size)
            if (sensEl) {
                let fovPx = parseFloat((document.getElementById('pixel-size')||{}).value)||3.76;
                let curSens = localStorage.getItem('filter_osc_sensor') || '';
                // Prova prima il valore salvato, poi cerca corrispondenza per pixel size
                let matched = false;
                if (curSens) { try { sensEl.value = curSens; matched = sensEl.value === curSens; } catch(e){} }
                if (!matched) {
                    for (let opt of sensEl.options) {
                        if (opt.value !== 'custom') {
                            let p = opt.value.split('|');
                            if (Math.abs(parseFloat(p[1]) - fovPx) < 0.01) { sensEl.value = opt.value; break; }
                        }
                    }
                }
            }
            // Ripristina campo nome NINA nel modal
            let ninaModalEl = document.getElementById('nina-osc-filter-name-modal');
            if (ninaModalEl) ninaModalEl.value = localStorage.getItem('nina_osc_filter_name') || '';
            // Aggiorna display sensore dal FOV
            aggiornaDisplaySensore();
            aggiornaVisibilitaTipoBw();
            aggiornaCalcoloFiltro();
            modal.style.display = 'flex';
        }

        function chiudiModalFiltroOSC() {
            let modal = document.getElementById('filter-osc-modal');
            if (modal) modal.style.display = 'none';
        }

        function aggiornaDisplaySensore() {
            let sp = getSensorParams();
            let dispEl = document.getElementById('filter-sensor-display');
            let infoEl = document.getElementById('filter-sensor-info');
            if (dispEl) dispEl.textContent = sp.label;
            if (infoEl) infoEl.textContent = 'Read noise: ~'+sp.rn+' e⁻  |  Pixel: '+sp.px+' µm  |  QE Ha: ~'+Math.round(sp.qe*100)+'%';
        }

        function aggiornaVisibilitaTipoBw() {
            let dbEl   = document.getElementById('filter-db-select');
            let typeRow = document.getElementById('filter-type-row');
            if (!dbEl || !typeRow) return;
            let isCustom = (dbEl.value === 'custom');
            typeRow.style.display = isCustom ? 'block' : 'none';
            // Domanda sull'infrarosso: solo per i filtri con banda IR (data-bw-noir)
            let irRow = document.getElementById('filter-ir-row');
            if (irRow) irRow.style.display = _filtroDbIR(dbEl) ? 'block' : 'none';
        }

        // Opzione del database con banda infrarossa (es. Antlia Quad): restituisce la banda senza IR
        function _filtroDbIR(dbEl) {
            let opt = dbEl && dbEl.options[dbEl.selectedIndex];
            return (opt && opt.dataset && opt.dataset.bwNoir) ? opt.dataset.bwNoir : null;
        }
        function _rispostaIR() {
            let h = document.getElementById('filter-ir-value');
            return h ? h.value : 'nonso';
        }
        // Risposta scelta con i pulsanti del riquadro infrarosso
        function impostaRispostaIR(v) {
            _stileRispostaIR(v);
            aggiornaCalcoloFiltro();
        }
        // Riquadro infrarosso: arancio finché la risposta è "Non so", verde quando è data
        function _stileRispostaIR(v) {
            let h = document.getElementById('filter-ir-value'); if (h) h.value = v;
            let ok = (v === 'si' || v === 'no');
            let box = document.getElementById('filter-ir-box');
            if (box) { box.style.borderColor = ok ? '#2ec96c' : '#f2a33c'; box.style.background = ok ? 'rgba(46,201,108,0.07)' : 'rgba(242,163,60,0.08)'; }
            let q = document.getElementById('filter-ir-q');
            if (q) { q.textContent = t(ok ? 'filter_ir_q_' + v : 'filter_ir_q'); q.style.color = ok ? '#7ee2a8' : '#f2c94c'; }
            document.querySelectorAll('.adp-ir-opt').forEach(b => {
                let on = b.dataset.ir === v;
                b.style.background = on ? (ok ? 'rgba(46,201,108,0.15)' : 'rgba(196,154,60,0.18)') : 'none';
                b.style.color = on ? (ok ? '#7ee2a8' : '#f2c94c') : '#8b95a5';
                b.style.fontWeight = on ? '700' : '400';
            });
        }
        // Segnale "IR ?" sui pulsanti del filtro (Smart e PRO) finché la risposta manca
        function _aggiornaBadgeIR() {
            let dbVal = localStorage.getItem('filter_osc_db') || '';
            let dbEl  = document.getElementById('filter-db-select');
            let opt   = dbEl ? Array.from(dbEl.options).find(o => o.value === dbVal) : null;
            let tipo  = (document.getElementById('filter-osc-type') || {}).value;
            let manca = tipo === 'lp' && opt && opt.dataset.bwNoir && (localStorage.getItem('filter_osc_ir') || 'nonso') === 'nonso';
            ['filter-osc-btn', 'pro-filter-osc-btn'].forEach(id => {
                let btn = document.getElementById(id); if (!btn) return;
                let bd = btn.querySelector('.adp-ir-badge');
                if (manca && !bd) {
                    bd = document.createElement('span'); bd.className = 'adp-ir-badge'; bd.textContent = 'IR ?';
                    bd.style.cssText = 'background:#f2a33c; color:#0d1117; border-radius:10px; padding:0 6px; font-size:0.85em; font-weight:800; margin-left:4px;';
                    btn.appendChild(bd);
                } else if (!manca && bd) bd.remove();
            });
        }

        function selezionaFiltroDB() {
            let dbEl   = document.getElementById('filter-db-select');
            let typeEl = document.getElementById('filter-modal-type');
            let bwEl   = document.getElementById('filter-modal-bw');
            if (!dbEl) return;
            let val = dbEl.value;
            if (val === 'none') {
                if (typeEl) typeEl.value = 'none';
            } else if (val !== 'custom') {
                let parts = val.split('|');
                if (parts.length >= 2) {
                    if (typeEl) typeEl.value = parts[0];
                    if (bwEl)   bwEl.value   = parts[1];
                }
            }
            aggiornaVisibilitaTipoBw();
            aggiornaCalcoloFiltro();
        }

        function onBwManualInput() {
            // Se l'utente modifica i nm manualmente → passa a "Personalizzato"
            let dbEl = document.getElementById('filter-db-select');
            if (dbEl && dbEl.value !== 'none' && dbEl.value !== 'custom') {
                dbEl.value = 'custom';
                aggiornaVisibilitaTipoBw();
            }
            aggiornaCalcoloFiltro();
        }

        // Rileva se il filtro selezionato è OIII+SII (segnale più debole di Ha+OIII)
        function isOIIISIIFilter() {
            let dbEl = document.getElementById('filter-db-select');
            if (!dbEl) return false;
            let v = dbEl.value || '';
            return v.includes('SII+OIII') || v.includes('OIII+SII') || v.includes('L-Synergy') || v.includes('ALP-T SII');
        }

        function aggiornaCalcoloFiltro() {
            let typeEl = document.getElementById('filter-modal-type');
            let bwEl   = document.getElementById('filter-modal-bw');
            let resEl  = document.getElementById('filter-tmin-result');
            let noteEl = document.getElementById('filter-tmin-note');
            let warnEl = document.getElementById('filter-fratio-warn');
            let infoEl = document.getElementById('filter-sensor-info');
            if (!typeEl || !bwEl || !resEl) return;
            let filterType = typeEl.value;
            // Filtro con banda infrarossa: la banda dipende da cosa vede la camera
            // ("Non so" = caso senza infrarosso, posa minima più prudente)
            let _dbElF = document.getElementById('filter-db-select');
            let _noIR  = _filtroDbIR(_dbElF);
            let _irNoteEl = document.getElementById('filter-ir-note');
            if (_noIR) {
                let _ir = _rispostaIR();
                bwEl.value = (_ir === 'si') ? _dbElF.value.split('|')[1] : _noIR;
                if (_irNoteEl) _irNoteEl.textContent = t('filter_ir_note_' + _ir);
            } else if (_irNoteEl) _irNoteEl.textContent = '';
            let bw  = parseFloat(bwEl.value) || 14;
            let bortle = parseInt((document.getElementById('bortle-class')||{}).value||5);
            let fL = getFocalEffettiva ? getFocalEffettiva() : (parseFloat((document.getElementById('focal-length')||{}).value)||400);
            let ap = parseFloat((document.getElementById('aperture')||{}).value)||72;
            let fR = fL / ap;
            let sp2 = getSensorParams();
            let rn = sp2.rn, px = sp2.px, qe = sp2.qe;
            aggiornaDisplaySensore();
            // Filtri OIII+SII: SII è 3-5x più debole di Ha → flux ridotto del 40% (fattore conservativo)
            let _oiiisiiCorr = isOIIISIIFilter() ? 0.60 : 1.0;
            if (filterType === 'none') {
                if (resEl)  resEl.textContent  = '—';
                if (noteEl) noteEl.textContent = '';
                if (warnEl) warnEl.style.display = 'none';
                return;
            }
            // Flusso del fondo cielo per pixel [e⁻/px/s], calcolo fisico:
            // 1.0e4 fotoni/s/cm²/nm/arcsec² a mag 0 (banda V) × 10^(-0.4·SQM)
            // × area apertura × angolo solido del pixel (dipende solo da px e f/)
            // × banda vista dal singolo pixel (OSC: ogni pixel vede metà della banda totale)
            // × QE × trasmissione ottica 0.85
            let sqm   = _bortleSqm[bortle] || 20.0;
            let bwPx  = bw / 2;
            let pxCm  = px * 1e-4;
            let flux  = 1.0e4 * Math.pow(10, -0.4 * sqm)
                      * (Math.PI / 4) * Math.pow(206265 * pxCm / fR, 2)
                      * bwPx * qe * 0.85;
            let fRCorr    = fR<=2?1.6:fR<=3?1.22:fR<=4?1.12:1.0;
            flux = flux / fRCorr;
            // Filtri OIII+SII: SII tipicamente 3-5x più debole di Ha → posa più conservativa
            if (isOIIISIIFilter()) flux = flux * 0.60;
            let tMin = flux > 0 ? Math.round((10 * rn * rn) / flux) : 600;
            // Minimo di efficienza: posa ≥ 9 × tempo di scarico/salvataggio per frame
            // (tempo perso ≤ 10%), stessa formula dell'overhead usata in calcolaTempi
            let _swF = parseFloat((document.getElementById('sensor-width') ||{}).value) || 23.5;
            let _shF = parseFloat((document.getElementById('sensor-height')||{}).value) || 15.7;
            let _mpF = (_swF / (px / 1000)) * (_shF / (px / 1000)) / 1e6;
            let tFloor = Math.round(9 * Math.max(1.5, 1.2 + _mpF * 0.08));
            tMin = Math.max(tFloor, Math.min(3600, tMin));
            let tStr = tMin >= 60 ? Math.round(tMin/60)+' min' : tMin+' sec';
            if (resEl)  resEl.textContent  = tStr;
            if (noteEl) noteEl.textContent = '(Bortle '+bortle+', f/'+fR.toFixed(1)+', '
                + (filterType === 'lp' ? t('filter_lp_bw_note').replace('{n}', Math.round(bw / 2)) : bw+'nm') + ')';
            if (warnEl) {
                if (fR <= 4 && bw <= 7) {
                    warnEl.style.display = 'block';
                    warnEl.textContent   = '⚠ ' + t('filter_warn_fratio');
                } else {
                    warnEl.style.display = 'none';
                }
            }
        }

        // Imposta il filtro OSC attivo: campi nascosti (Smart e PRO), nome e colore dei pulsanti
        function _impostaFiltroOSC(filterType, dbVal) {
            // Nome da mostrare sul pulsante (i nomi dei filtri non si traducono: niente data-i18n,
            // così il cambio lingua non riporta l'etichetta a "Nessun filtro")
            let filterName = t('filter_osc_none');
            if (filterType !== 'none') {
                if (dbVal !== 'none' && dbVal !== 'custom') {
                    let parts = dbVal.split('|');
                    filterName = (parts[2] || '').replace(/-/g,' ') || (filterType==='dual'?t('filter_osc_dual'):filterType==='lp'?t('filter_osc_lp'):t('filter_osc_quad'));
                } else if (dbVal === 'custom') {
                    filterName = t('filter_osc_custom');
                } else {
                    filterName = filterType==='dual' ? t('filter_osc_dual') : filterType==='lp' ? t('filter_osc_lp') : t('filter_osc_quad');
                }
            }
            // Aggiorna hidden inputs e label pulsanti
            ['filter-osc-type','pro-filter-osc-type'].forEach(id => {
                let el = document.getElementById(id); if (el) el.value = filterType;
            });
            let i18nKey = filterType === 'none' ? 'filter_osc_none' : (dbVal === 'custom' ? 'filter_osc_custom' : null);
            ['filter-osc-label','pro-filter-osc-label'].forEach(id => {
                let el = document.getElementById(id); if (!el) return;
                el.textContent = filterName;
                if (i18nKey) el.setAttribute('data-i18n', i18nKey); else el.removeAttribute('data-i18n');
            });
            // Colore pulsanti
            let smartBtn = document.getElementById('filter-osc-btn');
            let proBtn   = document.getElementById('pro-filter-osc-btn');
            let active   = filterType !== 'none';
            if (smartBtn) { smartBtn.style.borderColor = active?'#c49a3c':'#6e7a8a'; smartBtn.style.color = active?'#c49a3c':'#6e7a8a'; }
            if (proBtn)   { proBtn.style.borderColor   = active?'#00c6ff':'#6e7a8a'; proBtn.style.color   = active?'#00c6ff':'#6e7a8a'; }
        }

        // All'avvio: ripristina il filtro dell'ultimo Applica (non in modalità Base, che non usa filtri)
        function _ripristinaFiltroOSC() {
            if (typeof modaLite !== 'undefined' && modaLite) return;
            let dbVal = localStorage.getItem('filter_osc_db');
            if (!dbVal || dbVal === 'none') return;
            const conv = { 'quad|20|L-Quad Enhance':'lp|140|L-QEF', 'quad|20|Antlia Quad':'lp|220|Antlia Quad',
                           'quad|20|QuadBand':'quad|70|QuadBand', 'quad|24|Triad Ultra':'quad|17|Triad Ultra' };
            if (conv[dbVal]) dbVal = conv[dbVal];
            let tipo = dbVal === 'custom' ? localStorage.getItem('filter_osc_type') : dbVal.split('|')[0];
            if (!tipo || ['dual', 'quad', 'lp'].indexOf(tipo) < 0) return;   // es. "Personalizzato" salvato prima di questa correzione
            _impostaFiltroOSC(tipo, dbVal);
            aggiornaFiltroOSC();
        }
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _ripristinaFiltroOSC); else _ripristinaFiltroOSC();

        function applicaFiltroOSC() {
            let typeEl = document.getElementById('filter-modal-type');
            let bwEl   = document.getElementById('filter-modal-bw');
            let dbEl   = document.getElementById('filter-db-select');
            if (!typeEl) return;
            let filterType = typeEl.value;
            let bw    = bwEl ? bwEl.value : '14';
            let dbVal = dbEl ? dbEl.value : 'none';
            _impostaFiltroOSC(filterType, dbVal);
            // Salva in localStorage
            localStorage.setItem('filter_osc_bw',  bw);
            localStorage.setItem('filter_osc_db',     dbVal);
            localStorage.setItem('filter_osc_type',   filterType);
            localStorage.setItem('filter_osc_ir',     _rispostaIR());
            // Salva nome NINA dal campo del modal
            let ninaModalEl = document.getElementById('nina-osc-filter-name-modal');
            let ninaEl      = document.getElementById('nina-osc-filter-name');
            let ninaVal     = ninaModalEl ? ninaModalEl.value.trim() : '';
            // Se il campo modal è vuoto e c'è un filtro DB, usa il nome del filtro
            if (!ninaVal && filterType !== 'none' && dbVal !== 'none' && dbVal !== 'custom') {
                let parts = dbVal.split('|');
                ninaVal = parts[2] || '';
            }
            if (ninaEl) ninaEl.value = ninaVal;
            localStorage.setItem('nina_osc_filter_name', ninaVal);
            chiudiModalFiltroOSC();
            aggiornaFiltroOSC();
            calcolaTempi();
        }

                function toggleSensorMode() {
            let isM = document.getElementById('sensor-type').value === 'mono';
            let c = document.getElementById('frames-container'); c.innerHTML = '';
            let filterWarning = document.getElementById('nina-filter-warning');
            if (filterWarning) filterWarning.style.display = isM ? 'block' : 'none';

            // Header colonne
            let header = document.createElement('div');
            header.id = 'smart-grid-header';
            header.className = 'adp-grid-head';
            header.style.cssText = 'display:grid; grid-template-columns: 2fr 0.7fr 0.9fr 0.7fr 0.7fr 0.7fr 1fr 0.9fr; gap:4px; font-size:0.75em; color:#aaa; text-align:center; border-bottom:1px solid #444; padding-bottom:5px; margin-bottom:6px;';
            // 9.x: con il mono, accanto a "Filtro" il pulsante ↺ ripristina l'ordine predefinito dei filtri
            let _rstOrdine = isM
                ? ` <span class="adp-ordine-reset" onclick="adpRipristinaOrdineGriglie()" title="${_adpTxt('ordine_filtri_reset', 'Ripristina ordine predefinito')}" style="cursor:pointer;color:#888;margin-left:6px;user-select:none;">↺</span>`
                : '';
            header.innerHTML = `<div style="text-align:left;">${t('tbl_col_filter')}${_rstOrdine}</div><div>${t('tbl_col_pose')}</div><div>${t('tbl_col_secs')}</div>`
                + `<div>${t('tbl_col_gain')}</div><div>${t('tbl_col_offset')}</div><div>${t('tbl_col_bin')}</div><div>${t('tbl_col_dither')}</div><div style="text-align:right;">${t('tbl_col_total')} <span onmouseenter="mostraTooltip(this,'overhead_col_tip')" onmouseleave="nascondiTooltip()" style="color:#888;cursor:help;display:inline-flex;align-items:center;vertical-align:middle;"><svg width='13' height='13' style='vertical-align:middle'><use href='#i-settings'/></svg></span></div>`;
            c.appendChild(header);

            // 9.x: righe nell'ordine di acquisizione scelto dall'utente (dark e bias in fondo)
            adpFiltriOrdinati(isM ? framesMono : framesColor).forEach(f => {
                let isL  = !f.id.includes('dark') && !f.id.includes('bias');
                let isDk = f.id.includes('dark');
                let isBs = f.id.includes('bias');

                let r = document.createElement('div');
                r.style.cssText = `display:grid; grid-template-columns: 2fr 0.7fr 0.9fr 0.7fr 0.7fr 0.7fr 1fr 0.9fr; gap:4px; align-items:center; background:#222; padding:6px 6px; border-radius:5px; border-left:3px solid #555; margin-bottom:6px;`;
                r.className = f.class;
                r.dataset.smartRow = '1';

                // Checkbox + nome filtro
                let savedLabelName = localStorage.getItem('nina_filter_' + f.id) || f.name;
                // 9.x: maniglia ⠿ per trascinare la riga (solo light mono); dark e bias restano fermi
                let grip = (isL && isM)
                    ? `<span class="adp-grip" title="${_adpTxt('ordine_filtri_trascina', 'Trascina per cambiare l\'ordine di acquisizione')}" style="cursor:grab;touch-action:none;user-select:none;color:#777;font-size:1.15em;line-height:1;padding:0 2px;">⠿</span>`
                    : '';
                if (isL && isM) r.dataset.adpFid = f.id;
                let nameCell = isL
                    ? `<div style="display:flex;align-items:center;gap:6px;">${grip}<input type="checkbox" id="${f.id}-check" checked style="transform:scale(1.2);cursor:pointer;" onchange="calcolaTempi()"><label id="${f.id}-label" style="color:#fff;font-weight:bold;font-size:0.9em;cursor:pointer;" onclick="document.getElementById('${f.id}-check').click()">${savedLabelName}</label></div>`
                    : `<div style="display:flex;align-items:center;gap:6px;"><span style="display:inline-block;width:18px;"></span><label id="${f.id}-label" style="color:#aaa;font-size:0.9em;">${savedLabelName}</label></div>`;

                // Cella pose: con lucchetto per i Light, plain per Dark/Bias
                let countCell = isL
                    ? `<div style="display:flex;align-items:center;gap:3px;">
                           <input type="number" id="${f.id}-count" value="${f.dC}" min="0" oninput="calcolaTempi()" style="width:100%!important;text-align:center;padding:3px!important;flex:1;">
                           <span id="${f.id}-count-lock" onclick="toggleLock('${f.id}-count')" title="${t('lock_count')}" data-i18n-title="lock_count" style="cursor:pointer;opacity:0.4;user-select:none;line-height:1;display:inline-flex;align-items:center;" data-locked="0"><svg width="15" height="15" style="vertical-align:middle"><use href="#i-lock-open"/></svg></span>
                       </div>`
                    : `<input type="number" id="${f.id}-count" value="${f.dC}" min="0" oninput="calcolaTempi()" style="width:100%!important;text-align:center;padding:3px!important;">`;

                // Valore default exp: Dark = segue il primo Light, Bias = 0
                // 9.x: gain di dark e bias = gain dei light (sola lettura, vedi _adpSincronizzaGainCalibrazione)
                let defGain = 'Auto';
                let gainLock = (isDk || isBs)
                    ? ` readonly title="${t('gain_calib_linked')}" style="width:100%!important;text-align:center;padding:3px!important;opacity:0.6;cursor:not-allowed;"`
                    : ` style="width:100%!important;text-align:center;padding:3px!important;"`;
                let expInput = isDk
                    ? `<input type="number" id="${f.id}-exp" data-is-dark="1" value="${f.dE}" min="0" oninput="calcolaTempi()" style="width:100%!important;text-align:center;padding:3px!important;">`
                    : isBs
                    ? `<input type="number" id="${f.id}-exp" value="0" min="0" oninput="calcolaTempi()" style="width:100%!important;text-align:center;padding:3px!important;">`
                    : `<div style="display:flex;align-items:center;gap:3px;">
                           <input type="number" id="${f.id}-exp" value="${f.dE}" min="0" oninput="sincronizzaDarkDaLight();calcolaTempi()" style="width:48px!important;text-align:center;padding:3px!important;flex:1;">
                           <span id="${f.id}-lock" onclick="toggleLock('${f.id}')" title="${t('lock_secs')}" data-i18n-title="lock_secs" style="cursor:pointer;opacity:0.4;user-select:none;line-height:1;display:inline-flex;align-items:center;" data-locked="0"><svg width="15" height="15" style="vertical-align:middle"><use href="#i-lock-open"/></svg></span>
                       </div>`;

                // HDR cell: colonna dedicata, nascosta di default in Smart
                let hdrCell = isL
                    ? `<input type="number" id="${f.id}-hdr" value="" placeholder="—" min="0" oninput="calcolaTempi()"
                         style="width:100%!important;text-align:center;padding:3px!important;
                         color:#bb86fc;background:#1a1015;border:1px solid #3a2050;border-radius:3px;
                         display:none;" title="Secondi esposizione breve HDR">`
                    : `<div style="color:#555;text-align:center;display:none;">—</div>`;

                // Dither: solo sui Light
                let ditherCell = isL
                    ? `<div style="display:flex;align-items:center;gap:3px;justify-content:center;"><input type="checkbox" id="${f.id}-dither" checked style="transform:scale(1.1);cursor:pointer;"><input type="number" id="${f.id}-dfreq" value="4" min="1" style="width:32px!important;padding:2px!important;text-align:center;" oninput="calcolaTempi()"></div>`
                    : `<div style="color:#555;text-align:center;">—</div>`;

                r.classList.add('adp-row');
                r.innerHTML =
                    _adpCell('name', '', nameCell) +
                    _adpCell('pose', t('tbl_col_pose'), countCell) +
                    _adpCell('secs', t('tbl_col_secs'), expInput) +
                    _adpCell('gain', t('tbl_col_gain'), `<input type="text" id="${f.id}-gain" value="${defGain}"${gainLock}>`) +
                    _adpCell('off', t('tbl_col_offset'), `<input type="text" id="${f.id}-offset" value="Auto" style="width:100%!important;text-align:center;padding:3px!important;">`) +
                    _adpCell('bin', t('tbl_col_bin'), `<select id="${f.id}-bin" style="width:100%!important;padding:3px!important;">
                        <option value="1">1x1</option><option value="2">2x2</option><option value="3">3x3</option><option value="4">4x4</option>
                    </select>`) +
                    _adpCell(isL ? 'dith' : 'dith adp-empty', t('tbl_col_dither'), ditherCell) +
                    _adpCell('tot', '', `<div class="calc-total" id="${f.id}-tot" style="text-align:right;">0h 0m</div>`);
                c.appendChild(r);
                // ── Riga companion Light HDR ─────────────────────────────────────
                if (isL) {
                    let hdrR = document.createElement('div');
                    hdrR.id = `${f.id}-hdr-row`;
                    hdrR.dataset.smartHdrRow = '1';
                    hdrR.dataset.adpSegue = f.id;        // 9.x: si sposta insieme alla riga del suo filtro
                    hdrR.style.cssText = 'display:none; grid-template-columns: 2fr 0.7fr 0.9fr 0.7fr 0.7fr 0.7fr 1fr 0.9fr; gap:4px; align-items:center; background:#1a0d2e; padding:5px 6px 5px 24px; border-radius:5px; border-left:3px solid #7c4dff; margin-bottom:6px; margin-top:-2px;';
                    hdrR.className = 'adp-row adp-row-hdr';
                    hdrR.innerHTML =
                        _adpCell('name', '', `<div style="display:flex;align-items:center;gap:4px;">
                            <span style="color:#bb86fc;font-size:0.82em;font-weight:bold;">✦ Light HDR</span>
                            <button id="${f.id}-hdr-toggle" onclick="toggleHdrRowSmart('${f.id}')" title="Disattiva HDR" style="background:#3a2050;color:#bb86fc;border:1px solid #7c4dff;border-radius:3px;font-size:0.72em;padding:2px 6px;cursor:pointer;white-space:nowrap;">Disattiva</button>
                            <span class="info-icon" style="font-size:1.0em;margin-left:2px;cursor:help;" onmouseenter="mostraTooltip(this,'info_hdr_row')" onmouseleave="nascondiTooltip()">ℹ️</span>
                        </div>`) +
                        _adpCell('pose', t('tbl_col_pose'), `<div style="display:flex;align-items:center;gap:3px;">
                            <input type="number" id="${f.id}-hdr-count" value="0" min="0" oninput="calcolaTempi()" style="width:100%!important;text-align:center;padding:3px!important;background:#1a0d2e;color:#bb86fc;border:1px solid #3a2050;">
                            <span id="${f.id}-hdr-count-lock" onclick="toggleLock('${f.id}-hdr-count')" title="${t('lock_count_hdr')}" data-i18n-title="lock_count_hdr" style="cursor:pointer;opacity:0.4;user-select:none;line-height:1;display:inline-flex;align-items:center;" data-locked="0"><svg width="15" height="15" style="vertical-align:middle"><use href="#i-lock-open"/></svg></span>
                        </div>`) +
                        _adpCell('secs', t('tbl_col_secs'), `<div style="display:flex;align-items:center;gap:3px;">
                            <input type="number" id="${f.id}-hdr-exp" value="" placeholder="s" min="0" oninput="calcolaTempi()" style="width:48px!important;text-align:center;padding:3px!important;flex:1;color:#bb86fc;background:#1a0d2e;border:1px solid #3a2050;">
                            <span id="${f.id}-hdr-exp-lock" onclick="toggleLock('${f.id}-hdr-exp')" title="${t('lock_secs_hdr')}" data-i18n-title="lock_secs_hdr" style="cursor:pointer;opacity:0.4;user-select:none;line-height:1;display:inline-flex;align-items:center;" data-locked="0"><svg width="15" height="15" style="vertical-align:middle"><use href="#i-lock-open"/></svg></span>
                        </div>`) +
                        _adpCell('gain', t('tbl_col_gain'), `<input type="text" id="${f.id}-hdr-gain" value="Auto" style="width:100%!important;text-align:center;padding:3px!important;background:#1a0d2e;border:1px solid #3a2050;">`) +
                        _adpCell('off', t('tbl_col_offset'), `<input type="text" id="${f.id}-hdr-offset" value="Auto" style="width:100%!important;text-align:center;padding:3px!important;background:#1a0d2e;border:1px solid #3a2050;">`) +
                        _adpCell('bin', t('tbl_col_bin'), `<select id="${f.id}-hdr-bin" style="width:100%!important;padding:3px!important;background:#1a0d2e;border:1px solid #3a2050;">
                            <option value="1">1x1</option><option value="2">2x2</option><option value="3">3x3</option><option value="4">4x4</option>
                        </select>`) +
                        _adpCell('dith', t('tbl_col_dither'), `<div style="display:flex;align-items:center;gap:3px;justify-content:center;">
                            <input type="checkbox" id="${f.id}-hdr-dither" checked style="transform:scale(1.1);cursor:pointer;" onchange="calcolaTempi()">
                            <input type="number" id="${f.id}-hdr-dfreq" value="4" min="1" style="width:32px!important;padding:2px!important;text-align:center;background:#1a0d2e;border:1px solid #3a2050;" oninput="calcolaTempi()">
                        </div>`) +
                        _adpCell('tot', '', `<div class="calc-total" id="${f.id}-hdr-tot" style="text-align:right;color:#bb86fc;">—</div>`);
                    c.appendChild(hdrR);
                }
            });

            // Sincronizza Dark exp = primo Light exp (dinamico)
            sincronizzaDarkExp();
            aggiornaFiltriNina();

            // Propaga il BIN attivo ai nuovi select appena creati
            let _activeBin = document.querySelector('.bin-btn.bin-active');
            if (_activeBin) selezionaBIN(parseInt(_activeBin.dataset.bin));

            // 9.x: il ridisegno (es. selezione di un DSO) non deve perdere gain, offset e
            // frequenza di dither: si rileggono i valori salvati (stesse chiavi di caricaPreferenze).
            // Senza valore salvato resta il predefinito. Poi dark e bias si riallineano al gain dei light.
            (isM ? framesMono : framesColor).forEach(f => {
                ['gain', 'offset', 'dfreq'].forEach(c => {
                    adLoadEl(`${f.id}-${c}`);
                    if (!f.id.includes('dark') && !f.id.includes('bias')) adLoadEl(`${f.id}-hdr-${c}`);
                });
            });
            if (typeof _adpSincronizzaGainCalibrazione === 'function') _adpSincronizzaGainCalibrazione('');
        }

        // ── 9.x: ordine di acquisizione dei filtri — trascinamento delle righe light ──
        // Righe light trascinabili: attributo data-adp-fid (id filtro senza 'pro-').
        // Righe che seguono il loro filtro (HDR): data-adp-segue. Dark e bias non hanno
        // attributi e restano in fondo. Pointer events: stesso codice per mouse e touch.
        // L'ordine è salvato in globals.js (adpSalvaOrdineFiltri) e vale per tutte le griglie.
        const _ADP_GRIGLIE_ORDINE = ['frames-container', 'pro-sequence-grid'];

        function _adpTxt(key, fb) {
            const s = (typeof t === 'function') ? t(key) : key;
            return (s && s !== key) ? s : fb;
        }

        function _adpBlocco(c, r) {
            return [r].concat([...c.querySelectorAll(`:scope > [data-adp-segue="${r.dataset.adpFid}"]`)]);
        }

        // Riordina le righe già presenti secondo l'ordine salvato, senza ridisegnare la
        // griglia: i valori scritti nei campi restano.
        function _adpRiordinaGriglia(c) {
            if (!c) return;
            const righe = [...c.querySelectorAll(':scope > [data-adp-fid]')];
            if (righe.length < 2) return;
            const ultimo = _adpBlocco(c, righe[righe.length - 1]);
            const dopo = ultimo[ultimo.length - 1].nextElementSibling;     // prima riga dopo i light (dark) o null
            const presenti = framesMono.map(f => f.id).filter(id => righe.some(r => r.dataset.adpFid === id));   // ordine predefinito
            adpFiltriOrdinati(presenti).forEach(fid => {
                const r = righe.find(x => x.dataset.adpFid === fid);
                _adpBlocco(c, r).forEach(el => c.insertBefore(el, dopo));
            });
        }

        function adpRipristinaOrdineGriglie() {
            adpRipristinaOrdineFiltri();
            _ADP_GRIGLIE_ORDINE.forEach(id => _adpRiordinaGriglia(document.getElementById(id)));
        }

        (function _adpTrascinaFiltri() {
            let st = null;

            function fine(e) {
                if (!st || (e && e.pointerId !== st.id)) return;
                const { c, r, g, blocco } = st;
                st = null;
                blocco.forEach(el => { el.style.transform = ''; el.style.position = ''; el.style.zIndex = ''; el.style.boxShadow = ''; });
                r.style.outline = '';
                g.style.cursor = 'grab';
                adpSalvaOrdineFiltri([...c.querySelectorAll(':scope > [data-adp-fid]')].map(x => x.dataset.adpFid));
                _ADP_GRIGLIE_ORDINE.forEach(id => {                       // l'altra griglia (Smart/PRO) si allinea
                    const altra = document.getElementById(id);
                    if (altra && altra !== c) _adpRiordinaGriglia(altra);
                });
            }

            document.addEventListener('pointerdown', e => {
                const g = e.target.closest ? e.target.closest('.adp-grip') : null;
                if (!g || st) return;
                const r = g.closest('[data-adp-fid]');
                if (!r || !r.parentElement) return;
                e.preventDefault();
                const c = r.parentElement;
                const blocco = _adpBlocco(c, r);
                st = { c, r, g, blocco, id: e.pointerId, y0: e.clientY, top0: r.getBoundingClientRect().top };
                blocco.forEach(el => { el.style.position = 'relative'; el.style.zIndex = '20'; el.style.boxShadow = '0 4px 14px rgba(0,0,0,0.6)'; });
                r.style.outline = '1px solid #c49a3c';
                g.style.cursor = 'grabbing';
                try { g.setPointerCapture(e.pointerId); } catch (_) {}
            });

            document.addEventListener('pointermove', e => {
                if (!st || e.pointerId !== st.id) return;
                e.preventDefault();
                const { c, r, blocco } = st;
                const altri = [...c.querySelectorAll(':scope > [data-adp-fid]')].filter(x => x !== r);
                if (!altri.length) return;
                // Nuova posizione: prima della prima riga light il cui centro è sotto il puntatore
                let prima = null;
                for (const a of altri) {
                    const rc = a.getBoundingClientRect();
                    if (e.clientY < rc.top + rc.height / 2) { prima = a; break; }
                }
                if (!prima) {                                             // in fondo ai light, prima dei dark
                    const bu = _adpBlocco(c, altri[altri.length - 1]);
                    prima = bu[bu.length - 1].nextElementSibling;
                }
                if (!blocco.includes(prima) && prima !== blocco[blocco.length - 1].nextElementSibling)
                    blocco.forEach(el => c.insertBefore(el, prima));
                // Il blocco segue il puntatore rispetto alla sua nuova posizione naturale
                blocco.forEach(el => { el.style.transform = ''; });
                const dy = st.top0 + (e.clientY - st.y0) - r.getBoundingClientRect().top;
                blocco.forEach(el => { el.style.transform = `translateY(${dy}px)`; });
            });

            document.addEventListener('pointerup', fine);
            document.addEventListener('pointercancel', fine);
        })();

        function sincronizzaDarkExp() {
            let isM = document.getElementById('sensor-type').value === 'mono';
            let firstLightId = isM ? 'm-l' : 'c-light';
            let darkId = isM ? 'm-dark' : 'c-dark';
            let lightExp = document.getElementById(`${firstLightId}-exp`);
            let darkExp  = document.getElementById(`${darkId}-exp`);
            if (!lightExp || !darkExp) return;
            darkExp.value = lightExp.value;
            // Aggancia evento: quando Light cambia, aggiorna Dark
            lightExp.addEventListener('input', () => { darkExp.value = lightExp.value; calcolaTempi(); });
        }

        // Mostra/nasconde le righe companion HDR nella griglia Smart
        function aggiornaRigheHDR(hdrExp) {
            let show = hdrExp > 0;
            let isM = document.getElementById('sensor-type').value === 'mono';
            (isM ? framesMono : framesColor).forEach(f => {
                if (f.id.includes('dark') || f.id.includes('bias')) return;
                let hdrRow = document.getElementById(`${f.id}-hdr-row`);
                if (!hdrRow) return;
                // Se l'utente ha disattivato manualmente questa riga col toggle,
                // la riga resta visibile ma grigia/disabilitata finché non la riattiva.
                if (hdrRow.dataset.hdrUserOff === '1') {
                    hdrRow.style.display = show ? 'grid' : 'none';
                    if (show && typeof _setHdrRowDisabledSmart === 'function') _setHdrRowDisabledSmart(f.id, true);
                    return;
                }
                hdrRow.style.display = show ? 'grid' : 'none';
                if (show && hdrExp > 0) {
                    let expEl = document.getElementById(`${f.id}-hdr-exp`);
                    let expLock = document.getElementById(`${f.id}-hdr-exp-lock`);
                    // Salva il default suggerito per l'oggetto (usato al riattivo del toggle)
                    if (expEl) expEl.dataset.hdrDefault = hdrExp;
                    // Sovrascrivi l'exp col default SOLO se il campo è vuoto e non lockato.
                    // Se l'utente ha già inserito un valore, lo rispettiamo nel ricalcolo.
                    let _userVal = expEl ? (expEl.value || '').trim() : '';
                    if (expEl && (!expLock || !expLock.classList.contains('locked')) && _userVal === '') {
                        expEl.value = hdrExp;
                    }
                }
            });
            calcolaTempi();
            if (typeof aggiornaFiltroOSC === 'function') aggiornaFiltroOSC();
        }

        // ── Toggle HDR per singola riga (Smart) ──────────────────────────────
        // Disattiva/riattiva la riga HDR di UN filtro. Da spenta, generaSequenza
        // la vede come inattiva (display:none) e ridistribuisce il tempo alle
        // pose normali. Da riattivata, ripristina l'esposizione di default
        // suggerita per l'oggetto e ricalcola al successivo "Genera Sequenza".
        function toggleHdrRowSmart(filterId) {
            let row = document.getElementById(`${filterId}-hdr-row`);
            let btn = document.getElementById(`${filterId}-hdr-toggle`);
            if (!row) return;
            let isOff = row.dataset.hdrUserOff === '1';
            if (isOff) {
                // Riattiva
                row.dataset.hdrUserOff = '0';
                _setHdrRowDisabledSmart(filterId, false);
                let expEl = document.getElementById(`${filterId}-hdr-exp`);
                if (expEl) {
                    let _def = parseInt(expEl.dataset.hdrDefault) || 0;
                    let expLock = document.getElementById(`${filterId}-hdr-exp-lock`);
                    if (_def > 0 && (!expLock || !expLock.classList.contains('locked'))) {
                        expEl.value = _def;
                    }
                }
                if (btn) { btn.textContent = 'Disattiva'; btn.title = 'Disattiva HDR'; }
            } else {
                // Disattiva: riga visibile ma grigia e con input bloccati
                row.dataset.hdrUserOff = '1';
                _setHdrRowDisabledSmart(filterId, true);
                let cntEl = document.getElementById(`${filterId}-hdr-count`);
                if (cntEl) cntEl.value = 0;
                if (btn) { btn.textContent = 'Riattiva'; btn.title = 'Riattiva HDR'; }
            }
            calcolaTempi();
        }

        // Applica/rimuove lo stato "disabilitato" (grigio + input non cliccabili)
        // a una riga HDR Smart. Il bottone toggle resta sempre attivo.
        function _setHdrRowDisabledSmart(filterId, disabled) {
            let row = document.getElementById(`${filterId}-hdr-row`);
            if (!row) return;
            row.style.opacity = disabled ? '0.45' : '1';
            // Disabilita/riabilita tutti gli input/select della riga,
            // esclusi il bottone toggle e i lucchetti.
            let ctrls = row.querySelectorAll('input, select');
            ctrls.forEach(el => { el.disabled = disabled; });
            let locks = row.querySelectorAll('[id$="-lock"]');
            locks.forEach(el => { el.style.pointerEvents = disabled ? 'none' : ''; el.style.opacity = disabled ? '0.3' : ''; });
        }

        function sincronizzaDarkDaLight() {
            let isM = document.getElementById('sensor-type').value === 'mono';
            let firstLightId = isM ? 'm-l' : 'c-light';
            let darkId = isM ? 'm-dark' : 'c-dark';
            let lightExp = document.getElementById(`${firstLightId}-exp`);
            let darkExp  = document.getElementById(`${darkId}-exp`);
            if (lightExp && darkExp) darkExp.value = lightExp.value;
        }

        // ── 9.x: dark e bias seguono il gain dei light (Smart: pre='' · PRO: pre='pro-') ──
        // Per la calibrazione dark e bias devono avere lo stesso gain dei light: i loro campi
        // gain sono in sola lettura e copiano quello del primo light attivo (spuntato e con
        // pose > 0), oppure del primo light se nessuno è attivo. Chiamata da: cambio gain di
        // un light, spunta/pose di un filtro (gestore delegato più sotto), avvio dell'app,
        // ridisegno della griglia PRO.
        function _adpSincronizzaGainCalibrazione(pre) {
            pre = pre || '';
            const isM = (document.getElementById('sensor-type') || {}).value === 'mono';
            const luci = isM ? ['m-l', 'm-r', 'm-g', 'm-b', 'm-ha', 'm-oiii', 'm-sii'] : ['c-light'];
            const calib = isM ? ['m-dark', 'm-bias'] : ['c-dark', 'c-bias'];
            let src = null;
            for (const fid of luci) {
                const g = document.getElementById(`${pre}${fid}-gain`);
                if (!g) continue;
                if (!src) src = g;                                            // ripiego: primo light
                const chk = document.getElementById(`${pre}${fid}-check`);    // solo Smart
                const cnt = document.getElementById(`${pre}${fid}-count`);
                const attivo = (!chk || chk.checked) && (!cnt || (parseInt(cnt.value) || 0) > 0);
                if (attivo) { src = g; break; }
            }
            if (!src) return;
            calib.forEach(fid => {
                const el = document.getElementById(`${pre}${fid}-gain`);
                if (!el || el.value === src.value) return;
                el.value = src.value;
                if (typeof adSave === 'function') adSave(el.id, el.value);
            });
        }
        // Avvio: dopo caricaPreferenze (DOMContentLoaded) riallinea eventuali valori salvati
        // dalle versioni precedenti (es. bias a gain 0), non più modificabili a mano.
        window.addEventListener('load', function() {
            try { _adpSincronizzaGainCalibrazione(''); _adpSincronizzaGainCalibrazione('pro-'); } catch (e) {}
        });

        function aggiornaAI() {
            if(!targetSelezionato) return;
            let panel = document.getElementById('ai-advisor-panel'); if(!panel) return;
            panel.style.display = 'block';

            let nameID = targetSelezionato.id || targetSelezionato.name;
            let tipoNomeReport = document.getElementById('stat-type').innerText;

            // 1. RILEVAMENTO CATEGORIA (identico a generaSequenzaOttimale e fov.js)
            let _objNameAI = (targetSelezionato.name || '').toUpperCase();
            let _nAI = _objNameAI.replace(/\s+/g, '');
            let _tLowAI = targetSelezionato.type ? targetSelezionato.type.toLowerCase() : '';
            let _catAI = null;
            if (_nAI.startsWith('SH2') || _objNameAI.startsWith('SH 2-')) _catAI = 'sh2';
            else if (_nAI.startsWith('LBN')) _catAI = 'lbn';
            else if (_nAI.startsWith('LDN')) _catAI = 'ldn';
            else if (_nAI.startsWith('VDB')) _catAI = 'vdb';
            else if (_tLowAI.includes('supernova') || _tLowAI.includes('snr')) _catAI = 'snr';
            else if (_tLowAI.includes('planetari') || _tLowAI.includes('planetary')) _catAI = 'planetaria';
            else if (_tLowAI.includes('galassi') || _tLowAI.includes('galaxy')) _catAI = 'galassia';
            else if (_tLowAI.includes('globulare') || _tLowAI.includes('globular')) _catAI = 'globulare';
            else if (_tLowAI.includes('aperto') || _tLowAI.includes('open cluster')) _catAI = 'aperto';
            else if (_tLowAI.includes('h ii') || _tLowAI.includes('emissio') || _tLowAI.includes('emission')) _catAI = 'hii';
            else if (_tLowAI.includes('riflessione') || _tLowAI.includes('reflection')) _catAI = 'vdb';
            else if (_tLowAI.includes('oscura') || _tLowAI.includes('dark')) _catAI = 'ldn';

            // Emissione = categoria che non beneficia del moltiplicatore narrowband
            let isEmission = ['sh2','lbn','hii','snr','planetaria'].includes(_catAI);

            // Tabella bH per categoria — valori calibrati sui consigli tattici
            const _catBhMap = {
                sh2: 12, lbn: 8, ldn: 20, vdb: 6, snr: 10,
                hii: 6, galassia: 4, planetaria: 1, globulare: 1, aperto: 0.5
            };

            // 2. TEMPI BASE
            let bH = 4; // Default categoria sconosciuta
            let _catUnknown = (_catAI === null);

            if (dsoVIP[nameID]) {
                bH = dsoVIP[nameID].hours;
                tipoNomeReport = tipoNomeReport + ' (VIP)';
            } else if (_catAI !== null) {
                bH = _catBhMap[_catAI];
            }

            // 3. COMPENSAZIONE MAGNITUDINE (+1h / -1h per punto, base 6.0)
            let mVal = 6.0;
            if (targetSelezionato.mag && targetSelezionato.mag !== "N/D" && targetSelezionato.mag !== "--") {
                let mMatch = targetSelezionato.mag.toString().match(/([+\-]?\d+\.?\d*)/);
                if (mMatch) mVal = parseFloat(mMatch[1]);
            }
            let magAdjustment = (mVal - 6.0);
            let subT = Math.max(0.5, bH + magAdjustment);

            // 3. RAPPORTO FOCALE DELL'UTENTE
            let fL = getFocalEffettiva ? getFocalEffettiva() : (parseFloat(document.getElementById('focal-length').value)||400);
            let ap = parseFloat(document.getElementById('aperture').value)||72;
            let fR = fL / ap;
            let fFact = Math.pow(fR / 4.0, 2);

            // 4. MOLTIPLICATORE NARROWBAND 
            let isM = document.getElementById('sensor-type').value === 'mono';
            let doingN = false;
            if(isM) {
                let checkHa = document.getElementById('m-ha-check');
                let checkO3 = document.getElementById('m-oiii-check');
                let checkS2 = document.getElementById('m-sii-check');
                if ((checkHa && checkHa.checked) || (checkO3 && checkO3.checked) || (checkS2 && checkS2.checked)) { doingN = true; }
            }
            // Filtro OSC dual/quad-band
            let filterOscType = (document.getElementById('filter-osc-type')||{value:'none'}).value;
            let doingOscNB = !isM && (filterOscType === 'dual' || filterOscType === 'quad');
            let doingOIIISII = doingOscNB && isOIIISIIFilter();
            // Filtro OSC antinquinamento a banda larga (L-QEF, L-Pro, IDAS, Antlia): non è narrowband
            let doingOscLP = !isM && filterOscType === 'lp';
            let sFact = ((doingN || doingOscNB) && !isEmission) ? 2.0 : 1.0;   // A19: anche filtri OSC dual/quad-band stretti

            // 5. INQUINAMENTO LUNARE EFFETTIVO
            // Per oggi: legge val-luna aggiornato da weather.js in tempo reale.
            // Per date future: calcola direttamente con SunCalc (deterministico).
            let inqLuna = 0;
            if (!isSessionDateToday() && typeof SunCalc !== 'undefined') {
                let _sd = getSessionDate();
                let _atS = SunCalc.getTimes(_sd, latCorrente, lonCorrente);
                let _nS  = _atS.night || _atS.dusk;
                let _sdNext = new Date(_sd.getTime() + 86400000);
                let _atE = SunCalc.getTimes(_sdNext, latCorrente, lonCorrente);
                let _nE  = _atE.nightEnd || _atE.dawn || _atE.sunrise;
                let _mFase = SunCalc.getMoonIllumination(_sd);
                let _lunaSum = 0, _lunaCount = 0;
                if (_nS && _nE && _nS < _nE) {
                    let _cur = new Date(_nS.getTime());
                    while (_cur <= _nE) {
                        let _mPos = SunCalc.getMoonPosition(_cur, latCorrente, lonCorrente);
                        if (_mPos.altitude > 0) _lunaSum += _mFase.fraction * Math.sin(_mPos.altitude);
                        _lunaCount++;
                        _cur = new Date(_cur.getTime() + 1800000);
                    }
                }
                inqLuna = _lunaCount > 0 ? Math.max(0, Math.round((_lunaSum / _lunaCount) * 100)) : 0;
            } else {
                let lunaEl = document.getElementById('val-luna');
                inqLuna = lunaEl ? (parseInt(lunaEl.innerText) || 0) : 0;
            }
            let mFact = 1.0;
            if(!(doingN || doingOscNB)) {   // A19: anche filtri OSC dual/quad-band stretti
                if(inqLuna > 30 && inqLuna <= 70) mFact = 1.5;
                else if(inqLuna > 70) mFact = 2.0;
            }

            // 6. PENALITÀ INQUINAMENTO LUMINOSO (Bortle)
            // Calibrazione: bH è espresso per Bortle 5 (suburbano, default).
            // Per Bortle < 5 si riduce il tempo, per Bortle > 5 si aumenta progressivamente.
            // Per target a emissione (sh2, snr, hii…) con narrowband attivo la penalità è attenuata
            // perché Ha/OIII isolano le righe spettrali scavalcando buona parte del fondo cielo.
            let bortle = parseInt((document.getElementById('bortle-class')||{}).value||5);
            const _lpFactBB = {1:0.6, 2:0.7, 3:0.85, 4:0.95, 5:1.0, 6:1.4, 7:1.9, 8:2.5, 9:3.0};
            const _lpFactNB = {1:0.6, 2:0.7, 3:0.85, 4:0.95, 5:1.0, 6:1.1, 7:1.3, 8:1.5, 9:1.8};
            // Antinquinamento a banda larga: via di mezzo (stima empirica; guadagno reale minore con i LED)
            const _lpFactLP = {1:0.6, 2:0.7, 3:0.85, 4:0.95, 5:1.0, 6:1.25, 7:1.6, 8:2.0, 9:2.4};
            // narrowband attivo = mono con filtri NB OPPURE OSC con filtro dual/quad-band
            let usingNarrowband = doingN || doingOscNB;
            // Con filtro OSC dual/quad il comportamento Bortle è sempre narrowband
            let lpFact = (usingNarrowband) ? (_lpFactNB[bortle]||1.0) : doingOscLP ? (_lpFactLP[bortle]||1.0) : (_lpFactBB[bortle]||1.0);
            let lpApplied = (bortle !== 5); // flag per il messaggio

            // 7. FATTORE SENSORE (correzione Bayer + QE)
            let _sp = getSensorParams();
            let _qeFact = 0.80 / (_sp.qe || 0.80);
            let _bayerFact = 1.00;
            let _sensorNote = '';
            if (isM) {
                let _lCount  = parseInt((document.getElementById('m-l-count')  ||{}).value) || 0;
                let _haCount = parseInt((document.getElementById('m-ha-count') ||{}).value) || 0;
                let _o3Count = parseInt((document.getElementById('m-oiii-count')||{}).value) || 0;
                let _s2Count = parseInt((document.getElementById('m-sii-count') ||{}).value) || 0;
                let _rCount  = parseInt((document.getElementById('m-r-count')  ||{}).value) || 0;
                let _gCount  = parseInt((document.getElementById('m-g-count')  ||{}).value) || 0;
                let _bCount  = parseInt((document.getElementById('m-b-count')  ||{}).value) || 0;
                let _hasNB   = (_haCount > 0 || _o3Count > 0 || _s2Count > 0);
                let _hasRGB  = (_rCount  > 0 || _gCount  > 0 || _bCount  > 0);
                if (_lCount > 0 || (_hasNB && !_hasRGB)) {
                    _bayerFact = 0.75;
                    _sensorNote = 'mono-lrgb';
                } else {
                    _bayerFact = 0.85;
                    _sensorNote = 'mono-rgb';
                }
            } else {
                if (doingOscNB) {
                    _bayerFact = 1.15;
                    _sensorNote = 'osc-nb';
                } else {
                    _bayerFact = 1.00;
                    _sensorNote = 'osc';
                }
            }
            let sensorFact = _bayerFact * _qeFact;

            // 8. CALCOLO FINALE
            let totId = subT * sFact * mFact * lpFact * fFact * sensorFact;
            let isMosaic = document.getElementById('capture-mode').value === 'mosaic';
            let panels = 1;
            if (isMosaic) {
                panels = (parseInt(document.getElementById('mosaic-x').value)||1) * (parseInt(document.getElementById('mosaic-y').value)||1);
                totId *= panels;
            }

            // Soglie sconsiglio: oltre questi valori il progetto è fuori portata per una pianificazione normale
            const _sogliaBB = 50;  // ore — target broadband
            const _sogliaNB = 70;  // ore — target narrowband/emissione con filtro
            let totIdSenzaLP = subT * sFact * mFact * fFact; // stima senza penalità Bortle (per confronto)
            let isImpraticabile = false;
            // Sconsiglio se ANCHE con narrowband si supera la soglia, OPPURE se broadband supera soglia BB
            if (!isEmission && totId > _sogliaBB) isImpraticabile = true;
            if (isEmission && !usingNarrowband && totId > _sogliaBB) isImpraticabile = true;
            if (isEmission && usingNarrowband && totId > _sogliaNB) isImpraticabile = true;

            // Stima "con filtro narrowband consigliato" (per il messaggio quando NB non è attivo)
            let totIdConNB = (isEmission && !usingNarrowband)
                ? subT * sFact * mFact * (_lpFactNB[bortle]||1.0) * fFact
                : null;
            let nbSogliaSuperata = totIdConNB !== null && totIdConNB > _sogliaNB;

            oreNecessarieGlobali = isImpraticabile ? 9999 : totId;

            // 7. TEMPO DISPONIBILE STANOTTE
            let tS = document.getElementById('time-start').value, tE = document.getElementById('time-end').value, aS = 0;
            if(tS && tE && tS !== tE) { 
                let dS = new Date(`1970-01-01T${tS}:00`), dE = new Date(`1970-01-01T${tE}:00`); 
                if (dE <= dS) dE.setDate(dE.getDate() + 1); 
                aS = (dE - dS) / 3600000; 
            }

            // 8. RENDER DEL REPORT GIUSTIFICATIVO MULTI-NOTTE
            let html = `<h4 style="margin:0 0 10px 0; color:#ffaa00; border-bottom:1px solid #333; padding-bottom:5px; display:flex; align-items:center; justify-content:space-between;"><span style="display:inline-flex;align-items:center;gap:8px;"><svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -4" /><path d="M12 2v2" /><path d="M9 12v9" /><path d="M15 12v9" /><path d="M5 16l4 -2" /><path d="M15 14l4 2" /><path d="M9 18h6" /><path d="M10 8v.01" /><path d="M14 8v.01" /></svg>${t("ai_strat_title")}</span> <span class="info-icon" style="font-size: 0.9em; font-weight:normal;" onmouseenter="mostraTooltip(this, 'info_strat_analysis')" onmouseleave="nascondiTooltip()">ℹ️</span></h4>`;

            // Avviso categoria sconosciuta
            if (_catUnknown && !dsoVIP[nameID]) {
                let _unkMsg = lang === 'it'
                    ? `<div style="margin-bottom:12px; padding:10px; background:rgba(255,170,0,0.08); border-left:3px solid #ffaa00; border-radius:4px; font-size:0.88em; color:#ccc; line-height:1.5;">`
                    + `<span class='adp-icon'><svg width='14' height='14' style='vertical-align:middle'><use href='#i-alert'/></svg></span> <b>Tipo oggetto non riconosciuto.</b> La stima delle ore di integrazione potrebbe non essere accurata.<br>`
                    + `In astrofotografia, raramente meno di <b>4 ore</b> producono risultati soddisfacenti — pianifica di conseguenza.</div>`
                    : lang === 'en'
                    ? `<div style="margin-bottom:12px; padding:10px; background:rgba(255,170,0,0.08); border-left:3px solid #ffaa00; border-radius:4px; font-size:0.88em; color:#ccc; line-height:1.5;">`
                    + `<span class='adp-icon'><svg width='14' height='14' style='vertical-align:middle'><use href='#i-alert'/></svg></span> <b>Object type not recognised.</b> The integration time estimate may not be accurate.<br>`
                    + `In astrophotography, less than <b>4 hours</b> rarely produces satisfying results — plan accordingly.</div>`
                    : lang === 'es'
                    ? `<div style="margin-bottom:12px; padding:10px; background:rgba(255,170,0,0.08); border-left:3px solid #ffaa00; border-radius:4px; font-size:0.88em; color:#ccc; line-height:1.5;">`
                    + `<span class='adp-icon'><svg width='14' height='14' style='vertical-align:middle'><use href='#i-alert'/></svg></span> <b>Tipo de objeto no reconocido.</b> La estimación del tiempo de integración puede no ser precisa.<br>`
                    + `En astrofotografía, menos de <b>4 horas</b> raramente produce resultados satisfactorios.</div>`
                    : `<div style="margin-bottom:12px; padding:10px; background:rgba(255,170,0,0.08); border-left:3px solid #ffaa00; border-radius:4px; font-size:0.88em; color:#ccc; line-height:1.5;">`
                    + `<span class='adp-icon'><svg width='14' height='14' style='vertical-align:middle'><use href='#i-alert'/></svg></span> <b>未识别目标类型。</b>积分时间估算可能不准确。<br>`
                    + `天文摄影中，少于 <b>4小时</b> 很少能产生令人满意的结果。</div>`;
                html += _unkMsg;
            }

            // Classificazione target — usata sia nel ramo temporale che nei consigli comuni
            let isEmissionTarget = ['sh2','lbn','snr','hii','planetaria'].includes(_catAI);
            let isBroadbandTarget = ['galassia','vdb','ldn','aperto','globulare'].includes(_catAI);

            // ── Costruzione reason (sempre visibile) ──────────────────
            let reason = "";
            if (!isImpraticabile) {
                if(lang === 'it') {
                    reason = `Trattandosi di <b>${tipoNomeReport}</b> di magnitudine <b>${mVal.toFixed(1)}</b> ripresa a <b>f/${fR.toFixed(1)}</b>`;
                    if (isMosaic && panels > 1) reason += ` divisa in <b>${panels} pannelli</b> (Mosaico)`;
                    reason += `, l'algoritmo stima necessarie <b style="color:#ffaa00;">${totId.toFixed(1)} ore</b> di integrazione.`;
                    if(sFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* È applicata una penalità 2x perché stai usando filtri Narrow su un target a banda larga.</i>`;
                    if(mFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* È applicata una penalità per forte inquinamento lunare.</i>`;
                    if(lpApplied && lpFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* È applicata una penalità per inquinamento luminoso (Bortle ${bortle}).</i>`;
                    if(lpApplied && lpFact < 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* Applicato un bonus cielo buio (Bortle ${bortle}) — meno integrazione necessaria.</i>`;
                    if(totIdConNB !== null && !nbSogliaSuperata && !doingOscNB)
                        reason += ` <br><i style="color:#bb86fc; font-size: 0.9em;">💡 Con filtro Ha/OIII narrowband il tempo stimato scenderebbe a <b>${totIdConNB.toFixed(1)} ore</b>.</i>`;
                    if(doingOscNB && !isEmission)
                        reason += ` <br><i style="color:#ff9944; font-size: 0.9em;">⚠️ Il filtro narrowband (dual/quad-band) non è adatto a questo tipo di target (${tipoNomeReport}): blocca la luce broadband riducendo drasticamente il segnale. Rimuovi il filtro o scegli una nebulosa a emissione.</i>`;
                    if(doingOscNB && isEmission)
                        reason += ` <br><i style="color:#44ccaa; font-size: 0.9em;">✅ Filtro dual/quad-band attivo: penalità Bortle ridotta per target a emissione.</i>`;
                    if(doingOscLP && bortle > 5)
                        reason += ` <br><i style="color:#44ccaa; font-size: 0.9em;">✅ Filtro antinquinamento a banda larga attivo: penalità Bortle ridotta (stima empirica, guadagno minore con lampioni LED).</i>`;
                    if(_sensorNote === 'mono-lrgb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Correttivo sensore mono (LRGB/NB): −25% integrazione vs OSC (fattore ${sensorFact.toFixed(2)}).</i>`;
                    else if(_sensorNote === 'mono-rgb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Correttivo sensore mono (solo RGB): −15% integrazione vs OSC (fattore ${sensorFact.toFixed(2)}).</i>`;
                    else if(_sensorNote === 'osc-nb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Correttivo sensore OSC con filtro NB: +15% integrazione per perdita Bayer (fattore ${sensorFact.toFixed(2)}).</i>`;
                    else if(_qeFact !== 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Correttivo QE sensore applicato (fattore ${sensorFact.toFixed(2)}).</i>`;
                } else if(lang === 'en') {
                    reason = `Being a <b>${tipoNomeReport}</b> of magnitude <b>${mVal.toFixed(1)}</b> shot at <b>f/${fR.toFixed(1)}</b>`;
                    if (isMosaic && panels > 1) reason += ` split in <b>${panels} panels</b> (Mosaic)`;
                    reason += `, the algorithm estimates <b style="color:#ffaa00;">${totId.toFixed(1)} hours</b> of total integration.`;
                    if(sFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* A 2x penalty is applied for using Narrowband filters on a Broadband target.</i>`;
                    if(mFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* A penalty for heavy lunar light pollution is applied.</i>`;
                    if(lpApplied && lpFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* A light pollution penalty is applied (Bortle ${bortle}).</i>`;
                    if(lpApplied && lpFact < 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* A dark sky bonus is applied (Bortle ${bortle}) — less integration needed.</i>`;
                    if(totIdConNB !== null && !nbSogliaSuperata && !doingOscNB)
                        reason += ` <br><i style="color:#bb86fc; font-size: 0.9em;">💡 With a Ha/OIII narrowband filter the estimated time would drop to <b>${totIdConNB.toFixed(1)} hours</b>.</i>`;
                    if(doingOscNB && !isEmission)
                        reason += ` <br><i style="color:#ff9944; font-size: 0.9em;">⚠️ The narrowband (dual/quad-band) filter is not suitable for this target type (${tipoNomeReport}): it blocks broadband light, drastically reducing signal. Remove the filter or choose an emission nebula.</i>`;
                    if(doingOscNB && isEmission)
                        reason += ` <br><i style="color:#44ccaa; font-size: 0.9em;">✅ Dual/quad-band filter active: reduced Bortle penalty for emission target.</i>`;
                    if(doingOscLP && bortle > 5)
                        reason += ` <br><i style="color:#44ccaa; font-size: 0.9em;">✅ Broadband light pollution filter active: reduced Bortle penalty (empirical estimate, smaller gain with LED lighting).</i>`;
                    if(_sensorNote === 'mono-lrgb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Mono sensor correction (LRGB/NB): −25% integration vs OSC (factor ${sensorFact.toFixed(2)}).</i>`;
                    else if(_sensorNote === 'mono-rgb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Mono sensor correction (RGB only): −15% integration vs OSC (factor ${sensorFact.toFixed(2)}).</i>`;
                    else if(_sensorNote === 'osc-nb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 OSC sensor correction with NB filter: +15% integration for Bayer loss (factor ${sensorFact.toFixed(2)}).</i>`;
                    else if(_qeFact !== 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Sensor QE correction applied (factor ${sensorFact.toFixed(2)}).</i>`;
                } else if(lang === 'es') {
                    reason = `Tratándose de <b>${tipoNomeReport}</b> de magnitud <b>${mVal.toFixed(1)}</b> capturada a <b>f/${fR.toFixed(1)}</b>`;
                    if (isMosaic && panels > 1) reason += ` dividida en <b>${panels} paneles</b> (Mosaico)`;
                    reason += `, el algoritmo estima necesarias <b style="color:#ffaa00;">${totId.toFixed(1)} horas</b> de integración total.`;
                    if(sFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* Se aplica una penalización 2x por usar filtros Narrowband en un objetivo de banda ancha.</i>`;
                    if(mFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* Se aplica una penalización por fuerte contaminación lumínica lunar.</i>`;
                    if(lpApplied && lpFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* Se aplica una penalización por contaminación lumínica (Bortle ${bortle}).</i>`;
                    if(lpApplied && lpFact < 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* Se aplica un bono de cielo oscuro (Bortle ${bortle}) — menos integración necesaria.</i>`;
                    if(totIdConNB !== null && !nbSogliaSuperata && !doingOscNB)
                        reason += ` <br><i style="color:#bb86fc; font-size: 0.9em;">💡 Con filtro narrowband Ha/OIII el tiempo estimado bajaría a <b>${totIdConNB.toFixed(1)} horas</b>.</i>`;
                    if(doingOscNB && !isEmission)
                        reason += ` <br><i style="color:#ff9944; font-size: 0.9em;">⚠️ El filtro narrowband (dual/quad-band) no es adecuado para este tipo de objetivo (${tipoNomeReport}). Quita el filtro o elige una nebulosa de emisión.</i>`;
                    if(doingOscNB && isEmission)
                        reason += ` <br><i style="color:#44ccaa; font-size: 0.9em;">✅ Filtro dual/quad-band activo: penalización Bortle reducida.</i>`;
                    if(doingOscLP && bortle > 5)
                        reason += ` <br><i style="color:#44ccaa; font-size: 0.9em;">✅ Filtro anticontaminación de banda ancha activo: penalización Bortle reducida (estimación empírica, menor ganancia con farolas LED).</i>`;
                    if(_sensorNote === 'mono-lrgb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Corrección sensor mono (LRGB/NB): −25% integración vs OSC (factor ${sensorFact.toFixed(2)}).</i>`;
                    else if(_sensorNote === 'mono-rgb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Corrección sensor mono (solo RGB): −15% integración vs OSC (factor ${sensorFact.toFixed(2)}).</i>`;
                    else if(_sensorNote === 'osc-nb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Corrección sensor OSC con filtro NB: +15% integración por pérdida Bayer (factor ${sensorFact.toFixed(2)}).</i>`;
                    else if(_qeFact !== 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 Corrección QE de sensor aplicada (factor ${sensorFact.toFixed(2)}).</i>`;
                } else {
                    reason = `作为星等 <b>${mVal.toFixed(1)}</b> 的 <b>${tipoNomeReport}</b>，在 <b>f/${fR.toFixed(1)}</b> 下拍摄`;
                    if (isMosaic && panels > 1) reason += `，分为 <b>${panels} 个面板</b> (拼接)`;
                    reason += `，算法估计需要 <b style="color:#ffaa00;">${totId.toFixed(1)} 小时</b> 的总曝光。`;
                    if(sFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* 对宽带目标使用窄带滤镜，计算 2x 惩罚时间。</i>`;
                    if(mFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* 已应用强月光污染惩罚。</i>`;
                    if(lpApplied && lpFact > 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* 已应用光污染惩罚（博特尔 ${bortle}）。</i>`;
                    if(lpApplied && lpFact < 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">* 已应用暗天空奖励（博特尔 ${bortle}）——所需积分时间更少。</i>`;
                    if(totIdConNB !== null && !nbSogliaSuperata && !doingOscNB)
                        reason += ` <br><i style="color:#bb86fc; font-size: 0.9em;">💡 使用Ha/OIII窄带滤镜，估计时间将降至 <b>${totIdConNB.toFixed(1)} 小时</b>。</i>`;
                    if(doingOscNB && !isEmission)
                        reason += ` <br><i style="color:#ff9944; font-size: 0.9em;">⚠️ 双/四波段滤镜不适合此目标（${tipoNomeReport}）。请移除滤镜或选择发射星云。</i>`;
                    if(doingOscNB && isEmission)
                        reason += ` <br><i style="color:#44ccaa; font-size: 0.9em;">✅ 双/四波段滤镜已启用：博特尔惩罚已降低。</i>`;
                    if(doingOscLP && bortle > 5)
                        reason += ` <br><i style="color:#44ccaa; font-size: 0.9em;">✅ 宽带抗光害滤镜已启用：博特尔惩罚降低（经验估算，LED 照明下增益较小）。</i>`;
                    if(_sensorNote === 'mono-lrgb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 单色传感器校正（LRGB/NB）：比OSC减少25%积分时间（系数 ${sensorFact.toFixed(2)}）。</i>`;
                    else if(_sensorNote === 'mono-rgb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 单色传感器校正（仅RGB）：比OSC减少15%积分时间（系数 ${sensorFact.toFixed(2)}）。</i>`;
                    else if(_sensorNote === 'osc-nb') reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 OSC+NB滤镜传感器校正：拜耳损失+15%积分时间（系数 ${sensorFact.toFixed(2)}）。</i>`;
                    else if(_qeFact !== 1.0) reason += ` <br><i style="color:#aaa; font-size: 0.9em;">🔭 已应用传感器QE校正（系数 ${sensorFact.toFixed(2)}）。</i>`;
                }
                html += `<div style="font-size:0.9em; line-height:1.5; color:#ddd; margin-bottom:10px;">${reason}</div>`;
            }

            // ── Esito temporale + impraticabile (sempre dopo reason) ──────
            if (aS < totId * 0.9 || isImpraticabile) {
                if (isImpraticabile) {
                    let impMsg = "";
                    if (lang === 'it') {
                        impMsg = `<div style="padding:10px 12px; background:rgba(255,60,60,0.10); border-left:3px solid #ff4444; border-radius:4px; font-size:0.9em; color:#ffcccc; line-height:1.6; margin-bottom:10px;">`;
                        impMsg += `<span class='adp-icon'><svg width='14' height='14' style='vertical-align:middle'><use href='#i-ban'/></svg></span> <b>Progetto non consigliato nelle condizioni attuali.</b><br>`;
                        if (!isEmission && bortle >= 8) impMsg += `Un target a banda larga (${tipoNomeReport}) da Bortle ${bortle} richiede un tempo stimato superiore a ${_sogliaBB}h. <b>Considera un sito più buio o scegli una nebulosa a emissione con filtro narrowband.</b>`;
                        else if (isEmission && !usingNarrowband && bortle >= 6) impMsg += `Il target (${tipoNomeReport}) da Bortle ${bortle} senza filtro narrowband richiederebbe oltre ${_sogliaBB}h. <b>Con filtro Ha/OIII dual-band il tempo scenderebbe a ${totIdConNB!==null?totIdConNB.toFixed(1):'?'} ore</b>.<br>Senza filtro si sconsiglia di procedere.`;
                        else impMsg += `Anche con filtro narrowband, questo target da Bortle ${bortle} richiederebbe oltre ${_sogliaNB}h — un progetto di stagione intera.`;
                        impMsg += `</div>`;
                    } else if (lang === 'en') {
                        impMsg = `<div style="padding:10px 12px; background:rgba(255,60,60,0.10); border-left:3px solid #ff4444; border-radius:4px; font-size:0.9em; color:#ffcccc; line-height:1.6; margin-bottom:10px;">`;
                        impMsg += `<span class='adp-icon'><svg width='14' height='14' style='vertical-align:middle'><use href='#i-ban'/></svg></span> <b>Project not recommended under current conditions.</b><br>`;
                        if (!isEmission && bortle >= 8) impMsg += `A broadband target (${tipoNomeReport}) from Bortle ${bortle} requires estimated integration above ${_sogliaBB}h. <b>Consider a darker site or switch to an emission nebula with a narrowband filter.</b>`;
                        else if (isEmission && !usingNarrowband && bortle >= 6) impMsg += `This target (${tipoNomeReport}) from Bortle ${bortle} without a narrowband filter would require over ${_sogliaBB}h. <b>With a Ha/OIII dual-band filter the time drops to ${totIdConNB!==null?totIdConNB.toFixed(1):'?'} hours</b>.<br>Without a filter, proceeding is not recommended.`;
                        else impMsg += `Even with a narrowband filter, this target from Bortle ${bortle} would require over ${_sogliaNB}h — a full-season project.`;
                        impMsg += `</div>`;
                    } else if (lang === 'es') {
                        impMsg = `<div style="padding:10px 12px; background:rgba(255,60,60,0.10); border-left:3px solid #ff4444; border-radius:4px; font-size:0.9em; color:#ffcccc; line-height:1.6; margin-bottom:10px;">`;
                        impMsg += `<span class='adp-icon'><svg width='14' height='14' style='vertical-align:middle'><use href='#i-ban'/></svg></span> <b>Proyecto no recomendado en las condiciones actuales.</b><br>`;
                        if (!isEmission && bortle >= 8) impMsg += `Un objetivo broadband (${tipoNomeReport}) desde Bortle ${bortle} requiere una integración estimada superior a ${_sogliaBB}h. <b>Considera un lugar más oscuro o cambia a una nebulosa de emisión con filtro narrowband.</b>`;
                        else if (isEmission && !usingNarrowband && bortle >= 6) impMsg += `Este objetivo (${tipoNomeReport}) desde Bortle ${bortle} sin filtro narrowband requeriría más de ${_sogliaBB}h. <b>Con filtro Ha/OIII dual-band el tiempo bajaría a ${totIdConNB!==null?totIdConNB.toFixed(1):'?'} horas</b>.`;
                        else impMsg += `Incluso con filtro narrowband, este objetivo desde Bortle ${bortle} requeriría más de ${_sogliaNB}h — un proyecto de toda la temporada.`;
                        impMsg += `</div>`;
                    } else {
                        impMsg = `<div style="padding:10px 12px; background:rgba(255,60,60,0.10); border-left:3px solid #ff4444; border-radius:4px; font-size:0.9em; color:#ffcccc; line-height:1.6; margin-bottom:10px;">`;
                        impMsg += `<span class='adp-icon'><svg width='14' height='14' style='vertical-align:middle'><use href='#i-ban'/></svg></span> <b>当前条件下不建议此项目。</b><br>`;
                        if (!isEmission && bortle >= 8) impMsg += `博特尔${bortle}下的宽带目标（${tipoNomeReport}）估计需要超过${_sogliaBB}小时。<b>建议选择更暗的地点或改拍发射星云。</b>`;
                        else if (isEmission && !usingNarrowband && bortle >= 6) impMsg += `此目标（${tipoNomeReport}）不使用窄带滤镜将需要超过${_sogliaBB}小时。<b>使用Ha/OIII双波段滤镜时间降至${totIdConNB!==null?totIdConNB.toFixed(1):'?'}小时</b>。`;
                        else impMsg += `即使使用窄带滤镜，此目标在博特尔${bortle}下也需要超过${_sogliaNB}小时——整季项目。`;
                        impMsg += `</div>`;
                    }
                    html += impMsg;
                } else {
                    // Tempo insufficiente ma praticabile
                    const _nightLbl = sessionDateLabel(lang);
                const _timeMsg = lang==='it' ? `<div style="margin-top:8px; padding:8px 12px; background:rgba(255,80,80,0.08); border-left:3px solid #ff4444; border-radius:4px; font-size:0.88em; color:#ffaaaa;">⏱ Il tempo utile ${_nightLbl} (> 30° sull'orizzonte) è di <b>${aS.toFixed(1)} ore</b> ed è insufficiente per completare l'integrazione stimata di <b>${totId.toFixed(1)} ore</b>.</div>`
                                   : lang==='en' ? `<div style="margin-top:8px; padding:8px 12px; background:rgba(255,80,80,0.08); border-left:3px solid #ff4444; border-radius:4px; font-size:0.88em; color:#ffaaaa;">⏱ Useful time ${_nightLbl} (> 30° altitude) is <b>${aS.toFixed(1)} h</b>, insufficient to complete the estimated <b>${totId.toFixed(1)} h</b> integration.</div>`
                                   : lang==='es' ? `<div style="margin-top:8px; padding:8px 12px; background:rgba(255,80,80,0.08); border-left:3px solid #ff4444; border-radius:4px; font-size:0.88em; color:#ffaaaa;">⏱ El tiempo útil ${_nightLbl} (> 30° sobre el horizonte) es de <b>${aS.toFixed(1)} h</b>, insuficiente para completar la integración estimada de <b>${totId.toFixed(1)} h</b>.</div>`
                                   :               `<div style="margin-top:8px; padding:8px 12px; background:rgba(255,80,80,0.08); border-left:3px solid #ff4444; border-radius:4px; font-size:0.88em; color:#ffaaaa;">⏱ ${_nightLbl}可用时间（> 30°）仅 <b>${aS.toFixed(1)} 小时</b>，不足以完成估计的 <b>${totId.toFixed(1)} 小时</b>积分。</div>`;
                    html += _timeMsg.replace('<div ', '<div data-rpt-skip="1" '); // escluso dal report HTML (30/11/2026)
                    html += `<button class="btn-a-secondary btn-a-red" style="width:100%; padding:11px; font-size:1em; margin-top:10px;" onclick="apriMultiNight('smart')"><svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" style="display:inline-block;vertical-align:middle;flex-shrink:0;"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M11 21h-5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v3.5" /><path d="M16 3v4" /><path d="M8 3v4" /><path d="M4 11h11" /><path d="M17.8 20.817l-2.172 1.138a.392 .392 0 0 1 -.568 -.41l.415 -2.411l-1.757 -1.707a.389 .389 0 0 1 .217 -.665l2.428 -.352l1.086 -2.193a.392 .392 0 0 1 .702 0l1.086 2.193l2.428 .352a.39 .39 0 0 1 .217 .665l-1.757 1.707l.414 2.41a.39 .39 0 0 1 -.567 .411l-2.172 -1.138" /></svg> ${t("ai_plan_btn")}</button>`;
                }
            } else {
                const _nightLbl2 = sessionDateLabel(lang);
                const _okMsg = lang==='it' ? `Il tempo a disposizione ${_nightLbl2} sopra i 30° è sufficiente a completare l'integrazione consigliata.`
                             : lang==='en' ? `Available time ${_nightLbl2} above 30° is enough to complete the recommended integration.`
                             : lang==='es' ? `El tiempo disponible ${_nightLbl2} por encima de 30° es suficiente para completar la integración recomendada.`
                             :               `${_nightLbl2} > 30° 的可用时间足以完成推荐的曝光时间。`;
                html += `<div style="margin-top:5px; padding:10px; background:rgba(74,138,111,0.1); border-left:3px solid #4a8a6f; border-radius:4px; font-size:0.9em; color:#fff;"><svg width='14' height='14' style='vertical-align:middle;margin-right:4px'><use href='#i-check'/></svg><b>OK:</b> ${_okMsg}</div>`;
            }

                        // ── Consigli filtro e HDR — sempre visibili indipendentemente dal tempo ──
            {
                let _ftIsEmission = isEmissionTarget;
                let _ftIsBroadband = isBroadbandTarget;
                let filterTipCommon = '';

                if (doingOscNB) {
                    if (!_ftIsEmission) {
                        filterTipCommon = lang==='it' ? '⚠️ <b>Attenzione filtro:</b> Il filtro narrowband (dual/quad-band) selezionato non è adatto a questo target. Blocca la luce broadband riducendo drasticamente il segnale. <b>Rimuovi il filtro.</b>'
                                        : lang==='en' ? '⚠️ <b>Filter warning:</b> The selected narrowband (dual/quad-band) filter is not suitable for this target. It blocks broadband light, drastically reducing signal. <b>Remove the filter.</b>'
                                        : lang==='es' ? '⚠️ <b>Advertencia filtro:</b> El filtro narrowband (dual/quad-band) no es adecuado para este objetivo. Bloquea la luz de banda ancha. <b>Quita el filtro.</b>'
                                        :               '⚠️ <b>滤镜警告：</b>所选双/四波段滤镜不适合此目标。请移除滤镜。';
                    } else {
                        filterTipCommon = lang==='it' ? '✅ <b>Filtro dual/quad-band attivo</b> — ottima scelta per nebulose a emissione. Riduce il fondo cielo del 94–95%, ideale anche da cieli urbani e con la Luna.'
                                        : lang==='en' ? '✅ <b>Dual/quad-band filter active</b> — excellent choice for emission nebulae. Reduces sky background by 94–95%, ideal even from urban skies and with the Moon.'
                                        : lang==='es' ? '✅ <b>Filtro dual/quad-band activo</b> — excelente para nebulosas de emisión. Reduce el fondo del cielo un 94–95%, ideal incluso desde cielos urbanos y con la Luna.'
                                        :               '✅ <b>双/四波段滤镜已启用</b> ——发射星云绝佳选择，天空背景降低94–95%，城市天空和月光下均可使用。';
                    }
                } else if (doingOscLP) {
                    // Antinquinamento a banda larga: consiglio per tipo di target e Bortle
                    if (bortle >= 8)
                        filterTipCommon = lang==='it' ? '⚠️ <b>Filtro antinquinamento oltre Bortle 7</b> — a questo livello di inquinamento i produttori consigliano filtri narrowband. Su galassie e ammassi servono molte ore: valuta un sito più buio.'
                                        : lang==='en' ? '⚠️ <b>Light pollution filter beyond Bortle 7</b> — at this level manufacturers recommend narrowband filters. Galaxies and clusters need many hours: consider a darker site.'
                                        : lang==='es' ? '⚠️ <b>Filtro anticontaminación por encima de Bortle 7</b> — a este nivel los fabricantes recomiendan filtros narrowband. Galaxias y cúmulos requieren muchas horas: valora un lugar más oscuro.'
                                        :               '⚠️ <b>博特尔 7 以上使用抗光害滤镜</b> ——在此污染等级下厂商建议使用窄带滤镜。星系和星团需要很长时间，建议前往更暗的地点。';
                    else if (_ftIsEmission)
                        filterTipCommon = lang==='it' ? '✅ <b>Filtro antinquinamento attivo</b> — buono anche per questa nebulosa. Per il massimo contrasto sulle nebulose a emissione un filtro dual-band (Ha/OIII) rende di più.'
                                        : lang==='en' ? '✅ <b>Light pollution filter active</b> — also good for this nebula. For maximum contrast on emission nebulae a dual-band (Ha/OIII) filter performs better.'
                                        : lang==='es' ? '✅ <b>Filtro anticontaminación activo</b> — también bueno para esta nebulosa. Para el máximo contraste en nebulosas de emisión rinde más un filtro dual-band (Ha/OIII).'
                                        :               '✅ <b>抗光害滤镜已启用</b> ——同样适合该星云。若要在发射星云上获得最大对比度，双波段（Ha/OIII）滤镜效果更好。';
                    else
                        filterTipCommon = lang==='it' ? '✅ <b>Filtro antinquinamento attivo</b> — adatto a galassie, ammassi e nebulose a riflessione: toglie le righe dei lampioni al sodio e al mercurio mantenendo i colori. Con i lampioni LED il guadagno è minore: non sostituisce un cielo buio.'
                                        : lang==='en' ? '✅ <b>Light pollution filter active</b> — suitable for galaxies, clusters and reflection nebulae: it removes sodium and mercury streetlight lines while keeping natural colours. With LED lighting the gain is smaller: it does not replace a dark sky.'
                                        : lang==='es' ? '✅ <b>Filtro anticontaminación activo</b> — adecuado para galaxias, cúmulos y nebulosas de reflexión: elimina las líneas de las farolas de sodio y mercurio manteniendo los colores. Con farolas LED la ganancia es menor: no sustituye un cielo oscuro.'
                                        :               '✅ <b>抗光害滤镜已启用</b> ——适合星系、星团和反射星云：去除钠灯和汞灯谱线并保持色彩。在 LED 照明下增益较小，无法替代暗夜天空。';
                    // Filtro con banda infrarossa (es. Antlia Quad): dipende dalla camera e dall'ottica
                    let _dbSel = document.getElementById('filter-db-select');
                    let _dbOpt = _dbSel ? Array.from(_dbSel.options).find(o => o.value === (localStorage.getItem('filter_osc_db') || '')) : null;
                    if (_dbOpt && _dbOpt.dataset.bwNoir) {
                        let _ir = localStorage.getItem('filter_osc_ir') || 'nonso';
                        let _telV = (document.getElementById('preset-telescope') || {}).value || '';
                        let _telN = _telV.replace(/^__custom__\|/, '').split(',').slice(2).join(',');
                        let _ota = (window._telOtaMap && window._telOtaMap[_telN]) ? window._telOtaMap[_telN].otaType : '';
                        if (_ir === 'no' && !_ftIsEmission)
                            filterTipCommon += lang==='it' ? '<br>ℹ️ Con una camera senza infrarosso questo filtro lascia passare poca luce delle galassie: rende poco.'
                                             : lang==='en' ? '<br>ℹ️ With a camera that does not see infrared this filter passes little galaxy light: limited benefit.'
                                             : lang==='es' ? '<br>ℹ️ Con una cámara sin infrarrojo este filtro deja pasar poca luz de las galaxias: rinde poco.'
                                             :               '<br>ℹ️ 对于不感应红外的相机，该滤镜通过的星系光很少，效果有限。';
                        if (_ir === 'nonso')
                            filterTipCommon += '<br>ℹ️ ' + (lang==='it' ? 'Per questo filtro conta se la camera vede l\'infrarosso: <a href="#" onclick="apriModalFiltroOSC();return false;" style="color:#58a6ff;">indicalo nella finestra del filtro</a> per avere posa minima e consiglio precisi.'
                                             : lang==='en' ? 'For this filter it matters whether your camera sees infrared: <a href="#" onclick="apriModalFiltroOSC();return false;" style="color:#58a6ff;">set it in the filter window</a> for accurate minimum exposure and advice.'
                                             : lang==='es' ? 'Para este filtro importa si la cámara ve el infrarrojo: <a href="#" onclick="apriModalFiltroOSC();return false;" style="color:#58a6ff;">indícalo en la ventana del filtro</a> para obtener exposición mínima y consejo precisos.'
                                             :               '对于该滤镜，相机是否感应红外很重要：<a href="#" onclick="apriModalFiltroOSC();return false;" style="color:#58a6ff;">请在滤镜窗口中设置</a>，以获得准确的最短曝光和建议。');
                        if (_ir !== 'no' && (_ota === 'apo' || _ota === 'achro' || _ota === 'photo'))   // ottiche a lenti
                            filterTipCommon += lang==='it' ? '<br>⚠️ Con un rifrattore l\'infrarosso va a fuoco in un punto diverso: stelle più grandi.'
                                             : lang==='en' ? '<br>⚠️ With a refractor, infrared comes to focus at a different point: larger stars.'
                                             : lang==='es' ? '<br>⚠️ Con un refractor el infrarrojo enfoca en un punto distinto: estrellas más grandes.'
                                             :               '<br>⚠️ 使用折射镜时，红外光的焦点位置不同：星点会变大。';
                    }
                } else if (bortle <= 3) {
                    filterTipCommon = lang==='it' ? '💡 <b>Filtri:</b> Cielo buio — nessun filtro antinquinamento necessario. Un filtro ridurrebbe il segnale.'
                                    : lang==='en' ? '💡 <b>Filters:</b> Dark sky — no light pollution filter needed. A filter would reduce your signal.'
                                    : lang==='es' ? '💡 <b>Filtros:</b> Cielo oscuro — no se necesita filtro anticontaminación. Un filtro reduciría la señal.'
                                    :               '💡 <b>滤镜：</b>暗天空——不需要光污染滤镜，使用滤镜会降低信号。';
                } else if (bortle <= 5) {
                    if (_ftIsEmission)
                        filterTipCommon = lang==='it' ? '💡 <b>Filtri:</b> Cielo suburbano — per nebulose a emissione un filtro antinquinamento broadband è utile (es. CLS, L-Pro, L-QEF). Per altri target meglio aumentare il tempo di integrazione.'
                                        : lang==='en' ? '💡 <b>Filters:</b> Suburban sky — for emission nebulae a broadband light pollution filter is helpful (e.g. CLS, L-Pro, L-QEF). For other targets, increase integration time instead.'
                                        : lang==='es' ? '💡 <b>Filtros:</b> Cielo suburbano — para nebulosas de emisión un filtro anticontaminación broadband es útil (p.ej. CLS, L-Pro, L-QEF). Para otros objetivos, aumentar el tiempo de integración.'
                                        :               '💡 <b>滤镜：</b>郊区天空——对于发射星云，宽带光污染滤镜很有帮助（如CLS、L-Pro、L-QEF）。其他目标建议增加曝光时间。';
                    else
                        filterTipCommon = lang==='it' ? '💡 <b>Filtri:</b> Cielo suburbano — su galassie e ammassi i filtri antinquinamento hanno effetto limitato. Punta a più ore di integrazione.'
                                        : lang==='en' ? '💡 <b>Filters:</b> Suburban sky — light pollution filters have limited effect on galaxies and clusters. Aim for more integration time.'
                                        : lang==='es' ? '💡 <b>Filtros:</b> Cielo suburbano — los filtros anticontaminación tienen efecto limitado en galaxias y cúmulos. Aumenta el tiempo de integración.'
                                        :               '💡 <b>滤镜：</b>郊区天空——光污染滤镜对星系和星团效果有限，建议增加曝光时间。';
                } else if (bortle <= 7) {
                    if (_ftIsEmission)
                        filterTipCommon = lang==='it' ? '💡 <b>Filtri:</b> Cielo urbano — <b>filtro antinquinamento broadband consigliato</b> per nebulose (es. CLS, UHC, L-Pro, L-QEF). Migliora significativamente il contrasto.'
                                        : lang==='en' ? '💡 <b>Filters:</b> Urban sky — <b>broadband light pollution filter recommended</b> for nebulae (e.g. CLS, UHC, L-Pro, L-QEF). Significantly improves contrast.'
                                        : lang==='es' ? '💡 <b>Filtros:</b> Cielo urbano — <b>filtro anticontaminación broadband recomendado</b> para nebulosas (p.ej. CLS, UHC, L-Pro, L-QEF). Mejora significativamente el contraste.'
                                        :               '💡 <b>滤镜：</b>城市天空——<b>强烈推荐宽带光污染滤镜</b>用于星云（如CLS、UHC、L-Pro、L-QEF），可显著改善对比度。';
                    else if (_ftIsBroadband)
                        filterTipCommon = lang==='it' ? '💡 <b>Filtri:</b> Cielo urbano — su galassie e ammassi un filtro antinquinamento broadband (es. L-Pro, L-QEF, IDAS LPS-D1) aiuta, ma è necessaria molta integrazione (15–20h+).'
                                        : lang==='en' ? '💡 <b>Filters:</b> Urban sky — for galaxies and clusters a broadband filter (e.g. L-Pro, L-QEF, IDAS LPS-D1) helps, but long integration is still required (15–20h+).'
                                        : lang==='es' ? '💡 <b>Filtros:</b> Cielo urbano — para galaxias y cúmulos un filtro broadband (p.ej. L-Pro, L-QEF, IDAS LPS-D1) ayuda, pero sigue siendo necesaria mucha integración (15–20h+).'
                                        :               '💡 <b>滤镜：</b>城市天空——对于星系和星团，宽带滤镜（如L-Pro、L-QEF、IDAS LPS-D1）有所帮助，但仍需大量曝光时间（15-20小时以上）。';
                } else {
                    if (_ftIsEmission)
                        filterTipCommon = lang==='it' ? '💡 <b>Filtri:</b> Cielo da città — <b>filtro narrowband fortemente consigliato</b> per nebulose (es. dual-band Ha/OIII, quad-band stretto, Tri-band). I filtri broadband sono insufficienti a questi livelli di inquinamento.'
                                        : lang==='en' ? '💡 <b>Filters:</b> Heavy light pollution — <b>narrowband filter strongly recommended</b> for nebulae (e.g. dual-band Ha/OIII, narrow quad-band, Tri-band). Broadband filters are insufficient at these pollution levels.'
                                        : lang==='es' ? '💡 <b>Filtros:</b> Contaminación severa — <b>filtro narrowband muy recomendado</b> para nebulosas (p.ej. dual-band Ha/OIII, quad-band estrecho, Tri-band). Los filtros broadband son insuficientes a estos niveles.'
                                        :               '💡 <b>滤镜：</b>严重光污染——<b>强烈推荐窄带滤镜</b>用于星云（如双波段Ha/OIII、窄带四波段、三波段）。宽带滤镜在此污染级别下效果不足。';
                    else
                        filterTipCommon = lang==='it' ? '💡 <b>Filtri:</b> Cielo da città — su galassie e ammassi i risultati restano difficili anche con filtro. Considera di spostarti in un sito più buio o di usare un filtro narrowband per nebulose nelle vicinanze.'
                                        : lang==='en' ? '💡 <b>Filters:</b> Heavy light pollution — galaxies and clusters remain challenging even with filters. Consider a darker site or switch to nearby emission nebulae with narrowband filters.'
                                        : lang==='es' ? '💡 <b>Filtros:</b> Contaminación severa — galaxias y cúmulos son difíciles incluso con filtros. Considera un lugar más oscuro o cambia a nebulosas de emisión con filtros narrowband.'
                                        :               '💡 <b>滤镜：</b>严重光污染——即使使用滤镜，星系和星团仍然很困难，建议前往较暗的地点或改拍发射星云配合窄带滤镜。';
                }

                if (filterTipCommon)
                    html += `<div style="margin-top:8px; padding:10px 12px; background:rgba(255,170,0,0.08); border-left:3px solid #ffaa00; border-radius:4px; font-size:0.88em; color:#e0d8ff; line-height:1.6;">${filterTipCommon}</div>`;

                // ── HDR note ─────────────────────────────────────────────
                const _catHdrMapFinal = { planetaria: 30, globulare: 15 };
                let _hdrExpFinal = _catHdrMapFinal[_catAI] || 0;
                if (targetSelezionato && targetSelezionato.hdr) _hdrExpFinal = targetSelezionato.hdr;
                if (_hdrExpFinal > 0) {
                    const _hdrNoteByID = {
                        m8:{it:`Il cuore della Nebulosa Laguna (la Clessidra) è molto più brillante del resto della nebulosa. Pose brevi da <b>${_hdrExpFinal}s</b> proteggono il dettaglio nella regione centrale senza bruciare le zone circostanti.`,en:`The core of the Lagoon Nebula (the Hourglass) is far brighter than the surrounding nebulosity. Short <b>${_hdrExpFinal}s</b> frames protect detail in the central region without burning out the surroundings.`,es:`El núcleo de la Nebulosa Laguna es mucho más brillante que el resto. Poses de <b>${_hdrExpFinal}s</b> protegen el detalle en la región central.`,zh:`礁湖星云核心远比周围亮。<b>${_hdrExpFinal}s</b>短帧保护中心区域细节，避免过曝。`},
                        m13:{it:`Il nucleo di M13 è estremamente denso: le stelle centrali saturano rapidamente anche con pose moderate. Pose brevi da <b>${_hdrExpFinal}s</b> preservano la risoluzione stellare al centro dell'ammasso.`,en:`M13's core is extremely dense — central stars saturate quickly even at moderate exposures. Short <b>${_hdrExpFinal}s</b> frames preserve stellar resolution at the cluster centre.`,es:`El núcleo de M13 es muy denso; las estrellas centrales saturan rápidamente. Poses de <b>${_hdrExpFinal}s</b> preservan la resolución estelar.`,zh:`M13核心极为致密。<b>${_hdrExpFinal}s</b>短帧保持星团核心的恒星分辨率。`},
                        m15:{it:`M15 è uno degli ammassi globulari più densi della Via Lattea — il nucleo potrebbe ospitare un buco nero intermedio. Pose brevi da <b>${_hdrExpFinal}s</b> sono necessarie per risolvere le stelle nella regione centrale ultra-densa.`,en:`M15 is one of the densest globular clusters in the Milky Way — its core may harbour an intermediate black hole. Short <b>${_hdrExpFinal}s</b> frames are needed to resolve individual stars in the ultra-dense central region.`,es:`M15 es uno de los cúmulos más densos de la Vía Láctea. Poses de <b>${_hdrExpFinal}s</b> resuelven estrellas en el núcleo ultra-denso.`,zh:`M15是银河系最致密的球状星团之一。<b>${_hdrExpFinal}s</b>短帧分辨超密核心中的单颗恒星。`},
                        m20:{it:`Il cuore della Trifida è molto più luminoso dei suoi tre lobi. Pose brevi da <b>${_hdrExpFinal}s</b> proteggono il dettaglio nella zona centrale e bilanciano l'esposizione con la nebulosa riflessa più tenue.`,en:`The Trifid's core is far brighter than its three lobes. Short <b>${_hdrExpFinal}s</b> frames protect detail in the central emission zone and balance exposure with the fainter reflection nebula.`,es:`El núcleo de la Trifid es mucho más brillante que sus tres lóbulos. Poses de <b>${_hdrExpFinal}s</b> protegen el detalle central.`,zh:`三叶星云核心远比三个叶瓣明亮。<b>${_hdrExpFinal}s</b>短帧保护中央发射区细节。`},
                        m27:{it:`La stella centrale di M27 è molto più brillante rispetto alla nebulosa circostante. Pose brevi da <b>${_hdrExpFinal}s</b> preservano il dettaglio nel cuore della Manubrio senza bruciare le estensioni esterne.`,en:`M27's central star is far brighter than the surrounding nebula. Short <b>${_hdrExpFinal}s</b> frames preserve detail at the Dumbbell's core without burning the outer extensions.`,es:`La estrella central de M27 es mucho más brillante que la nebulosa. Poses de <b>${_hdrExpFinal}s</b> preservan el detalle sin saturar.`,zh:`M27中央星远比周围星云明亮。<b>${_hdrExpFinal}s</b>短帧保留核心细节避免过曝。`},
                        m31:{it:`Il nucleo galattico di M31 è straordinariamente brillante rispetto ai bracci spirali. Pose brevi da <b>${_hdrExpFinal}s</b> proteggono il dettaglio nucleare mantenendo visibili anche le zone più tenue dei bracci.`,en:`M31's galactic nucleus is extraordinarily bright compared to its spiral arms. Short <b>${_hdrExpFinal}s</b> frames protect nuclear detail while keeping the fainter arm regions visible.`,es:`El núcleo de M31 es muy brillante respecto a los brazos espirales. Poses de <b>${_hdrExpFinal}s</b> protegen el detalle nuclear.`,zh:`M31星系核远比旋臂明亮。<b>${_hdrExpFinal}s</b>短帧保护核心细节，同时保留较暗旋臂。`},
                        m42:{it:`La regione del Trapezio in M42 è una delle zone più brillanti del cielo invernale. Pose brevi da <b>${_hdrExpFinal}s</b> preservano la struttura del Trapezio e il dettaglio nel cuore della nebulosa.`,en:`The Trapezium region in M42 is one of the brightest areas in the winter sky. Short <b>${_hdrExpFinal}s</b> frames preserve the Trapezium's structure and detail at the nebula's core.`,es:`La región del Trapecio en M42 es una de las más brillantes del cielo invernal. Poses de <b>${_hdrExpFinal}s</b> preservan la estructura del Trapecio.`,zh:`M42中的猎户四边形是冬季天空最亮区域之一。<b>${_hdrExpFinal}s</b>短帧保留四边形结构和星云核心细节。`},
                        m45:{it:`Le stelle principali delle Pleiadi saturano rapidamente, bruciando la nebulosa di riflessione circostante. Pose brevi da <b>${_hdrExpFinal}s</b> preservano la struttura stellare e la nebulosità circostante.`,en:`The Pleiades' main stars saturate quickly, burning out the surrounding reflection nebula. Short <b>${_hdrExpFinal}s</b> frames preserve stellar structure and the reflection nebulosity.`,es:`Las estrellas de las Pléyades saturan rápidamente. Poses de <b>${_hdrExpFinal}s</b> preservan la estructura estelar y la nebulosidad.`,zh:`昴星团主星迅速饱和并淹没周围反射星云。<b>${_hdrExpFinal}s</b>短帧保留恒星结构和附近星云细节。`},
                        m57:{it:`M57 presenta una stella centrale molto brillante rispetto all'anello nebulare. Pose brevi da <b>${_hdrExpFinal}s</b> catturano la stella centrale senza saturarla mantenendo visibile la struttura dell'anello.`,en:`M57 has a particularly bright central star relative to its nebular ring. Short <b>${_hdrExpFinal}s</b> frames capture the central star without saturating it, while keeping the ring visible.`,es:`M57 tiene una estrella central muy brillante. Poses de <b>${_hdrExpFinal}s</b> capturan la estrella sin saturarla.`,zh:`M57中央星相对于星云环格外明亮。<b>${_hdrExpFinal}s</b>短帧在不饱和中央星的同时保留环形结构。`},
                        m81:{it:`Il nucleo di M81 è molto più luminoso rispetto ai bracci spirali. Pose brevi da <b>${_hdrExpFinal}s</b> preservano il dettaglio nucleare e le bande di polvere senza perdere i bracci più tenui.`,en:`M81's nucleus is far brighter than its spiral arms. Short <b>${_hdrExpFinal}s</b> frames preserve nuclear detail and dust lanes without losing the fainter arms.`,es:`El núcleo de M81 es mucho más brillante que los brazos. Poses de <b>${_hdrExpFinal}s</b> preservan el detalle nuclear y las bandas de polvo.`,zh:`M81星系核远比旋臂明亮。<b>${_hdrExpFinal}s</b>短帧保留核心细节和尘埃带。`},
                        m104:{it:`Il Sombrero ha un nucleo eccezionalmente brillante. Pose brevi da <b>${_hdrExpFinal}s</b> proteggono il dettaglio nucleare e bilanciano l'esposizione con la caratteristica banda di polvere.`,en:`The Sombrero has an exceptionally bright nucleus. Short <b>${_hdrExpFinal}s</b> frames protect nuclear detail and balance exposure with its characteristic dust lane.`,es:`El Sombrero tiene un núcleo excepcionalmente brillante. Poses de <b>${_hdrExpFinal}s</b> protegen el detalle nuclear.`,zh:`草帽星系核心异常明亮。<b>${_hdrExpFinal}s</b>短帧保护核心细节，并平衡与特征尘埃带的曝光。`},
                        ic434:{it:`La Testa di Cavallo si staglia su un fondo brillante ionizzato da σ Orionis. Pose brevi da <b>${_hdrExpFinal}s</b> gestiscono il forte contrasto tra la stella e la nebulosa di emissione di sfondo.`,en:`The Horsehead silhouettes against a bright background ionised by σ Orionis. Short <b>${_hdrExpFinal}s</b> frames handle the strong contrast between the bright star and the emission nebula background.`,es:`La Cabeza de Caballo se recorta sobre un fondo brillante. Poses de <b>${_hdrExpFinal}s</b> gestionan el contraste con la estrella brillante.`,zh:`马头星云映衬在被σ猎户座电离的明亮背景上。<b>${_hdrExpFinal}s</b>短帧处理亮星与发射星云的强烈对比。`},
                        ngc3372:{it:`Eta Carinae è una delle stelle più luminose e variabili della Via Lattea. Pose brevi da <b>${_hdrExpFinal}s</b> sono necessarie per non bruciare la stella e preservare la Nebula Omuncolare e i pilastri di gas.`,en:`Eta Carinae is one of the most luminous and variable stars in the Milky Way. Short <b>${_hdrExpFinal}s</b> frames avoid burning out the star and preserve the Homunculus Nebula and gas pillars.`,es:`Eta Carinae es una de las estrellas más luminosas. Poses de <b>${_hdrExpFinal}s</b> evitan quemar la estrella y preservan la Nebulosa Homúnculo.`,zh:`船底η星是银河系中最亮的恒星之一。<b>${_hdrExpFinal}s</b>短帧避免烧毁该星并保留侏儒星云结构。`},
                        ngc5139:{it:`Omega Centauri è il più grande ammasso globulare della Via Lattea. Pose brevi da <b>${_hdrExpFinal}s</b> permettono di risolvere le singole stelle nella regione centrale ultra-densa.`,en:`Omega Centauri is the largest globular cluster in the Milky Way. Short <b>${_hdrExpFinal}s</b> frames resolve individual stars in the ultra-dense central region.`,es:`Omega Centauri es el cúmulo globular más grande de la Vía Láctea. Poses de <b>${_hdrExpFinal}s</b> resuelven estrellas en el núcleo.`,zh:`半人马座ω是银河系最大球状星团。<b>${_hdrExpFinal}s</b>短帧分辨超密核心中的单颗恒星。`},
                        ngc6543:{it:`NGC 6543 ha una delle stelle centrali più brillanti tra tutte le nebulose planetarie. Pose brevi da <b>${_hdrExpFinal}s</b> evitano la saturazione della stella centrale e preservano la struttura dell'Occhio di Gatto.`,en:`NGC 6543 has one of the brightest central stars among all planetary nebulae. Short <b>${_hdrExpFinal}s</b> frames avoid saturating the central star and preserve the Cat's Eye structure.`,es:`NGC 6543 tiene una de las estrellas centrales más brillantes entre las nebulosas planetarias. Poses de <b>${_hdrExpFinal}s</b> evitan saturar la estrella central.`,zh:`NGC 6543拥有行星状星云中最亮的中央星之一。<b>${_hdrExpFinal}s</b>短帧避免中央星饱和。`},
                    };
                    const _hdrNoteByCat = {
                        globulare:{it:`Gli ammassi globulari presentano nuclei stellari molto densi con brillanza superficiale che supera di gran lunga quella delle stelle esterne. Pose brevi da <b>${_hdrExpFinal}s</b> preservano la risoluzione stellare al centro senza sacrificare la struttura dell'alone.`,en:`Globular clusters have very dense stellar cores with surface brightness far exceeding the outer stars. Short <b>${_hdrExpFinal}s</b> frames preserve stellar resolution at the centre without sacrificing the fainter halo structure.`,es:`Los cúmulos globulares tienen núcleos muy densos. Poses de <b>${_hdrExpFinal}s</b> preservan la resolución estelar sin sacrificar el halo.`,zh:`球状星团具有非常致密的恒星核心。<b>${_hdrExpFinal}s</b>短帧在不牺牲较暗晕结构的同时保持核心恒星分辨率。`},
                        planetaria:{it:`Le nebulose planetarie presentano spesso una stella centrale molto più brillante rispetto alla nebulosa circostante. Pose brevi da <b>${_hdrExpFinal}s</b> preservano il dettaglio nel nucleo senza bruciare la struttura nebulare più tenue.`,en:`Planetary nebulae often have a central star far brighter than the surrounding nebula. Short <b>${_hdrExpFinal}s</b> frames preserve detail in the bright nucleus without burning out the fainter nebular structure.`,es:`Las nebulosas planetarias suelen tener una estrella central mucho más brillante. Poses de <b>${_hdrExpFinal}s</b> preservan el detalle nuclear sin quemar la estructura.`,zh:`行星状星云通常有一颗远比周围星云明亮的中央星。<b>${_hdrExpFinal}s</b>短帧保留明亮核心细节。`}
                    };
                    const _hdrFallback = {it:`Questo oggetto presenta forti differenze di luminosità interna. Pose brevi da <b>${_hdrExpFinal}s</b> gestiscono la dinamica elevata preservando i dettagli nelle zone più esposte.`,en:`This object has strong internal brightness differences. Short <b>${_hdrExpFinal}s</b> frames handle the high dynamic range, preserving detail in the brightest areas.`,es:`Este objeto presenta grandes diferencias de luminosidad interna. Poses de <b>${_hdrExpFinal}s</b> gestionan el alto rango dinámico.`,zh:`该天体内部存在强烈的亮度差异。<b>${_hdrExpFinal}s</b>短帧处理高动态范围，保留最亮区域的细节。`};
                    const _tidFinal = targetSelezionato ? targetSelezionato.id : null;
                    const _hdrTxt = (_tidFinal && _hdrNoteByID[_tidFinal]) ? (_hdrNoteByID[_tidFinal][lang]||_hdrNoteByID[_tidFinal].it) : (_hdrNoteByCat[_catAI]) ? (_hdrNoteByCat[_catAI][lang]||_hdrNoteByCat[_catAI].it) : (_hdrFallback[lang]||_hdrFallback.it);
                    html += `<div style="margin-top:8px; padding:10px 12px; background:rgba(187,134,252,0.07); border-left:3px solid #bb86fc; border-radius:4px; font-size:0.88em; color:#e0d8ff; line-height:1.6;">✦ <b style="color:#bb86fc;">${lang==='it'?'Sequenza HDR attivata':lang==='en'?'HDR sequence activated':lang==='es'?'Secuencia HDR activada':'已启用HDR序列'}</b> — ${_hdrTxt}</div>`;
                }
            }
            // ────────────────────────────────────────────────────────────
                        panel.innerHTML = html;
        }

        // Formatta secondi in modo leggibile: mostra secondi se < 60s
        function formatSeconds(s) {
            s = Math.round(s);
            if (s <= 0) return '0s';
            if (s < 60) return `${s}s`;
            if (s < 3600) return `${Math.floor(s/60)}m ${s%60 > 0 ? (s%60)+'s' : ''}`.trim();
            return `${Math.floor(s/3600)}h ${Math.floor((s%3600)/60)}m`;
        }

        function calcolaTempi() {
            let tS = document.getElementById('time-start').value, tE = document.getElementById('time-end').value; if(!tS || !tE) return;
            let dS = new Date(`1970-01-01T${tS}:00`), dE = new Date(`1970-01-01T${tE}:00`);
            if (tS === tE) { // finestra zero — oggetto non visibile
                document.getElementById('calc-available').innerHTML = formatSeconds(0);
                let rD = document.getElementById('calc-residual'), wD = document.getElementById('calc-warning');
                if (rD) { rD.innerText = formatSeconds(0); rD.className = 'text-red'; }
                if (wD) wD.style.display = 'block';
                return;
            }
            if (dE <= dS) dE.setDate(dE.getDate() + 1);
            let aS = (dE - dS) / 1000; 

            // ── Overhead Bias: stima tempo tecnico per frame con exp=0 ──────
            let sw = parseFloat(document.getElementById('sensor-width').value) || 23.5;
            let sh = parseFloat(document.getElementById('sensor-height').value) || 15.7;
            let px = parseFloat(document.getElementById('pixel-size').value) || 3.76;
            let mp = (sw / (px / 1000)) * (sh / (px / 1000)) / 1e6;
            // Readout ADC: ~0.1s base + 0.012s/MP | Save FITS ~2MB/MP @ 80MB/s → 0.025s/MP
            let biasOverhead = Math.max(1.0, 0.8 + mp * 0.05);
            // ── Overhead Light/Dark: readout + download USB + salvataggio FITS ──
            // Light e Dark producono file pieni → overhead maggiore dei Bias
            // ~1.2s base + 0.08s/MP (conservativo: ~3s @ 20MP, ~5s @ 45MP FF)
            let lightOverhead = Math.max(1.5, 1.2 + mp * 0.08);
            // ────────────────────────────────────────────────────────────────
            
            let isMosaic = document.getElementById('capture-mode').value === 'mosaic';
            let panels = 1;
            if (isMosaic) {
                panels = (parseInt(document.getElementById('mosaic-x').value)||1) * (parseInt(document.getElementById('mosaic-y').value)||1);
                document.getElementById('mosaic-total-badge').innerText = `Target: ${panels} Pannelli`;
                aS = aS / panels;
            }

            // ── Sottrazione Meridian Flip dalla Finestra Disponibile ──────
            let flipSec = 0;
            const _ninaFlipChk  = document.getElementById('nina-flip');
            const _ninaFlipDur  = document.getElementById('nina-flip-duration');
            const _flipWarnRow  = document.getElementById('flip-warning-row');
            const _flipWarnText = document.getElementById('flip-warning-text');
            if (_ninaFlipChk && _ninaFlipChk.checked && _ninaFlipDur) {
                const _mfEl = document.getElementById('info-meridianflip');
                const _flipOutside = t('meridian_flip_outside');
                if (_mfEl && _mfEl.innerText && _mfEl.innerText !== '--:--' && _mfEl.innerText !== _flipOutside) {
                    const _hhmm = _mfEl.innerText.trim();
                    const _base = '1970-01-01T';
                    let _sDate = new Date(_base + tS + ':00');
                    let _eDate = new Date(_base + tE + ':00');
                    let _fDate = new Date(_base + _hhmm + ':00');
                    if (_eDate <= _sDate) _eDate.setDate(_eDate.getDate() + 1);
                    if (_fDate < _sDate)  _fDate.setDate(_fDate.getDate() + 1);
                    if (_fDate >= _sDate && _fDate <= _eDate) {
                        flipSec = parseInt(_ninaFlipDur.value) || 0;
                    }
                }
            }
            aS = Math.max(0, aS);
            if (_flipWarnRow && _flipWarnText) {
                if (flipSec > 0) {
                    _flipWarnText.innerText = t('mf_warning').replace('{TIME}', formatSeconds(flipSec));
                    _flipWarnRow.style.display = 'flex';
                } else {
                    _flipWarnRow.style.display = 'none';
                }
            }

            document.getElementById('calc-available').innerHTML = isMosaic ? `<span style="font-size:0.6em; color:#ffaa00;">${t("time_per_panel")}<br></span>${formatSeconds(aS)}` : formatSeconds(aS);

            let fL = document.getElementById('sensor-type').value === 'mono' ? framesMono : framesColor, tSec = 0, tLF = 0;
            fL.forEach(f => {
                let c = parseInt(document.getElementById(`${f.id}-count`).value)||0;
                let e = parseInt(document.getElementById(`${f.id}-exp`).value)||0;
                let eEff;
                if (f.id.includes('bias'))       eEff = c > 0 ? biasOverhead : 0;
                else if (f.id.includes('dark'))  eEff = e + (c > 0 ? lightOverhead : 0);
                else                             eEff = e + (c > 0 ? lightOverhead : 0);
                let rs = c * eEff;
                tSec += rs;
                if (!f.id.includes('dark') && !f.id.includes('bias')) tLF += c;
                // HDR companion row: overhead incluso anche sui frame HDR
                if (!f.id.includes('dark') && !f.id.includes('bias')) {
                    let _hdrRow = document.getElementById(`${f.id}-hdr-row`);
                    if (_hdrRow && _hdrRow.style.display !== 'none' && _hdrRow.dataset.hdrUserOff !== '1') {
                        let _hdrC = parseInt((document.getElementById(`${f.id}-hdr-count`)||{}).value)||0;
                        let _hdrE = parseInt((document.getElementById(`${f.id}-hdr-exp`)||{}).value)||0;
                        let _hdrSec = _hdrC * (_hdrE + (_hdrC > 0 ? lightOverhead : 0));
                        if (_hdrC > 0 && _hdrE > 0) { tSec += _hdrSec; tLF += _hdrC; }
                        let _hdrTot = document.getElementById(`${f.id}-hdr-tot`);
                        if (_hdrTot) _hdrTot.innerHTML = (_hdrC > 0 && _hdrE > 0) ? formatSeconds(_hdrSec) : '—';
                    }
                }
                let rsLabel = formatSeconds(rs);
                document.getElementById(`${f.id}-tot`).innerHTML = rsLabel;
            });

            // Dither per-filtro (ogni filtro ha checkbox + freq propria)
            let dSec = 0;
            let dD = parseInt(document.getElementById('dither-duration') ? document.getElementById('dither-duration').value : 15)||15;
            fL.forEach(f => {
                if (f.id.includes('dark') || f.id.includes('bias')) return;
                let dChk = document.getElementById(`${f.id}-dither`);
                if (dChk && dChk.checked) {
                    let cnt = parseInt(document.getElementById(`${f.id}-count`).value)||0;
                    let dFreq = parseInt(document.getElementById(`${f.id}-dfreq`) ? document.getElementById(`${f.id}-dfreq`).value : 3)||3;
                    dSec += Math.floor(cnt / dFreq) * dD;
                }
            });
            // Dither per le righe HDR companion
            fL.forEach(f => {
                if (f.id.includes('dark') || f.id.includes('bias')) return;
                let _hdrRow = document.getElementById(`${f.id}-hdr-row`);
                if (!_hdrRow || _hdrRow.style.display === 'none' || _hdrRow.dataset.hdrUserOff === '1') return;
                let _hdrDChk = document.getElementById(`${f.id}-hdr-dither`);
                if (_hdrDChk && _hdrDChk.checked) {
                    let _hdrCnt = parseInt((document.getElementById(`${f.id}-hdr-count`)||{}).value)||0;
                    let _hdrDFreq = parseInt((document.getElementById(`${f.id}-hdr-dfreq`)||{}).value)||4;
                    dSec += Math.floor(_hdrCnt / _hdrDFreq) * dD;
                }
            });
            tSec += dSec;
            let ditherTotEl = document.getElementById('dither-tot');
            if (ditherTotEl) ditherTotEl.innerText = formatSeconds(dSec);

            // ── Budget Autofocus ──────────────────────────────────────────
            // Prima aggiorna la stima (scrive af-count dai trigger), poi legge il valore
            aggiornaStimaAF();
            let afSec = 0;
            let afDurEl   = document.getElementById('af-duration');
            let afCountEl = document.getElementById('af-count');
            let afDur   = afDurEl   ? (parseInt(afDurEl.value)   || 0) : 0;
            let afCount = afCountEl ? (parseInt(afCountEl.value) || 0) : 0;
            afSec = afDur * afCount;
            tSec += afSec;
            let afTotEl = document.getElementById('af-tot');
            if (afTotEl) afTotEl.innerText = formatSeconds(afSec);

            // ── Aggiunta Meridian Flip al Tempo Acquisizione ──────────────
            // (flipSec è già stato calcolato sopra, prima del display Finestra)
            tSec += flipSec;

            document.getElementById('calc-total').innerText = formatSeconds(tSec);
            let rS = aS - tSec, rD = document.getElementById('calc-residual'), wD = document.getElementById('calc-warning');
            let _smartMnBtn = document.getElementById('btn-smart-overflow-mn');
            let _smartFillBar  = document.getElementById('smart-fill-bar');
            let _smartFillText = document.getElementById('smart-fill-text');
            if (rS >= 0) {
                rD.innerText = formatSeconds(rS);
                rD.className = "text-green";
                wD.style.display = "none";
                if (_smartMnBtn) _smartMnBtn.style.display = 'none';
            } else {
                rD.innerText = `- ${formatSeconds(Math.abs(rS))}`;
                rD.className = "text-red";
                wD.style.display = "block";
                if (_smartMnBtn) _smartMnBtn.style.display = 'block';
            }
            // Aggiorna fill bar Smart
            if (_smartFillBar && aS > 0) {
                let _pct = Math.min((tSec / aS) * 100, 999);
                _smartFillBar.style.width = Math.min(100, _pct) + '%';
                _smartFillBar.style.background = _pct < 90 ? '#44ff44' : _pct <= 100 ? '#ffaa00' : '#ff4444';
                let _strU = `${Math.floor(tSec/3600)}h ${Math.floor((tSec%3600)/60)}m`;
                let _strT = `${Math.floor(aS/3600)}h ${Math.floor((aS%3600)/60)}m`;
                if (_smartFillText) _smartFillText.innerText = `${_strU} / ${_strT} (${Math.round(_pct)}%)`;
            }
            
            // Richiama l'AI ogni volta che si cambiano i tempi!
            if (typeof aggiornaAI === "function") aggiornaAI();
        }

        function generaSequenzaOttimale() {
            if (!targetSelezionato) { mostraAvviso(t("alert_planetarium"), "warn"); return; }
            let tS = document.getElementById('time-start').value, tE = document.getElementById('time-end').value; if(!tS || !tE) { mostraAvviso(t("alert_times"), "warn"); return; }
            if (tS === tE) { const _nlbl = sessionDateLabel(lang); mostraAvviso(lang==='it'?`L'oggetto non è visibile ${_nlbl} — finestra di sessione zero.`:lang==='en'?`Object not visible ${_nlbl} — session window is zero.`:lang==='es'?`El objeto no es visible ${_nlbl} — ventana cero.`:`${_nlbl}目标不可见——会话窗口为零。`, "warn"); return; }
            // Aggiorna la stima AF dai trigger attivi PRIMA di calcolare le pose,
            // così il budget AF sottratto dalla finestra è sempre aggiornato
            if (typeof aggiornaStimaAF === 'function') aggiornaStimaAF();
            let dS = new Date(`1970-01-01T${tS}:00`), dE = new Date(`1970-01-01T${tE}:00`); if (dE <= dS) dE.setDate(dE.getDate() + 1);
            let aS = (dE - dS) / 1000;
            
            let isMosaic = document.getElementById('capture-mode').value === 'mosaic';
            if (isMosaic) {
                let mx = parseInt(document.getElementById('mosaic-x').value) || 1;
                let my = parseInt(document.getElementById('mosaic-y').value) || 1;
                aS = aS / (mx * my);
            }

            let isM = document.getElementById('sensor-type').value === 'mono', fL = isM ? framesMono : framesColor, cS = 0;

            // Calcola overhead sensore (stessa formula di calcolaTempi)
            let _sw = parseFloat(document.getElementById('sensor-width').value) || 23.5;
            let _sh = parseFloat(document.getElementById('sensor-height').value) || 15.7;
            let _px = parseFloat(document.getElementById('pixel-size').value) || 3.76;
            let _mp = (_sw / (_px / 1000)) * (_sh / (_px / 1000)) / 1e6;
            let _biasOvhG = Math.max(1.0, 0.8 + _mp * 0.05);
            let _lightOvhG = Math.max(1.5, 1.2 + _mp * 0.08);

            fL.forEach(f => {
                if (!f.id.includes('dark') && !f.id.includes('bias')) return;
                let cnt = parseInt(document.getElementById(`${f.id}-count`).value)||0;
                let exp = parseInt(document.getElementById(`${f.id}-exp`).value)||0;
                if (f.id.includes('bias')) cS += cnt * _biasOvhG;
                else cS += cnt * (exp + (cnt > 0 ? _lightOvhG : 0));
            });
            let rS = aS - cS; if (rS <= 0) { mostraAvviso(t("alert_calib"), "warn"); return; }
            // Sottrai il budget autofocus (costo fisso totale, non per-posa come il dither)
            let _afDurG   = parseInt((document.getElementById('af-duration') || {}).value) || 0;
            let _afCountG = parseInt((document.getElementById('af-count')    || {}).value) || 0;
            rS = Math.max(0, rS - (_afDurG * _afCountG));

            // ── Sottrai il budget Meridian Flip se trigger attivo e flip nella finestra ──
            // (stessa logica di calcolaTempi: il flip è un overhead fisso da escludere
            //  dal tempo distribuibile tra le pose)
            let _flipSecG = 0;
            const _ninaFlipChkG = document.getElementById('nina-flip');
            const _ninaFlipDurG = document.getElementById('nina-flip-duration');
            if (_ninaFlipChkG && _ninaFlipChkG.checked && _ninaFlipDurG) {
                const _mfElG = document.getElementById('info-meridianflip');
                const _flipOutsideG = t('meridian_flip_outside');
                if (_mfElG && _mfElG.innerText && _mfElG.innerText !== '--:--' && _mfElG.innerText !== _flipOutsideG) {
                    const _hhmmG = _mfElG.innerText.trim();
                    const _baseG = '1970-01-01T';
                    let _sDateG = new Date(_baseG + tS + ':00');
                    let _eDateG = new Date(_baseG + tE + ':00');
                    let _fDateG = new Date(_baseG + _hhmmG + ':00');
                    if (_eDateG <= _sDateG) _eDateG.setDate(_eDateG.getDate() + 1);
                    if (_fDateG < _sDateG)  _fDateG.setDate(_fDateG.getDate() + 1);
                    if (_fDateG >= _sDateG && _fDateG <= _eDateG) {
                        _flipSecG = parseInt(_ninaFlipDurG.value) || 0;
                    }
                }
            }
            rS = Math.max(0, rS - _flipSecG);
            // Sottrai il tempo HDR lockato dal budget disponibile per i frame principali.
            // Si entra in questo percorso SOLO se il conteggio HDR è lockato — l'utente
            // ha fissato quante pose HDR vuole, e il generatore deve rispettarlo.
            // Se solo l'esposizione è lockata (non il conteggio), il peso HDR viene
            // già gestito da _hdrEeS nel ciclo successivo, usando il valore lockato.
            let hdrLockedSec = 0;
            fL.forEach(f => {
                if (f.id.includes('dark') || f.id.includes('bias')) return;
                let _hdrRowRs = document.getElementById(`${f.id}-hdr-row`);
                if (!_hdrRowRs || _hdrRowRs.style.display === 'none' || _hdrRowRs.dataset.hdrUserOff === '1') return;
                let _hdrCLock = document.getElementById(`${f.id}-hdr-count-lock`);
                let _hdrCLocked = _hdrCLock && _hdrCLock.classList.contains('locked');
                // Solo il lock sul CONTEGGIO attiva la sottrazione dal budget
                if (_hdrCLocked) {
                    let _hdrC = parseInt((document.getElementById(`${f.id}-hdr-count`)||{}).value)||0;
                    let _hdrExpEl = document.getElementById(`${f.id}-hdr-exp`);
                    let _hdrE = parseInt((_hdrExpEl||{}).value)||0;
                    // Se l'exp HDR è vuoto/0, usa il default suggerito per non
                    // sottostimare il tempo riservato (altrimenti le pose normali
                    // non si ridistribuiscono correttamente).
                    if (_hdrE <= 0) _hdrE = parseInt((_hdrExpEl||{}).dataset?.hdrDefault) || 0;
                    hdrLockedSec += _hdrC * (_hdrE + _lightOvhG);
                    // Includi anche il dither HDR nel budget sottratto
                    let _hdrDChk  = document.getElementById(`${f.id}-hdr-dither`);
                    let _hdrDFreq = parseInt((document.getElementById(`${f.id}-hdr-dfreq`)||{}).value)||4;
                    if (_hdrDChk && _hdrDChk.checked && _hdrDFreq > 0) {
                        hdrLockedSec += Math.floor(_hdrC / _hdrDFreq) * dD;
                    }
                }
            });
            let rSMain = Math.max(0, rS - hdrLockedSec);
            if (rSMain <= 0) { mostraAvviso(t("alert_calib"), "warn"); return; }
            
            let aL = []; fL.forEach(f => { if (!f.id.includes('dark') && !f.id.includes('bias')) { let c = document.getElementById(`${f.id}-check`); if (c && c.checked) aL.push(f); } });
            if (aL.length === 0) { mostraAvviso(t("alert_nolight"), "warn"); return; }

            let w = {};
            if (!isM) w[aL[0].id] = 1.0;
            else {
                let narrowL = aL.filter(f => f.id.includes('ha') || f.id.includes('oiii') || f.id.includes('sii'));
                let broadL  = aL.filter(f => !f.id.includes('ha') && !f.id.includes('oiii') && !f.id.includes('sii'));
                let hNarrow = narrowL.length > 0;
                let hBroad  = broadL.length > 0;
                let hL      = aL.some(f => f.id === 'm-l');

                if (!hNarrow) {
                    // ── Solo broadband (LRGB completo, parziale, singolo) ──
                    if (hL) {
                        // L=1 parte, ogni RGB presente=1/3 parte — normalizza
                        let rgbSel = broadL.filter(f => f.id !== 'm-l');
                        let total = 1 + rgbSel.length * (1/3);
                        w['m-l'] = 1 / total;
                        rgbSel.forEach(f => w[f.id] = (1/3) / total);
                    } else {
                        // Nessuna L: pesi uguali (es. solo R+G, solo RGB)
                        let eq = 1.0 / aL.length; aL.forEach(f => w[f.id] = eq);
                    }

                } else if (!hBroad) {
                    // ── Solo narrowband (OSH): pesi uguali, nessun warning ──
                    let eq = 1.0 / aL.length; aL.forEach(f => w[f.id] = eq);

                } else {
                    // ── Mix broadband + narrow: WARNING ──
                    // L=1 parte, ogni RGB=1/3, ogni narrow=1 — normalizza
                    let total = 0;
                    if (hL) total += 1;
                    broadL.filter(f => f.id !== 'm-l').forEach(f => total += 1/3);
                    narrowL.forEach(f => total += 1);
                    if (hL) w['m-l'] = 1 / total;
                    broadL.filter(f => f.id !== 'm-l').forEach(f => w[f.id] = (1/3) / total);
                    narrowL.forEach(f => w[f.id] = 1 / total);

                    let modal = document.getElementById('mixed-filter-modal');
                    let body  = document.getElementById('mixed-filter-body');
                    if (modal && body) { body.innerHTML = t('mixed_filter_warn'); modal.style.display = 'block'; }
                }
            }

            // ── Categoria target (coerente con fov.js) ──────────────────────────
            let _objNameG = (targetSelezionato.name || '').toUpperCase();
            let _nG = _objNameG.replace(/\s+/g, '');
            let _tLowG = targetSelezionato.type ? targetSelezionato.type.toLowerCase() : '';
            let _catG = null;
            if (_nG.startsWith('SH2') || _objNameG.startsWith('SH 2-')) _catG = 'sh2';
            else if (_nG.startsWith('LBN')) _catG = 'lbn';
            else if (_nG.startsWith('LDN')) _catG = 'ldn';
            else if (_nG.startsWith('VDB')) _catG = 'vdb';
            else if (_tLowG.includes('supernova') || _tLowG.includes('snr')) _catG = 'snr';
            else if (_tLowG.includes('planetari') || _tLowG.includes('planetary')) _catG = 'planetaria';
            else if (_tLowG.includes('galassi') || _tLowG.includes('galaxy')) _catG = 'galassia';
            else if (_tLowG.includes('globulare') || _tLowG.includes('globular')) _catG = 'globulare';
            else if (_tLowG.includes('aperto') || _tLowG.includes('open cluster')) _catG = 'aperto';
            else if (_tLowG.includes('h ii') || _tLowG.includes('emissio') || _tLowG.includes('emission')) _catG = 'hii';
            else if (_tLowG.includes('riflessione') || _tLowG.includes('reflection')) _catG = 'vdb';
            else if (_tLowG.includes('oscura') || _tLowG.includes('dark')) _catG = 'ldn';

            // Tabella esposizioni default per categoria
            const _catExpMap = {
                sh2: 300, lbn: 180, ldn: 120, vdb: 180, snr: 300,
                hii: 180, galassia: 120, planetaria: 60, globulare: 30, aperto: 60
            };
            // HDR: esposizione breve per categorie ad alto contrasto
            const _catHdrMap = { planetaria: 30, globulare: 15 };
            // Dither: 3 per Sh2, 4 per tutto il resto
            let _dFreqG = (_catG === 'sh2') ? 3 : 4;
            let _hdrExpG = _catHdrMap[_catG] || 0;
            // Oggetti con campo hdr nel database: sovrascrivono il valore di categoria
            if (targetSelezionato && targetSelezionato.hdr) {
                _hdrExpG = targetSelezionato.hdr;
            }

            let dD = parseInt(document.getElementById('dither-duration').value)||0;

            // Mostra righe HDR (la frequenza dither resta sempre manuale,
            // _dFreqG è usato solo come fallback nei calcoli budget se il campo è vuoto)
            aggiornaRigheHDR(_hdrExpG);

            // ── LUMINANZA (m-l): esposizione calibrata per categoria + correzione magnitudine ────────────────
            // Logica separata dalla base dei filtri RGB/narrowband perché L satura molto prima.
            //
            // Tabella base L per categoria (aggiornata 2026-03):
            //   planetaria / globulare → 20s  (nuclei compatti, altissima brillanza superficiale)
            //   aperto                 → 30s  (campo stellare denso, stelle brillanti)
            //   galassia               → 30s  + correzione mag (vedi sotto)
            //   hii / snr / vdb        → 90s  (nebulosa diffusa, brillanza media)
            //   sh2 / lbn / ldn        → 120s (oggetti faint, massimo segnale L utile)
            //   sconosciuto / default  → 30s  (conservativo)
            //
            // Correzione magnitudine (solo galassie): +5s per ogni punto mag > 8, cap 180s.
            //   es. mag 10 → 30+10=40s | mag 12 → 30+20=50s | mag 20 → 30+60=90s
            //
            // Il lucchetto su Secs ha sempre la precedenza su tutto.
            const _lumBaseMap = {
                planetaria: 20, globulare: 20,
                aperto: 30,
                galassia: 30,
                hii: 90, snr: 90, vdb: 90,
                sh2: 120, lbn: 120, ldn: 120
            };
            let _lumBase = (_lumBaseMap[_catG] !== undefined) ? _lumBaseMap[_catG] : 30;
            // Correzione magnitudine per galassie
            if (_catG === 'galassia' && targetSelezionato) {
                let _magRaw = targetSelezionato.mag;
                if (_magRaw && _magRaw !== 'N/D' && _magRaw !== '--') {
                    let _magMatch = _magRaw.toString().match(/([+\-]?\d+\.?\d*)/);
                    if (_magMatch) {
                        let _magV = parseFloat(_magMatch[1]);
                        if (_magV > 8) _lumBase = Math.min(180, _lumBase + Math.round((_magV - 8) * 5));
                    }
                }
            }
            // ────────────────────────────────────────────────────────────────────────────────────────────────

            // ── Pass 1: sottrai dal budget i filtri con count bloccato ────────────
            // Per ogni filtro Light con lucchetto pose attivo, calcola il tempo
            // che consuma (pose × exp + overhead + dither) e sottrailo da rSMain.
            // Il residuo viene redistribuito tra i filtri liberi con pesi normalizzati.
            let countLockedSec = 0;
            aL.forEach(f => {
                let _cLockP1 = document.getElementById(`${f.id}-count-lock`);
                if (!_cLockP1 || !_cLockP1.classList.contains('locked')) return;
                let _lcP1 = parseInt(document.getElementById(`${f.id}-count`).value) || 0;
                // Calcola eS per questo filtro (rispettando il lucchetto exp se presente)
                let _baseExpP1 = (_catExpMap[_catG] !== undefined) ? _catExpMap[_catG] : 180;
                let _eSP1 = f.id === 'm-l' ? _lumBase
                           : (f.id.includes('ha') || f.id.includes('oiii') || f.id.includes('sii')) ? Math.max(_baseExpP1, 300)
                           : _baseExpP1;
                let _expLockP1 = document.getElementById(`${f.id}-lock`);
                if (_expLockP1 && _expLockP1.classList.contains('locked'))
                    _eSP1 = parseInt(document.getElementById(`${f.id}-exp`).value) || _eSP1;
                // Dither per questo filtro
                let _dChkP1 = document.getElementById(`${f.id}-dither`);
                let _dFrqP1 = parseInt((document.getElementById(`${f.id}-dfreq`)||{}).value) || _dFreqG;
                let _ditherP1 = (_dChkP1 && _dChkP1.checked && _dFrqP1 > 0) ? Math.floor(_lcP1 / _dFrqP1) * dD : 0;
                countLockedSec += _lcP1 * (_eSP1 + _lightOvhG) + _ditherP1;
            });

            let rSUnlocked = Math.max(0, rSMain - countLockedSec);
            let _countLockOverflow = countLockedSec > rSMain;

            // Normalizza i pesi solo sui filtri NON bloccati nel count
            let _totalUnlockedW = 0;
            aL.forEach(f => {
                let _cL = document.getElementById(`${f.id}-count-lock`);
                if (!_cL || !_cL.classList.contains('locked')) _totalUnlockedW += (w[f.id] || 0);
            });
            // ─────────────────────────────────────────────────────────────────────

            aL.forEach(f => {
                let _baseExp = (_catExpMap[_catG] !== undefined) ? _catExpMap[_catG] : 180;
                let eS;
                if (f.id === 'm-l') eS = _lumBase;
                else if (f.id.includes('ha') || f.id.includes('oiii') || f.id.includes('sii')) eS = Math.max(_baseExp, 300);
                else eS = _baseExp;

                // --- LOGICA DEL LUCCHETTO ---
                let lockEl = document.getElementById(`${f.id}-lock`);
                if (lockEl && lockEl.classList.contains('locked')) {
                    eS = parseInt(document.getElementById(`${f.id}-exp`).value) || eS;
                }

                // Dither per-filtro: usa freq da categoria
                let dChkF = document.getElementById(`${f.id}-dither`);
                let uD = dChkF && dChkF.checked;
                let dFrqEl = document.getElementById(`${f.id}-dfreq`);
                let dF = parseInt(dFrqEl ? dFrqEl.value : _dFreqG) || _dFreqG;
                // eeS include overhead per-frame + dither frazionario
                let eeS = eS + _lightOvhG + (uD && dF > 0 ? dD / dF : 0);
                document.getElementById(`${f.id}-exp`).value = eS;

                // Se la riga HDR è attiva e non completamente lockata, riserva il suo
                // costo nel denominatore prima di calcolare le pose light — altrimenti
                // i frame HDR vengono aggiunti sopra il budget causando sforamento.
                let _hdrRowGen = document.getElementById(`${f.id}-hdr-row`);
                let _hdrActive = _hdrRowGen && _hdrRowGen.style.display !== 'none' && _hdrRowGen.dataset.hdrUserOff !== '1';
                let _hdrCountLock = _hdrActive ? document.getElementById(`${f.id}-hdr-count-lock`) : null;
                let _hdrCountIsLocked = _hdrCountLock && _hdrCountLock.classList.contains('locked');
                let _hdrEeS = 0;
                if (_hdrActive && !_hdrCountIsLocked) {
                    // Costo stimato per frame HDR: exp + overhead + quota dither HDR
                    let _hdrExpVal = parseInt((document.getElementById(`${f.id}-hdr-exp`) || {}).value) || _hdrExpG;
                    let _hdrDChk   = document.getElementById(`${f.id}-hdr-dither`);
                    let _hdrDF     = parseInt((document.getElementById(`${f.id}-hdr-dfreq`) || {}).value) || 4;
                    let _hdrUD     = _hdrDChk && _hdrDChk.checked;
                    // Peso HDR nel denominatore: 0.3 frame HDR per ogni frame light
                    _hdrEeS = 0.3 * (_hdrExpVal + _lightOvhG + (_hdrUD && _hdrDF > 0 ? dD / _hdrDF : 0));
                }

                // ── Pass 2: conta pose rispettando lock e budget redistribuito ──
                let _cLockP2 = document.getElementById(`${f.id}-count-lock`);
                let _countIsLockedP2 = _cLockP2 && _cLockP2.classList.contains('locked');
                let _countEl2 = document.getElementById(`${f.id}-count`);

                let _mainComputedCount;
                if (_countIsLockedP2) {
                    // Count bloccato: usa il valore inserito dall'utente
                    _mainComputedCount = parseInt(_countEl2.value) || 0;
                    // Feedback visivo: bordo rosso se le pose bloccate sforano il budget
                    if (_countEl2) _countEl2.style.outline = _countLockOverflow ? '2px solid #ff4444' : '';
                } else {
                    // Count libero: usa budget residuo con pesi normalizzati
                    let _budgetF = (_totalUnlockedW > 0) ? rSUnlocked * (w[f.id] / _totalUnlockedW) : 0;
                    _mainComputedCount = Math.floor(_budgetF / (eeS + _hdrEeS));
                    // Verifica discreta per evitare sforamenti residui
                    {
                        let _ditherSec2   = uD && dF > 0 ? Math.floor(_mainComputedCount / dF) * dD : 0;
                        let _hdrC2 = _hdrActive && !_hdrCountIsLocked ? Math.max(5, Math.ceil(_mainComputedCount * 0.3)) : 0;
                        let _hdrExpVal2 = _hdrActive ? parseInt((document.getElementById(`${f.id}-hdr-exp`) || {}).value) || _hdrExpG : 0;
                        let _hdrDChk2   = _hdrActive ? document.getElementById(`${f.id}-hdr-dither`) : null;
                        let _hdrDF2     = parseInt((document.getElementById(`${f.id}-hdr-dfreq`) || {}).value) || 4;
                        let _ditherHdrSec2 = _hdrActive && _hdrDChk2 && _hdrDChk2.checked && _hdrDF2 > 0 ? Math.floor(_hdrC2 / _hdrDF2) * dD : 0;
                        let _actualTime2 = _mainComputedCount * (eS + _lightOvhG) + _ditherSec2
                                         + _hdrC2 * (_hdrExpVal2 + _lightOvhG) + _ditherHdrSec2;
                        if (_actualTime2 > _budgetF) _mainComputedCount = Math.max(0, _mainComputedCount - 1);
                    }
                    if (_countEl2) { _countEl2.value = _mainComputedCount; _countEl2.style.outline = ''; }
                }
                // Suggerisci count HDR (30% del count principale, min 5) — rispetta il lucchetto
                if (_hdrActive) {
                    if (!_hdrCountIsLocked) {
                        document.getElementById(`${f.id}-hdr-count`).value = Math.max(5, Math.ceil(_mainComputedCount * 0.3));
                    }
                }
            });
            sincronizzaDarkDaLight();

            fL.forEach(f => { 
                if (!f.id.includes('dark') && !f.id.includes('bias')) { 
                    let c = document.getElementById(`${f.id}-check`); 
                    if (c && !c.checked) { 
                        document.getElementById(`${f.id}-count`).value = 0; 
                        let lockEl = document.getElementById(`${f.id}-lock`);
                        if (!lockEl || !lockEl.classList.contains('locked')) {
                            document.getElementById(`${f.id}-exp`).value = f.dE; 
                        }
                    } 
                } 
            });
            calcolaTempi();
            window._sequenzaGenerata = true;
            // NON resettiamo _afModoManuale qui: se l'utente ha inserito il numero
            // manualmente, vogliamo che rimanga tale anche dopo la rigenerazione.
        }

        function aggiornaFiltriNina() {
            let isM = document.getElementById('sensor-type').value === 'mono', c = document.getElementById('nina-filters-container'); if (!c) return;
            c.innerHTML = '';
            if (!isM) { c.innerHTML = `<span style="color:#aaa; font-size:0.9em;">${t('nina_osc_camera')}</span>`; return; }
            framesMono.forEach(f => {
                if (!f.id.includes('dark') && !f.id.includes('bias')) {
                    // Campo vuoto + suggerimento grigio (nome standard) se il nome non è assegnato
                    let _nf = adpNomeFiltro(f.id, null);
                    let savedName = _nf.standard ? '' : _nf.nome;
                    let d = document.createElement('div'); d.style = "display: flex; align-items: center; justify-content: space-between; font-size: 0.85em; background: #1a1a1a; padding: 5px 10px; border-radius: 4px; border: 1px solid #444;";
                    d.innerHTML = `<label style="color:#aaa; width:auto; margin:0; font-weight:bold;">${f.name}</label><input type="text" id="nina-name-${f.id}" value="${savedName}" placeholder="${_ADP_NOME_STD[f.id] || ''}" onchange="salvaFiltroNina('${f.id}')" style="width: 80px!important; padding: 4px!important; font-size: 0.9em; background: #222; border-color: #555;">`;
                    c.appendChild(d);
                }
            });
        }
        function salvaFiltroNina(id) {
            let nuovoNome = document.getElementById(`nina-name-${id}`).value.trim();
            localStorage.setItem('nina_filter_' + id, nuovoNome);
            let lbl = document.getElementById(id + '-label');
            if (lbl) { let _f = framesMono.find(x => x.id === id); lbl.innerText = nuovoNome || (_f ? _f.name : id); }
            let proInput = document.getElementById(`pro-nina-name-${id}`);
            if (proInput) proInput.value = nuovoNome;
        }

/* --- LOGICA PLANCIA PRO --- */
        /* --- LOGICA PLANCIA PRO --- */
        function aggiornaFiltriNinaPro() {
            let isM = document.getElementById('sensor-type').value === 'mono';
            let c = document.getElementById('pro-nina-filters-container'); 
            if (!c) return;
            c.innerHTML = '';
            
            if (!isM) { 
                c.innerHTML = `<span style="color:#aaa; font-size:0.9em;">${t('nina_osc_no_map')}</span>`; 
                return; 
            }
            
            framesMono.forEach(f => {
                if (!f.id.includes('dark') && !f.id.includes('bias')) {
                    // Campo vuoto + suggerimento grigio (nome standard) se il nome non è assegnato
                    let _nf = adpNomeFiltro(f.id, null);
                    let savedName = _nf.standard ? '' : _nf.nome;
                    let d = document.createElement('div'); 
                    d.style = "display: flex; align-items: center; justify-content: space-between; font-size: 0.85em; background: #1a1a1a; padding: 5px 10px; border-radius: 4px; border: 1px solid #444;";
                    d.innerHTML = `<label style="color:#aaa; width:auto; margin:0; font-weight:bold;">${f.name}</label><input type="text" id="pro-nina-name-${f.id}" value="${savedName}" placeholder="${_ADP_NOME_STD[f.id] || ''}" onchange="salvaFiltroNinaPro('${f.id}')" style="width: 80px!important; padding: 4px!important; font-size: 0.9em; background: #222; border-color: #555; color: #fff;">`;
                    c.appendChild(d);
                }
            });
        }

        function salvaFiltroNinaPro(id) {
            let nuovoNome = document.getElementById(`pro-nina-name-${id}`).value.trim();
            localStorage.setItem('nina_filter_' + id, nuovoNome);
            let smartInput = document.getElementById(`nina-name-${id}`);
            if (smartInput) smartInput.value = nuovoNome;
            disegnaGrigliaPro();
        }

        // ── NOMI FILTRO: regola unica per report, export N.I.N.A. Smart/PRO e multinotte (30/11/2026) ──
        // Nome assegnato dall'utente se presente; altrimenti nome standard + avviso.
        // Un valore uguale al nome interno (es. "Lum (L)", vecchio precompilato) conta come non assegnato.
        const _ADP_NOME_STD = { 'm-l':'L', 'm-r':'R', 'm-g':'G', 'm-b':'B', 'm-ha':'Ha', 'm-oiii':'OIII', 'm-sii':'SII' };

        // Filtro mono. pre: '' = campi Smart, 'pro-' = campi PRO, null = solo valore salvato.
        // Restituisce { nome, standard } (standard = true se il nome non è stato assegnato).
        function adpNomeFiltro(id, pre) {
            let f = (typeof framesMono !== 'undefined') ? framesMono.find(x => x.id === id) : null;
            let el = (pre === null) ? null
                   : (document.getElementById((pre || '') + 'nina-name-' + id) || document.getElementById('nina-name-' + id));
            let v = el ? el.value : localStorage.getItem('nina_filter_' + id);
            v = (v || '').trim();
            if (v && !(f && v === f.name)) return { nome: v, standard: false };
            return { nome: _ADP_NOME_STD[id] || (f ? f.name : id), standard: true };
        }

        // Filtro OSC dual/quad-band. Restituisce null se non c'è filtro, altrimenti { nome, standard }.
        function adpNomeFiltroOsc(pre) {
            let tipo = (document.getElementById('filter-osc-type') || { value: 'none' }).value;
            if (!tipo || tipo === 'none') return null;
            // Fonte unica: il valore salvato, scritto da tutti e tre i campi (Smart, PRO, finestra del filtro)
            // a ogni modifica; i campi Smart e PRO a schermo non sono sempre allineati tra loro.
            // Solo se non è mai stato salvato nulla si legge il campo della modalità in uso.
            let ls = localStorage.getItem('nina_osc_filter_name');
            let el = document.getElementById((pre || '') + 'nina-osc-filter-name') || document.getElementById('nina-osc-filter-name');
            let v = ((ls !== null) ? ls : (el ? el.value : '')).trim();
            if (v) return { nome: v, standard: false };
            return { nome: tipo === 'dual' ? 'Dual-band' : 'Quad-band', standard: true };
        }

        // Avviso arancione con l'elenco dei filtri senza nome. tipo: 'export' oppure 'report'.
        function adpAvvisoNomiStandard(nomi, tipo) {
            if (!nomi || !nomi.length) return;
            let elenco = [...new Set(nomi)].join(', ');
            let k = (tipo === 'report') ? 'nina_std_names_rpt' : 'nina_std_names_exp';
            let riserva = (tipo === 'report')
                ? 'Filtri senza nome ({f}): usati i nomi standard.'
                : 'Filtri senza nome ({f}): esportati con i nomi standard, verificali in N.I.N.A.';
            let txt = (typeof t === 'function') ? t(k) : k;
            if (!txt || txt === k) txt = riserva;
            mostraAvviso('⚠️ ' + txt.replace('{f}', elenco), 'warn');
        }


        // ── SINCRONIZZAZIONE AUTOFOCUS SMART ↔ PRO ─────────────────────────
        // I campi smart-af-* e pro-af-* sono sempre allineati in tempo reale.
        (function() {
            const pairs = [
                ['smart-af-start',    'pro-af-start'],
                ['smart-af-filter',   'pro-af-filter'],
                ['smart-af-hfr',      'pro-af-hfr'],
                ['smart-af-time',     'pro-af-time'],
                ['smart-af-time-val', 'pro-af-time-val'],
                ['smart-af-temp',     'pro-af-temp'],
                ['smart-af-temp-val', 'pro-af-temp-val'],
                // Budget AF e dithering: sync bidirezionale Smart ↔ PRO
                ['af-duration',       'pro-af-duration'],
                ['af-count',          'pro-af-count'],
                ['dither-duration',   'pro-dither-duration'],
            ];

            function syncEl(from, to) {
                let fEl = document.getElementById(from);
                let tEl = document.getElementById(to);
                if (!fEl || !tEl) return;
                if (fEl.type === 'checkbox') tEl.checked = fEl.checked;
                else tEl.value = fEl.value;
            }

            function attachSync(srcId, dstId) {
                let el = document.getElementById(srcId);
                if (!el) return;
                el.addEventListener('change', () => syncEl(srcId, dstId));
                el.addEventListener('input',  () => syncEl(srcId, dstId));
            }

            document.addEventListener('DOMContentLoaded', function() {
                // Smart → PRO
                pairs.forEach(([s, p]) => attachSync(s, p));
                // PRO → Smart
                pairs.forEach(([s, p]) => attachSync(p, s));
                // Allineamento iniziale: Smart → PRO (Smart ha i default)
                pairs.forEach(([s, p]) => syncEl(s, p));
            });
        })();


        // ── SINCRONIZZAZIONE GAIN/OFFSET PER GRUPPO ─────────────────────
        // Event delegation su document: intercetta qualsiasi input/change
        // anche sugli elementi creati dinamicamente da disegnaGriglia().
        (function() {
            // Gruppi Smart
            const smartLRGB = ['m-l', 'm-r', 'm-g', 'm-b'];
            const smartHOS  = ['m-ha', 'm-oiii', 'm-sii'];
            // Gruppi PRO (indipendenti da Smart)
            const proLRGB   = ['pro-m-l', 'pro-m-r', 'pro-m-g', 'pro-m-b'];
            const proHOS    = ['pro-m-ha', 'pro-m-oiii', 'pro-m-sii'];

            const allGroups = [smartLRGB, smartHOS, proLRGB, proHOS];

            function propagate(changedId, field, value) {
                // Trova il gruppo cui appartiene l'elemento modificato
                for (const group of allGroups) {
                    if (group.includes(changedId)) {
                        group.forEach(id => {
                            if (id === changedId) return;
                            let el = document.getElementById(`${id}-${field}`);
                            if (el) el.value = value;
                        });
                        return;
                    }
                }
            }

            function handler(e) {
                let el = e.target;
                if (!el || el.tagName !== 'INPUT') return;
                let id = el.id; // es. "m-l-gain", "pro-m-r-offset"
                if (!id) return;
                // 9.x: spunta o numero di pose di un filtro → il "primo light attivo" può cambiare
                if (id.endsWith('-check') || id.endsWith('-count')) {
                    _adpSincronizzaGainCalibrazione(id.startsWith('pro-') ? 'pro-' : '');
                    return;
                }
                let field = null;
                if (id.endsWith('-gain'))   field = 'gain';
                if (id.endsWith('-offset')) field = 'offset';
                if (!field) return;
                // Ricostruisce il filterId rimuovendo il suffisso "-gain"/"-offset"
                let filterId = id.slice(0, -(field.length + 1));
                propagate(filterId, field, el.value);
                // 9.x: dark e bias seguono il gain dei light (dopo la propagazione al gruppo)
                if (field === 'gain' && !filterId.includes('dark') && !filterId.includes('bias'))
                    _adpSincronizzaGainCalibrazione(filterId.startsWith('pro-') ? 'pro-' : '');
            }

            document.addEventListener('input',  handler, true);
            document.addEventListener('change', handler, true);
        })();



        // ── Listener cambio data sessione ─────────────────────────────────────
        document.addEventListener('sessionDateChanged', function() {
            // Ricalcola stima AI se c'è un target selezionato
            if (typeof aggiornaAI === 'function' && targetSelezionato) {
                aggiornaAI();
            }
            // Ricalcola tempi se le finestre sono già impostate
            if (typeof calcolaTempi === 'function') {
                calcolaTempi();
            }
            // La sequenza precedente non è più valida con la nuova data
            window._sequenzaGenerata = false;
            window._afModoManuale    = false;
        });

        // ── Gestione modifiche ai campi AF ───────────────────────────────────

        // Chiamata quando l'utente modifica af-duration (non af-count).
        // Se la sequenza è già stata generata, rigenera. Altrimenti warning.
        function _onAfBudgetChange() {
            if (!window._sequenzaGenerata) {
                mostraAvviso(t('af_seq_not_generated'), 'warn');
                return;
            }
            let _tS = (document.getElementById('time-start') || {}).value;
            let _tE = (document.getElementById('time-end')   || {}).value;
            if (targetSelezionato && _tS && _tE) {
                generaSequenzaOttimale();
            }
        }

        // Chiamata quando l'utente scrive direttamente in af-count.
        // Attiva la modalità manuale: la stima automatica non sovrascriverà più.
        function _onAfCountManuale() {
            window._afModoManuale = true;
            if (!window._sequenzaGenerata) {
                mostraAvviso(t('af_seq_not_generated'), 'warn');
                return;
            }
            let _tS = (document.getElementById('time-start') || {}).value;
            let _tE = (document.getElementById('time-end')   || {}).value;
            if (targetSelezionato && _tS && _tE) {
                generaSequenzaOttimale();
            }
        }

        // Listener su af-duration e af-count — attaccati dopo il DOM
        document.addEventListener('DOMContentLoaded', function() {
            let _durEl = document.getElementById('af-duration');
            if (_durEl) _durEl.addEventListener('input', _onAfBudgetChange);
            let _cntEl = document.getElementById('af-count');
            if (_cntEl) _cntEl.addEventListener('input', _onAfCountManuale);
        });

        // ── Aggiorna i chip del pannello stima AF ────────────────────────────
        // Chiama stimaAFNotturni() e aggiorna le pillole visive nel pannello.
        // Scrive automaticamente af-count in base ai trigger attivi.
        function aggiornaStimaAF() {
            if (typeof stimaAFNotturni !== 'function') return;

            const s = stimaAFNotturni();

            // ── Scrive af-count automaticamente dalla somma dei trigger ──
            // Solo se l'utente NON ha inserito il numero manualmente
            if (!window._afModoManuale) {
                let _afTotCalc = s.afTotale + s.afMeteoMax; // avvio + filtro + termici + HFR
                let _afCountEl = document.getElementById('af-count');
                if (_afCountEl) _afCountEl.value = _afTotCalc;
                let _proAfCountEl = document.getElementById('pro-af-count');
                if (_proAfCountEl) _proAfCountEl.value = _afTotCalc;
            }

            const _chip = (id, txt, show) => {
                let el = document.getElementById(id);
                if (!el) return;
                el.style.display = show ? 'inline-block' : 'none';
                if (show) el.textContent = txt;
            };

            // Chip avvio
            _chip('af-chip-avvio',   t('pro_af_start')   + ': ' + s.afAvvio,   true);
            // Chip filtro (solo se >0)
            _chip('af-chip-filtro',  t('af_filter_lbl')  + ': ' + s.afFiltro,  s.afFiltro > 0);
            // Chip termici (solo se trigger temp attivo)
            const trigTempOn = document.getElementById('smart-af-temp') &&
                               document.getElementById('smart-af-temp').checked;
            _chip('af-chip-termici', t('af_thermal_lbl') + ': ' + s.afTermici, trigTempOn);
            // Chip meteo/HFR (solo se trigger HFR attivo e stima > 0)
            const mostraMeteo = s.afMeteoMax > 0;
            _chip('af-chip-meteo',
                t('pro_af_hfr') + ': ' + s.afMeteoMin + '–' + s.afMeteoMax,
                mostraMeteo);

            // Badge confidenza
            let confEl = document.getElementById('af-chip-confidenza');
            if (confEl) {
                const colore = s.confidenza === 'high'   ? '#44ff88'
                             : s.confidenza === 'medium' ? '#ffaa00'
                             :                             '#ff6644';
                const label  = s.confidenza === 'high'   ? t('af_confidence_high')
                             : s.confidenza === 'medium' ? '⚠ ' + t('af_thermal_lbl')
                             :                             '⚠ ' + t('af_confidence_low');
                confEl.style.color = colore;
                confEl.textContent = label;
            }

            // ── Warning contestuali ───────────────────────────────────────────
            const warnEl   = document.getElementById('af-warning-box');
            const suggestEl = document.getElementById('af-suggest-box');
            const warnings  = [];
            const suggests  = [];

            if (s.warnNoTrigger) {
                warnings.push(t('af_warn_no_trigger'));
            } else {
                // Warning termica: escursione significativa senza trigger temp
                if (s.warnThermal) {
                    const _ota = t('af_ota_' + (s.otaType || 'apo')) || s.otaType;
                    warnings.push(
                        t('af_warn_thermal')
                            .replace('{delta}', s.warnThermalDelta)
                            .replace('{ota}',   _ota)
                            .replace('{dt}',    s.deltaT)
                            .replace('{n}',     s.warnThermalN)
                    );
                }
                // Warning filtro: mono con filtri senza trigger filtro
                if (s.warnFilter) {
                    warnings.push(
                        t('af_warn_filter').replace('{n}', s.warnFilterN)
                    );
                }
                // Suggerimento: HFR attivo ma meteo stabile
                if (s.suggestHfrStable) {
                    suggests.push(t('af_suggest_hfr_stable'));
                }
            }

            if (warnEl) {
                warnEl.textContent = warnings.join(' — ');
                warnEl.style.display = warnings.length > 0 ? 'block' : 'none';
            }
            if (suggestEl) {
                suggestEl.textContent = suggests.join(' — ');
                suggestEl.style.display = suggests.length > 0 ? 'block' : 'none';
            }

            // ── Testo spiegazione ragionamento ────────────────────────────
            const _lg = typeof lang !== 'undefined' ? lang : 'it';
            const parti = [];

            // Riga configurazione OTA (sempre presente)
            const _otaLblExp = t('af_ota_' + (s.otaType || 'apo')) || s.otaType;
            const _configLine = s.deltaT < 10
                ? (_lg === 'it' ? `Configurazione: ${_otaLblExp} (soglia ΔT ${s.deltaT}°C). `
                 : _lg === 'en' ? `Configuration: ${_otaLblExp} (ΔT threshold ${s.deltaT}°C). `
                 : _lg === 'es' ? `Configuración: ${_otaLblExp} (umbral ΔT ${s.deltaT}°C). `
                 :                `配置：${_otaLblExp}（ΔT阈值${s.deltaT}°C）。`)
                : '';

            // 1. Avvio
            if (s.afAvvio > 0) {
                parti.push(_lg === 'it' ? '1 AF all\'avvio sequenza'
                         : _lg === 'en' ? '1 AF at sequence start'
                         : _lg === 'es' ? '1 AF al inicio de secuencia'
                         :                '1次序列启动AF');
            }

            // 2. Cambio filtro
            if (s.afFiltro > 0 && typeof framesMono !== 'undefined') {
                const isPro2 = document.getElementById('mode-pro-section') &&
                               document.getElementById('mode-pro-section').style.display !== 'none';
                const pfx2 = isPro2 ? 'pro-' : '';
                let nomiAttivi = [];
                framesMono.forEach(f => {
                    if (f.id.includes('dark') || f.id.includes('bias')) return;
                    const cntEl = document.getElementById(`${pfx2}${f.id}-count`);
                    if (cntEl && parseInt(cntEl.value) > 0) nomiAttivi.push(f.name);
                });
                parti.push(_lg === 'it' ? `${s.afFiltro} AF cambio filtro (${nomiAttivi.length} filtri: ${nomiAttivi.join(', ')})`
                         : _lg === 'en' ? `${s.afFiltro} filter-change AF (${nomiAttivi.length} filters: ${nomiAttivi.join(', ')})`
                         : _lg === 'es' ? `${s.afFiltro} AF cambio filtro (${nomiAttivi.length} filtros: ${nomiAttivi.join(', ')})`
                         :                `${s.afFiltro}次换镜AF（${nomiAttivi.length}个：${nomiAttivi.join('、')}）`);
            }

            // 3. Termici — solo se trigger temperatura attivo
            const _trigTempAct = document.getElementById('smart-af-temp') &&
                                 document.getElementById('smart-af-temp').checked;
            if (_trigTempAct && s.deltaT < 10) {
                let _tMin = null, _tMax = null;
                if (typeof datiMeteo !== 'undefined' && datiMeteo &&
                    datiMeteo.temperature_2m && datiMeteo.time) {
                    const _tSv = (document.getElementById('time-start') || {}).value;
                    const _tEv = (document.getElementById('time-end')   || {}).value;
                    if (_tSv && _tEv && typeof getSessionDate === 'function' && typeof parseMeteoTime === 'function') {
                        const _sd = getSessionDate();
                        const [_sh, _sm] = _tSv.split(':').map(Number);
                        const [_eh, _em] = _tEv.split(':').map(Number);
                        let _nS = new Date(_sd); _nS.setHours(_sh, _sm, 0, 0);
                        let _nE = new Date(_sd); _nE.setHours(_eh, _em, 0, 0);
                        if (_nE <= _nS) _nE.setDate(_nE.getDate() + 1);
                        datiMeteo.time.forEach((ts, i) => {
                            const ora = parseMeteoTime(ts);
                            if (ora < _nS || ora > _nE) return;
                            const tmp = datiMeteo.temperature_2m[i];
                            if (tmp === null || tmp === undefined) return;
                            if (_tMin === null || tmp < _tMin) _tMin = tmp;
                            if (_tMax === null || tmp > _tMax) _tMax = tmp;
                        });
                    }
                }
                const _escurs = (_tMin !== null && _tMax !== null) ? (_tMax - _tMin) : null;
                if (s.afTermici > 0) {
                    const _tempStr = (_tMin !== null && _tMax !== null)
                        ? (_lg === 'it' ? ` (da ${Math.round(_tMax)}°C a ${Math.round(_tMin)}°C)`
                         : _lg === 'en' ? ` (from ${Math.round(_tMax)}°C to ${Math.round(_tMin)}°C)`
                         : _lg === 'es' ? ` (de ${Math.round(_tMax)}°C a ${Math.round(_tMin)}°C)`
                         :                `（${Math.round(_tMax)}°C至${Math.round(_tMin)}°C）`)
                        : '';
                    parti.push((_lg === 'it' ? `${s.afTermici} AF termico`
                               : _lg === 'en' ? `${s.afTermici} thermal AF`
                               : _lg === 'es' ? `${s.afTermici} AF térmico`
                               :                `${s.afTermici}次热致AF`) + _tempStr);
                } else if (_escurs !== null) {
                    parti.push(_lg === 'it' ? `0 AF termici (escursione ${_escurs.toFixed(1)}°C < soglia ${s.deltaT}°C)`
                             : _lg === 'en' ? `0 thermal AF (range ${_escurs.toFixed(1)}°C < threshold ${s.deltaT}°C)`
                             : _lg === 'es' ? `0 AF térmicos (rango ${_escurs.toFixed(1)}°C < umbral ${s.deltaT}°C)`
                             :                `0次热致AF（${_escurs.toFixed(1)}°C < ${s.deltaT}°C）`);
                }
            }

            // 4. HFR/meteo
            if (s.afMeteoMax > 0) {
                parti.push(_lg === 'it' ? `0–${s.afMeteoMax} AF probabili da variabilità atmosferica`
                         : _lg === 'en' ? `0–${s.afMeteoMax} probable AF from atmospheric variability`
                         : _lg === 'es' ? `0–${s.afMeteoMax} AF probables por variabilidad atmosférica`
                         :                `0–${s.afMeteoMax}次概率AF`);
            }

            // Totale
            const afDurV = parseInt((document.getElementById('af-duration') || {}).value) || 0;
            const totMin = afDurV > 0 ? Math.round((s.afTotale * afDurV) / 60) : 0;
            const _totLine = afDurV > 0 && s.afTotale > 0
                ? (' — ' + (_lg === 'it' ? `Totale: ${s.afTotale} AF × ${afDurV}s = ${totMin}m sottratti`
                           : _lg === 'en' ? `Total: ${s.afTotale} AF × ${afDurV}s = ${totMin}m subtracted`
                           : _lg === 'es' ? `Total: ${s.afTotale} AF × ${afDurV}s = ${totMin}m restados`
                           :                `合计：${s.afTotale}×${afDurV}s=${totMin}m`))
                : '';

            const _intro = _lg === 'it' ? 'Stima: '
                         : _lg === 'en' ? 'Estimate: '
                         : _lg === 'es' ? 'Estimación: '
                         :                '估算：';

            const testo = parti.length > 0
                ? _configLine + _intro + parti.join(' · ') + _totLine
                : _configLine + (_lg === 'it' ? 'Nessun trigger AF attivo.'
                               : _lg === 'en' ? 'No active AF triggers.'
                               : _lg === 'es' ? 'Sin disparadores AF activos.'
                               :                '无激活AF触发器。');

            let spiegEl = document.getElementById('af-stima-spiegazione');
            if (spiegEl) {
                spiegEl.textContent = testo;
                spiegEl.style.display = 'block';
            }
        }

        // ── Rotazione smartphone: mantiene in vista la sezione che si stava guardando ──
        // Causa del salto: ruotando cambia la larghezza, i contenuti sopra si ridispongono
        // e cambiano altezza, ma il browser conserva lo scroll in pixel → si finisce più in basso.
        // Soluzione: memorizza l'elemento in vista (o il campo attivo) e lo ripristina dopo
        // la rotazione. Attivo SOLO su dispositivi touch: nessun effetto su PC.
        (function() {
            if (!window.matchMedia || !window.matchMedia('(pointer: coarse)').matches) return;
            let _anchorEl = null, _anchorTop = 0, _lastW = window.innerWidth;
            let _restoring = false, _saveT = null;

            function _saveAnchor() {
                if (_restoring) return;
                let a = document.activeElement;
                if (!a || a === document.body || a === document.documentElement) {
                    // Punto a metà schermo: evita la navbar sticky in alto
                    a = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
                }
                if (!a || a === document.body || a === document.documentElement) return;
                _anchorEl  = a;
                _anchorTop = a.getBoundingClientRect().top;
            }

            window.addEventListener('scroll', function() {
                clearTimeout(_saveT);
                _saveT = setTimeout(_saveAnchor, 150);
            }, { passive: true });
            document.addEventListener('focusin', _saveAnchor);

            function _onResize() {
                // La rotazione cambia la larghezza; la tastiera no → la tastiera non attiva il ripristino
                if (window.innerWidth === _lastW) return;
                _lastW = window.innerWidth;
                if (!_anchorEl || !document.body.contains(_anchorEl)) return;
                _restoring = true;
                clearTimeout(_saveT);
                let el = _anchorEl, relTop = _anchorTop;
                // Due passaggi: il layout mobile si assesta in più frame dopo la rotazione
                [250, 600].forEach(function(ms) {
                    setTimeout(function() {
                        let off = Math.max(80, Math.min(relTop, window.innerHeight * 0.5));
                        let y = el.getBoundingClientRect().top + window.scrollY - off;
                        window.scrollTo(0, Math.max(0, y));
                        if (ms === 600) { _restoring = false; _anchorTop = el.getBoundingClientRect().top; }
                    }, ms);
                });
            }
            window.addEventListener('resize', _onResize);
        })();


        // ── Popup numerico (solo smartphone / touch) per la griglia filtri Smart + PRO ──
        // Sostituisce la tastiera di sistema sui campi numerici delle righe .adp-row
        // (Light, Dark, Bias, HDR). Il valore viene scritto nel campo originale e
        // vengono generati gli eventi 'input' e 'change' → calcoli e salvataggi invariati.
        (function() {
            if (!window.matchMedia || !window.matchMedia('(pointer: coarse)').matches) return;

            const STEP = { pose: 10, secs: 10, gain: 10, off: 10, dith: 1 };
            const SEL  = '.adp-row input[type="number"], .adp-row input[type="text"]';
            let _target = null, _val = '', _fresh = true, _kind = '', _pop = null;

            function _tt(k, fb) {
                try { let v = (typeof t === 'function') ? t(k) : ''; return (v && v !== k) ? v : fb; }
                catch (e) { return fb; }
            }

            function _build() {
                _pop = document.createElement('div');
                _pop.id = 'adp-numpad';
                _pop.innerHTML =
                    '<div class="anp-dim"></div>' +
                    '<div class="anp-box">' +
                      '<div class="anp-left">' +
                        '<div class="anp-ttl"></div>' +
                        '<div class="anp-disp">' +
                          '<button type="button" class="anp-step" data-k="minus">−</button>' +
                          '<div class="anp-val"></div>' +
                          '<button type="button" class="anp-step" data-k="plus">+</button>' +
                        '</div>' +
                        '<div class="anp-act">' +
                          '<button type="button" class="anp-b anp-cancel" data-k="cancel"></button>' +
                          '<button type="button" class="anp-b anp-ok" data-k="ok">OK</button>' +
                        '</div>' +
                      '</div>' +
                      '<div class="anp-keys">' +
                        ['1','2','3','4','5','6','7','8','9'].map(d => '<button type="button" class="anp-k" data-k="' + d + '">' + d + '</button>').join('') +
                        '<button type="button" class="anp-k anp-alt anp-spec" data-k="spec">C</button>' +
                        '<button type="button" class="anp-k" data-k="0">0</button>' +
                        '<button type="button" class="anp-k anp-alt" data-k="back">⌫</button>' +
                      '</div>' +
                    '</div>';
                document.body.appendChild(_pop);
                _pop.addEventListener('click', function(e) {
                    if (e.target.classList.contains('anp-dim')) { _close(); return; }
                    let b = e.target.closest('[data-k]');
                    if (b) _press(b.dataset.k);
                });
            }

            function _render() {
                let v = _pop.querySelector('.anp-val');
                v.textContent = _val === '' ? '—' : _val;
                if (_kind === 'secs' && _val !== '' && _val !== 'Auto') {
                    let s = document.createElement('small'); s.textContent = 's'; v.appendChild(s);
                }
            }

            function _press(k) {
                if (k === 'cancel') { _close(); return; }
                if (k === 'ok') { _commit(); return; }
                if (k === 'minus' || k === 'plus') {
                    let n = parseInt(_val, 10); if (isNaN(n)) n = 0;
                    n += (k === 'plus' ? 1 : -1) * (STEP[_kind] || 1);
                    let mn = parseInt(_target.getAttribute('min'), 10);
                    if (!isNaN(mn) && n < mn) n = mn;
                    if (n < 0) n = 0;
                    _val = String(n); _fresh = false; _render(); return;
                }
                if (k === 'spec') {
                    _val = (_kind === 'gain' || _kind === 'off') ? 'Auto' : '';
                    _fresh = true; _render(); return;
                }
                if (k === 'back') {
                    _val = (_val === 'Auto') ? '' : _val.slice(0, -1);
                    _fresh = false; _render(); return;
                }
                // cifra: la prima digitazione sostituisce il valore iniziale
                if (_fresh || _val === 'Auto' || _val === '0') _val = '';
                if (_val.length < 6) _val += k;
                _fresh = false; _render();
            }

            function _commit() {
                if (_target) {
                    _target.value = _val;
                    _target.dispatchEvent(new Event('input',  { bubbles: true }));
                    _target.dispatchEvent(new Event('change', { bubbles: true }));
                }
                _close();
            }

            function _close() {
                if (_pop) _pop.classList.remove('open');
                _target = null;
            }

            function _open(input) {
                if (!_pop) _build();
                let cell = input.closest('.adp-cell');
                let row  = input.closest('.adp-row');
                let m = cell ? cell.className.match(/adp-c-(pose|secs|gain|off|dith)/) : null;
                _kind = m ? m[1] : '';
                let lbl = (cell && cell.dataset.lbl) || '';
                let nameEl = row ? (row.querySelector('.adp-c-name label') ||
                                    row.querySelector('.adp-c-name span:not(:empty)') ||
                                    row.querySelector('.adp-c-name > div')) : null;
                let name = nameEl ? nameEl.textContent.trim() : '';
                _pop.querySelector('.anp-ttl').innerHTML = (name ? name + ' · ' : '') + '<b>' + lbl + '</b>';
                _pop.querySelector('.anp-spec').textContent = (_kind === 'gain' || _kind === 'off') ? 'Auto' : 'C';
                _pop.querySelector('.anp-cancel').textContent = _tt('btn_cancel', 'Annulla');
                _target = input;
                _val = (input.value || '').trim();
                _fresh = true;
                _render();
                _pop.classList.add('open');
            }

            // inputmode="none" impostato prima del focus → la tastiera di sistema non compare
            document.addEventListener('pointerdown', function(e) {
                let el = e.target.closest && e.target.closest(SEL);
                if (el && !el.disabled) el.setAttribute('inputmode', 'none');
            }, true);

            document.addEventListener('focusin', function(e) {
                let el = e.target;
                if (!el.matches || !el.matches(SEL) || el.disabled) return;
                el.setAttribute('inputmode', 'none');
                el.blur();
                _open(el);
            });
        })();
