// ============================================================
// i18n.js — Traduzioni multi-lingua (IT / EN / ES / ZH)
// ============================================================

let lang = localStorage.getItem('ad_lang') || 'it';

        // --- MOTORE MULTI-LINGUA (i18n) ---
        const i18n = {
            it: {
                "manual_btn": "Apri Manuale", "pos_title": "Posizione", "find_place": "Trova Luogo:", "search_place": "Es. Monte Lussari...",
                "lat": "Latitudine:", "lon": "Longitudine:", "apply_coords": "Applica", "env_data": "Dati Ambientali",
                "low_clouds": "Nuvole Basse", "mid_clouds": "Nuvole Medie", "high_clouds": "Nuvole Alte", "moon_poll": "Inq. Lunare",
                "humidity": "Umidità", "seeing_est": "Stima Seeing", "now": "Adesso",
                "hybrid_planetarium": "Planetario Predittivo Ibrido", "solar_system": "Sistema Solare",
                "rec_targets": "Oggetti Consigliati Visibili", "free_search": "Ricerca Libera Oggetto", "search_target": "Es. M31, Pleiadi...",
                "plan_target_btn": "Pianifica", "back_dash": "Torna alla Dashboard", "change_target": "Cambia",
                "dossier": "Dossier Astrofotografico", "type": "Tipologia", "app_mag": "Magnitudine App.", "distance": "Distanza", "wiki_link": "Wikipedia",
                "tactical_tip": "Consiglio Tattico:", "optical_setup": "Setup Ottico", "telescope": "Telescopio:", "focal_len": "Focale (mm):",
                "sensor": "Sensore:", "width": "Larg. W (mm):", "height": "Alet. H (mm):", "fov_calc": "Campo Inquadrato Calcolato",
                "fov_sim": "Simulatore FOV Realistico (DSS2)", "smart_calc": "Calcolatore Sessione Smart",
                "sunset": "Tramonto", "night_start": "Inizio Notte Astr.", "night_end": "Fine Notte Astr.", "sunrise": "Alba",
                "session_date": "Data sessione:", "today_btn": "Oggi", "future_date_meteo_warn": "Dati meteo non disponibili per date future. Calcoli astronomici aggiornati per la data selezionata.", "session_start": "Inizio Sessione:", "session_end": "Fine Sessione:", "sensor_type": "Tipo Sensore:",
                "seq_setup": "Impostazione Sequenza", "gen_seq_btn": "Genera Sequenza Ottimale", "use_frame": "Usa | Frame", "poses_sec": "Pose x Sec.",
                "total": "Totale", "every": "Ogni", "avail_window": "Finestra Disponibile", "acq_time": "Tempo Acquisizione", "res_time": "Tempo Residuo", "time_overflow": "Sforamento tempo!",
                "nina_export_title": "Esportazione N.I.N.A. Advanced Sequencer", "seq_start": "Avvio Sequenza", "cool_cam": "Raffredda Camera a",
                "slew_center": "Slew & Center (Plate Solve)", "start_guide": "Avvia Autoguida", "end_sec": "Fine / Sicurezza", "warm_cam": "Riscalda Camera (Warm Up)",
                "park_mount": "Parcheggia Montatura", "meridian_flip": "Attiva Meridian Flip", "filter_map": "Mappatura Nomi Filtri", "gen_nina_btn": "Genera File per N.I.N.A.",
                "clear": "Sereno", "partly_cloudy": "Poco Nuvoloso", "mostly_cloudy": "Nubi Sparse", "overcast": "Coperto", "daytime": "Giorno",
                "new_moon": "Luna Nuova", "waxing_crescent": "Falce Crescente", "first_quarter": "Primo Quarto", "waxing_gibbous": "Gibbosa Crescente", "full_moon": "Luna Piena", "waning_gibbous": "Gibbosa Calante", "last_quarter": "Ultimo Quarto", "waning_crescent": "Falce Calante",
                "galaxy": "Galassia", "nebula": "Nebulosa", "cluster": "Ammasso", "star": "Stella", "unknown": "Sconosciuta",
                "alert_planetarium": "Scegli prima un bersaglio dal Planetario 🔭!", "alert_noseq": "Nessuna posa calcolata! Clicca prima su 'Genera Sequenza Ottimale'.",
                "alert_calib": "I frame di calibrazione occupano tutto il tempo!", "alert_nolight": "Seleziona almeno un filtro Light.", "alert_times": "Imposta prima gli orari di Inizio e Fine.", "no_target": "Nessun oggetto visibile.", "too_bright": "☀️ Cielo troppo luminoso.", "dso_too_bright": "☀️ Cielo troppo luminoso per il Deep Sky.", "select_opt": "-- Seleziona --",
                "jupiter": "Giove", "mars": "Marte", "venus": "Venere", "moon": "Luna", "sun": "Sole", "weather": "Meteo", "mercury": "Mercurio", "saturn": "Saturno", "uranus": "Urano", "neptune": "Nettuno",
                "mode": "Modalità:", "single_panel": "Scatto Singolo", "mosaic": "Mosaico", "panels": "Pannelli (X, Y):", "overlap": "Sovrapposizione:", "time_per_panel": "Tempo per Pannello", "fov_warning": "L'oggetto è più grande del campo! Valuta un mosaico.", "nina_mosaic_msg": "Modalità Mosaico attiva. Usa il Framing Assistant di N.I.N.A. per le coordinate.",
                "gen_report_btn": "Genera Report Strategico", "report_title": "Dossier Mosaico", "copy_report": "Copia negli Appunti", "copied": "Copiato!", "report_general": "Info Generali Mosaico", "report_strategy": "Strategia Singolo Pannello", "report_plan": "Piano di Scatto (Per Pannello)",
                "info_pos": "Cerca un luogo o inserisci le coordinate. Sotto trovi l'indice di Bortle, l'inquinamento luminoso e le prossime notti; a destra la mappa con il meteo previsto sul posto.",
                "info_env": "Previsioni meteo orarie per l'ora scelta sulla linea temporale (modelli Open-Meteo). Con una data futura i valori sono una previsione per quella notte.",
                "info_planetarium": "Mostra i pianeti e gli oggetti sopra i 30°, anche quelli coperti dal tuo orizzonte personalizzato. Senza profilo d'orizzonte i DSO sono ordinati per altezza; con il profilo, per ore utili della notte. La barra di ogni DSO va dal tramonto all'alba: verde utile, arancio sotto i 30°, rosso non visibile; le ore utili contano solo la notte astronomica, il crepuscolo è attenuato. Il punto cardinale è verde, arancio o rosso se all'ora scelta l'oggetto è libero, entro 3° dal profilo o nascosto (grigio senza profilo). Lo slider copre la notte della data scelta, dalla fine del crepuscolo civile all'alba; le tacche segnano la notte astronomica. Premi ▶ per vederla scorrere.",
                "info_search": "Cerca un oggetto non in lista. Il sistema interrogherà l'università di Strasburgo (SIMBAD) per scaricare le coordinate assolute.",
                "info_setup": "Inquadra il bersaglio sulla mappa. Se è troppo grande, attiva la modalità 'Mosaico' per far dividere automaticamente al sistema i tempi notturni.",
                "info_smart": "Il sistema riempie il tuo buio notturno generando pose ottimali per cluster, galassie o nebulose, calcolando anche le calibrazioni per sensori Mono.",
                "info_dither": "Muove leggermente la montatura tra uno scatto e l'altro per ridurre il rumore. Il sistema sottrarrà i secondi persi dal totale disponibile.",
                "info_hdr_col": "Esposizione breve per la strategia HDR. Usata per catturare il nucleo brillante di nebulose planetarie e ammassi globulari senza saturarlo, da affiancare alle pose lunghe principali. L'algoritmo aggiunge automaticamente un blocco separato nel file N.I.N.A. Il numero di pose HDR è stimato al 50% di quelle principali.",
                "rpt_hdr_note": "Esposizione breve affiancata alle pose principali per recuperare i dettagli nelle aree più luminose (nucleo stellare, centro nebulare) senza saturazione. Il numero di pose HDR è stimato automaticamente al 50% delle pose principali.",
                "info_nina": "Salva un file JSON perfetto. Trascinalo dentro N.I.N.A. (Advanced Sequencer) e la sessione partirà in autonomia totale.",
                "mn_title": "Progettazione Multinotte",
                "mn_warning": "ATTENZIONE: Assicurati che i nomi dei filtri nella 'Mappatura Nomi' (nel pannello principale) corrispondano esattamente a quelli della tua ruota portafiltri in NINA per evitare errori.",
                "mn_target_ai": "Target Consigliato",
                "mn_planned": "Tempo Pianificato",
                "mn_add_night": "Aggiungi Sessione (Notte)",
                "ai_strat_title": "Analisi Strategica",
                "ai_tot_goal": "Obiettivo Totale:",
                "ai_hours": "Ore",
                "ai_plan_btn": "Pianifica Progetto Multi-Notte",
                "mn_sess": "SESSIONE",
                "mn_real_h": "ORE REALI:",
                "mn_start": "INIZIO (> 30°):",
                "mn_end": "FINE (Tramonto/Alba):",
                "mn_filters": "Filtri da riprendere in questa notte:",
                "mn_delete": "Elimina",
                "mn_export": "Export N.I.N.A. Sessione",
                "pro_back": "Torna alla Dashboard Smart",
                "pro_session_start": "Inizio Sessione:",
                "pro_session_end": "Fine Sessione:",
                "pro_overflow": "Sforamento! Dividi in Multi-Notte",
                "pro_triggers": "Triggers & Hardware",
                "pro_preflight": "Pre-Flight",
                "pro_cool_cam": "Raffredda a",
                "pro_auto_rotator": "Rotatore Automatico",
                "pro_start_guide": "Avvia Autoguida",
                "pro_af_title": "Autofocus",
                "pro_af_start": "All'avvio sequenza",
                "pro_af_filter": "Al cambio filtro",
                "pro_af_hfr": "Alla variazione dell'HFR",
                "pro_af_every": "Ogni",
                "pro_af_min": "min",
                "pro_af_temp_lbl": "Variazione",
                "pro_postflight": "Post-Flight",
                "pro_warm_up": "Warm Up Camera",
                "pro_park": "Park Montatura",
                "pro_cover": "Chiudi Cover/Cap",
                "pro_flat": "Accendi Flat Panel",
                "pro_sensor_osc": "Sensore OSC (Color)",
                "pro_sensor_mono": "Sensore Mono",
                "pro_seq_builder": "Calcolatore di Sequenze",
                "pro_export_btn": "Esporta Advanced Sequence (.json)",
                "mn_target_tpt": "Obiettivo Progetto (TPT)",
                "mn_target_ai_label": "Analisi Consigliata",
                "mn_planned_time": "Tempo Pianificato",
                "mn_completed": "% completato"
            },
            en: {
                "manual_btn": "Open Manual", "pos_title": "Location", "find_place": "Find Place:", "search_place": "E.g. Yellowstone...",
                "lat": "Latitude:", "lon": "Longitude:", "apply_coords": "Apply", "env_data": "Env Data",
                "low_clouds": "Low Clouds", "mid_clouds": "Mid Clouds", "high_clouds": "High Clouds", "moon_poll": "Moon Poll.",
                "humidity": "Humidity", "seeing_est": "Seeing Est.", "now": "Now",
                "hybrid_planetarium": "Hybrid Predictive Planetarium", "solar_system": "Solar System",
                "rec_targets": "Recommended Targets", "free_search": "Free Target Search", "search_target": "E.g. M31, Pleiades...",
                "plan_target_btn": "Plan Target", "back_dash": "Back to Dashboard", "change_target": "Change",
                "dossier": "Astrophotography Dossier", "type": "Type", "app_mag": "App. Magnitude", "distance": "Distance", "wiki_link": "Wikipedia",
                "tactical_tip": "Tactical Tip:", "optical_setup": "Optical Setup", "telescope": "Telescope:", "focal_len": "Focal (mm):",
                "sensor": "Sensor:", "width": "Width (mm):", "height": "Height (mm):", "fov_calc": "Calculated Field of View",
                "fov_sim": "Realistic FOV Simulator (DSS2)", "smart_calc": "Smart Session Calculator",
                "sunset": "Sunset", "night_start": "Astr. Night Starts", "night_end": "Astr. Night Ends", "sunrise": "Sunrise",
                "session_date": "Session date:", "today_btn": "Today", "future_date_meteo_warn": "Weather data unavailable for future dates. Astronomical calculations updated for the selected date.", "session_start": "Session Start:", "session_end": "Session End:", "sensor_type": "Sensor Type:",
                "seq_setup": "Sequence Setup", "gen_seq_btn": "Generate Optimal Sequence", "use_frame": "Use | Frame", "poses_sec": "Exposures x Sec",
                "total": "Total", "every": "Every", "avail_window": "Available Window", "acq_time": "Acquisition Time", "res_time": "Residual Time", "time_overflow": "Time Overflow!",
                "nina_export_title": "N.I.N.A. Advanced Sequencer Export", "seq_start": "Sequence Start", "cool_cam": "Cool Camera to",
                "slew_center": "Slew & Center (Plate Solve)", "start_guide": "Start Autoguiding", "end_sec": "End / Safety", "warm_cam": "Warm Up Camera",
                "park_mount": "Park Mount", "meridian_flip": "Enable Meridian Flip", "filter_map": "Filter Name Mapping", "gen_nina_btn": "Generate N.I.N.A. File",
                "clear": "Clear", "partly_cloudy": "Partly Cloudy", "mostly_cloudy": "Mostly Cloudy", "overcast": "Overcast", "daytime": "Daytime",
                "new_moon": "New Moon", "waxing_crescent": "Waxing Crescent", "first_quarter": "First Quarter", "waxing_gibbous": "Waxing Gibbous", "full_moon": "Full Moon", "waning_gibbous": "Waning Gibbous", "last_quarter": "Last Quarter", "waning_crescent": "Waning Crescent",
                "galaxy": "Galaxy", "nebula": "Nebula", "cluster": "Cluster", "star": "Star", "unknown": "Unknown",
                "alert_planetarium": "Choose a target from the Planetarium first 🔭!", "alert_noseq": "No exposures calculated! Click 'Generate Optimal Sequence' first.",
                "alert_calib": "Calibration frames take up all the time!", "alert_nolight": "Select at least one Light filter.", "alert_times": "Please set Start and End times.", "no_target": "No visible objects.", "too_bright": "☀️ Sky is too bright.", "dso_too_bright": "☀️ Sky is too bright for Deep Sky.", "select_opt": "-- Select --",
                "jupiter": "Jupiter", "mars": "Mars", "venus": "Venus", "moon": "Moon", "sun": "Sun", "weather": "Weather", "mercury": "Mercury", "saturn": "Saturn", "uranus": "Uranus", "neptune": "Neptune",
                "mode": "Mode:", "single_panel": "Single Panel", "mosaic": "Mosaic", "panels": "Panels (X, Y):", "overlap": "Overlap:", "time_per_panel": "Time per Panel", "fov_warning": "Target is larger than your FOV! Consider a mosaic.", "nina_mosaic_msg": "Mosaic Mode active. Use N.I.N.A.'s Framing Assistant to generate panel coordinates.",
                "gen_report_btn": "Generate Strategic Report", "report_title": "Mosaic Dossier", "copy_report": "Copy to Clipboard", "copied": "Copied!", "report_general": "General Info", "report_strategy": "Per-Panel Strategy", "report_plan": "Exposure Plan (Per Panel)",
                "info_pos": "Search for a place or enter coordinates. Below you'll find the Bortle index, light pollution and the next nights; on the right, the map with the forecast weather at your location.",
                "info_env": "Hourly weather forecast for the hour selected on the timeline (Open-Meteo models). With a future date, values are a forecast for that night.",
                "info_planetarium": "Shows planets and objects above 30°, including those blocked by your custom horizon. Without a horizon profile DSOs are sorted by altitude; with a profile, by usable hours of the night. Each DSO bar runs from sunset to sunrise: green usable, orange below 30°, red not visible; usable hours count only astronomical night, twilight is dimmed. The compass point is green, orange or red if at the chosen time the object is clear, within 3° of the profile or hidden (grey without a profile). The slider covers the night of the selected date, from the end of civil twilight to dawn; the ticks mark astronomical night. Press ▶ to watch it play.",
                "info_search": "Search any custom object. The system will connect to SIMBAD Strasbourg to download absolute coordinates.",
                "info_setup": "Calculate your FOV. If the target is too big, use 'Mosaic' mode: the system will automatically split your available darkness time.",
                "info_smart": "The system generates optimal exposures based on darkness, target type, and sensor type (Mono or Color).",
                "info_dither": "Shifts the mount slightly between shots to reduce noise. The system subtracts the lost time from your available night window.",
                "info_hdr_col": "Short exposure for HDR strategy. Used to capture the bright core of planetary nebulae and globular clusters without saturating it, alongside the main long exposures. The algorithm automatically adds a separate block in the N.I.N.A. file. HDR frame count is estimated at 50% of the main frames.",
                "rpt_hdr_note": "Short exposure paired with main frames to recover detail in bright areas (stellar core, nebula center) without saturation. HDR frame count is automatically estimated at 50% of main frames.",
                "info_nina": "Export a perfect JSON file. Drag & drop it into N.I.N.A. Advanced Sequencer for a fully autonomous night.",
                "mn_title": "Multi-Night Project Manager",
                "mn_warning": "WARNING: Make sure filter names in 'Filter Mapping' (main panel) exactly match those in your NINA filter wheel to avoid errors.",
                "mn_target_ai": "Recommended Target",
                "mn_planned": "Planned Time",
                "mn_add_night": "Add Session (Night)",
                "ai_strat_title": "Strategic Analysis",
                "ai_tot_goal": "Total Goal:",
                "ai_hours": "Hours",
                "ai_plan_btn": "Plan Multi-Night Project",
                "mn_sess": "SESSION",
                "mn_real_h": "REAL HOURS:",
                "mn_start": "START (> 30°):",
                "mn_end": "END (Dawn/Dusk):",
                "mn_filters": "Filters to capture this night:",
                "mn_delete": "Delete",
                "mn_export": "Export N.I.N.A. Session",
                "pro_back": "Back to Smart Dashboard",
                "pro_session_start": "Session Start:",
                "pro_session_end": "Session End:",
                "pro_overflow": "Overflow! Split into Multi-Night",
                "pro_triggers": "Triggers & Hardware",
                "pro_preflight": "Pre-Flight",
                "pro_cool_cam": "Cool Camera to",
                "pro_auto_rotator": "Auto Rotator",
                "pro_start_guide": "Start Autoguiding",
                "pro_af_title": "Autofocus",
                "pro_af_start": "At sequence start",
                "pro_af_filter": "On filter change",
                "pro_af_hfr": "On HFR increase",
                "pro_af_every": "Every",
                "pro_af_min": "min",
                "pro_af_temp_lbl": "Temp. change",
                "pro_postflight": "Post-Flight",
                "pro_warm_up": "Warm Up Camera",
                "pro_park": "Park Mount",
                "pro_cover": "Close Cover/Cap",
                "pro_flat": "Turn On Flat Panel",
                "pro_sensor_osc": "OSC Sensor (Color)",
                "pro_sensor_mono": "Mono Sensor",
                "pro_seq_builder": "Sequence Builder",
                "pro_export_btn": "Export Advanced Sequence (.json)",
                "mn_target_tpt": "Project Goal (TPT)",
                "mn_target_ai_label": "Recommended Target",
                "mn_planned_time": "Planned Time",
                "mn_completed": "% completed"
            },
            es: {
                "manual_btn": "Abrir Manual", "pos_title": "Ubicación", "find_place": "Buscar Lugar:", "search_place": "Ej. Atacama...",
                "lat": "Latitud:", "lon": "Longitud:", "apply_coords": "Aplicar", "env_data": "Datos Ambientales",
                "low_clouds": "Nubes Bajas", "mid_clouds": "Nubes Medias", "high_clouds": "Nubes Altas", "moon_poll": "Ilum. Lunar",
                "humidity": "Humedad", "seeing_est": "Est. Seeing", "now": "Ahora",
                "hybrid_planetarium": "Planetario Híbrido", "solar_system": "Sistema Solar",
                "rec_targets": "Objetivos Recomendados", "free_search": "Búsqueda Libre", "search_target": "Ej. M31, Pléyades...",
                "plan_target_btn": "Planificar", "back_dash": "Volver al Panel", "change_target": "Cambiar",
                "dossier": "Dosier Fotográfico", "type": "Tipo", "app_mag": "Magnitud", "distance": "Distancia", "wiki_link": "Wikipedia",
                "tactical_tip": "Consejo Táctico:", "optical_setup": "Equipo Óptico", "telescope": "Telescopio:", "focal_len": "Focal (mm):",
                "sensor": "Sensor:", "width": "Ancho (mm):", "height": "Alto (mm):", "fov_calc": "Campo de Visión (FOV)",
                "fov_sim": "Simulador FOV Realista (DSS2)", "smart_calc": "Calculadora de Sesión Smart",
                "sunset": "Atardecer", "night_start": "Inicio Noche Oscura", "night_end": "Fin Noche Oscura", "sunrise": "Amanecer",
                "session_date": "Fecha sesión:", "today_btn": "Hoy", "future_date_meteo_warn": "Datos meteorológicos no disponibles para fechas futuras. Cálculos astronómicos actualizados para la fecha seleccionada.", "session_start": "Inicio Sesión:", "session_end": "Fin Sesión:", "sensor_type": "Tipo de Sensor:",
                "seq_setup": "Configuración de Secuencia", "gen_seq_btn": "Generar Secuencia Óptima", "use_frame": "Usar | Frame", "poses_sec": "Tomas x Seg",
                "total": "Total", "every": "Cada", "avail_window": "Tiempo Disponible", "acq_time": "Tiempo de Captura", "res_time": "Tiempo Restante", "time_overflow": "¡Tiempo excedido!",
                "nina_export_title": "Exportar Secuencia a N.I.N.A.", "seq_start": "Inicio Secuencia", "cool_cam": "Enfriar Cámara a",
                "slew_center": "Apuntar y Centrar (Plate Solve)", "start_guide": "Iniciar Guiado", "end_sec": "Fin / Seguridad", "warm_cam": "Calentar Cámara",
                "park_mount": "Aparcar Montura", "meridian_flip": "Activar Meridian Flip", "filter_map": "Mapeo Nombres de Filtros", "gen_nina_btn": "Generar Archivo N.I.N.A.",
                "clear": "Despejado", "partly_cloudy": "Poco Nublado", "mostly_cloudy": "Nublado", "overcast": "Cubierto", "daytime": "Día",
                "new_moon": "Luna Nueva", "waxing_crescent": "Luna Creciente", "first_quarter": "Cuarto Creciente", "waxing_gibbous": "Gibosa Creciente", "full_moon": "Luna Llena", "waning_gibbous": "Gibosa Menguante", "last_quarter": "Cuarto Menguante", "waning_crescent": "Luna Menguante",
                "galaxy": "Galaxia", "nebula": "Nebulosa", "cluster": "Cúmulo", "star": "Estrella", "unknown": "Desconocido",
                "alert_planetarium": "¡Elige primero un objetivo en el Planetario 🔭!", "alert_noseq": "¡No se han calculado tomas! Haz clic en 'Generar Secuencia Óptima'.",
                "alert_calib": "¡Las tomas de calibración ocupan todo el tiempo!", "alert_nolight": "Selecciona al menos un filtro Light.", "alert_times": "Configura las horas de Inicio y Fin.", "no_target": "No hay objetos visibles.", "too_bright": "☀️ Cielo demasiado brillante.", "dso_too_bright": "☀️ Cielo demasiado brillante para cielo profundo.", "select_opt": "-- Seleccionar --",
                "jupiter": "Júpiter", "mars": "Marte", "venus": "Venus", "moon": "Luna", "sun": "Sol", "weather": "Clima", "mercury": "Mercurio", "saturn": "Saturno", "uranus": "Urano", "neptune": "Neptuno",
                "mode": "Modo:", "single_panel": "Panel Único", "mosaic": "Mosaico", "panels": "Paneles (X, Y):", "overlap": "Solapamiento:", "time_per_panel": "Tiempo por Panel", "fov_warning": "¡El objeto es más grande que tu campo visual! Considera un mosaico.", "nina_mosaic_msg": "Modo Mosaico activo. Utiliza el Framing Assistant de N.I.N.A. para crear las coordenadas de los paneles.",
                "gen_report_btn": "Generar Informe Estratégico", "report_title": "Dosier Mosaico", "copy_report": "Copiar al Portapapeles", "copied": "¡Copiado!", "report_general": "Info General", "report_strategy": "Estrategia por Panel", "report_plan": "Plan de Captura",
                "info_pos": "Busca un lugar o introduce las coordenadas. Debajo encontrarás el índice de Bortle, la contaminación lumínica y las próximas noches; a la derecha, el mapa con el tiempo previsto en tu ubicación.",
                "info_env": "Previsión meteorológica horaria para la hora elegida en la línea temporal (modelos Open-Meteo). Con una fecha futura, los valores son una previsión para esa noche.",
                "info_planetarium": "Muestra los planetas y objetos por encima de 30°, también los tapados por tu horizonte personalizado. Sin perfil de horizonte los DSO se ordenan por altura; con perfil, por horas útiles de la noche. La franja de visibilidad de cada DSO va del atardecer al amanecer: verde útil, naranja por debajo de 30°, rojo no visible; las horas útiles cuentan solo la noche astronómica, el crepúsculo aparece atenuado. El punto cardinal es verde, naranja o rojo si a la hora elegida el objeto está libre, a menos de 3° del perfil u oculto (gris sin perfil). La barra cubre la noche de la fecha elegida, desde el final del crepúsculo civil hasta el amanecer; las marcas señalan la noche astronómica. Pulsa ▶ para verla avanzar.",
                "info_search": "Busca cualquier objeto. La IA conectará con SIMBAD para descargar las coordenadas.",
                "info_setup": "Si el objeto es más grande que tu sensor, usa Mosaico. La IA dividirá el tiempo nocturno.",
                "info_smart": "La IA asigna tiempos ideales basados en tus horas de oscuridad y tu tipo de cámara.",
                "info_dither": "El Dithering reduce el ruido. La IA restará los segundos perdidos de tu tiempo total.",
                "info_hdr_col": "Exposición corta para la estrategia HDR. Usada para capturar el núcleo brillante de nebulosas planetarias y cúmulos globulares sin saturarlo. El algoritmo añade automáticamente un bloque separado en el archivo N.I.N.A. El número de poses HDR se estima al 50% de las principales.",
                "rpt_hdr_note": "Exposición corta junto a las poses principales para recuperar detalles en zonas brillantes (núcleo estelar, centro nebular) sin saturación. El número de poses HDR se estima automáticamente al 50% de las principales.",
                "info_nina": "Genera un archivo JSON. Arrástralo a N.I.N.A. Advanced Sequencer para automatizar toda tu noche.",
                "mn_title": "Gestor Multi-Noche",
                "mn_warning": "ATENCIÓN: Asegúrate de que los nombres en 'Mapeo Nombres' (panel principal) coincidan exactamente con los de tu rueda de filtros en NINA para evitar errores.",
                "mn_target_ai": "Objetivo",
                "mn_planned": "Tiempo Planeado",
                "mn_add_night": "Añadir Sesión (Noche)",
                "ai_strat_title": "Análisis Estratégico",
                "ai_tot_goal": "Objetivo Total:",
                "ai_hours": "Horas",
                "ai_plan_btn": "Planificar Proyecto Multi-Noche",
                "mn_sess": "SESIÓN",
                "mn_real_h": "HORAS REALES:",
                "mn_start": "INICIO (> 30°):",
                "mn_end": "FIN (Amanecer):",
                "mn_filters": "Filtros para esta noche:",
                "mn_delete": "Eliminar",
                "mn_export": "Exportar N.I.N.A. Sesión",
                "pro_back": "Volver al Dashboard Smart",
                "pro_session_start": "Inicio de Sesión:",
                "pro_session_end": "Fin de Sesión:",
                "pro_overflow": "¡Desbordamiento! Dividir en Multi-Noche",
                "pro_triggers": "Disparadores y Hardware",
                "pro_preflight": "Pre-Vuelo",
                "pro_cool_cam": "Enfriar Cámara a",
                "pro_auto_rotator": "Rotador Automático",
                "pro_start_guide": "Iniciar Autoguiado",
                "pro_af_title": "Autofocus",
                "pro_af_start": "Al inicio de secuencia",
                "pro_af_filter": "Al cambiar filtro",
                "pro_af_hfr": "Al incremento de HFR",
                "pro_af_every": "Cada",
                "pro_af_min": "min",
                "pro_af_temp_lbl": "Variación de temp.",
                "pro_postflight": "Post-Vuelo",
                "pro_warm_up": "Calentar Cámara",
                "pro_park": "Aparcar Montura",
                "pro_cover": "Cerrar Tapa/Cubierta",
                "pro_flat": "Encender Panel Flat",
                "pro_sensor_osc": "Sensor OSC (Color)",
                "pro_sensor_mono": "Sensor Mono",
                "pro_seq_builder": "Constructor de Secuencia",
                "pro_export_btn": "Exportar Secuencia Avanzada (.json)",
                "mn_target_tpt": "Objetivo del Proyecto (TPT)",
                "mn_target_ai_label": "Objetivo Recomendado",
                "mn_planned_time": "Tiempo Planificado",
                "mn_completed": "% completado"
            },
            zh: {
                "manual_btn": "打开手册", "pos_title": "位置", "find_place": "查找地点:", "search_place": "例如: 丽江...",
                "lat": "纬度:", "lon": "经度:", "apply_coords": "应用", "env_data": "环境数据",
                "low_clouds": "低云", "mid_clouds": "中云", "high_clouds": "高云", "moon_poll": "月光影响",
                "humidity": "湿度", "seeing_est": "视宁度预估", "now": "现在",
                "hybrid_planetarium": "混合预测星图", "solar_system": "太阳系",
                "rec_targets": "推荐深空目标", "free_search": "自由搜索目标", "search_target": "如: M31...",
                "plan_target_btn": "计划拍摄", "back_dash": "返回仪表板", "change_target": "更改",
                "dossier": "天文目标档案", "type": "类型", "app_mag": "视星等", "distance": "距离", "wiki_link": "维基百科",
                "tactical_tip": "拍摄建议:", "optical_setup": "光学设置", "telescope": "望远镜:", "focal_len": "焦距 (mm):",
                "sensor": "传感器:", "width": "宽度 (mm):", "height": "高度 (mm):", "fov_calc": "视场 (FOV) 计算",
                "fov_sim": "真实视场模拟器 (DSS2)", "smart_calc": "智能序列计算",
                "sunset": "日落", "night_start": "天文黑夜开始", "night_end": "天文黑夜结束", "sunrise": "日出",
                "session_date": "会话日期：", "today_btn": "今天", "future_date_meteo_warn": "未来日期无天气数据。天文计算已按所选日期更新。", "session_start": "拍摄开始:", "session_end": "拍摄结束:", "sensor_type": "相机类型:",
                "seq_setup": "序列设置", "gen_seq_btn": "生成最佳曝光序列", "use_frame": "使用 | 帧类型", "poses_sec": "曝光数 x 秒",
                "total": "总计", "every": "每隔", "avail_window": "可用拍摄窗口", "acq_time": "总曝光时间", "res_time": "剩余时间", "time_overflow": "时间溢出！",
                "nina_export_title": "N.I.N.A. 高级序列导出", "seq_start": "序列开始前", "cool_cam": "相机降温至",
                "slew_center": "指向并居中 (星板解析)", "start_guide": "开始导星", "end_sec": "结束 / 安全", "warm_cam": "相机回温",
                "park_mount": "赤道仪归位", "meridian_flip": "启用自动中天翻转", "filter_map": "滤镜名称映射", "gen_nina_btn": "生成 N.I.N.A. 文件",
                "clear": "晴朗", "partly_cloudy": "少云", "mostly_cloudy": "多云", "overcast": "阴天", "daytime": "白天",
                "new_moon": "新月", "waxing_crescent": "蛾眉月", "first_quarter": "上弦月", "waxing_gibbous": "盈凸月", "full_moon": "满月", "waning_gibbous": "亏凸月", "last_quarter": "下弦月", "waning_crescent": "残月",
                "galaxy": "星系", "nebula": "星云", "cluster": "星团", "star": "恒星", "unknown": "未知",
                "alert_planetarium": "请先从星图中选择一个目标 🔭！", "alert_noseq": "没有计算出任何曝光！请先点击 '生成最佳曝光序列'。",
                "alert_calib": "校准帧占据了所有可用时间！", "alert_nolight": "请至少选择一个亮场 (Light) 滤镜。", "alert_times": "请先设置开始和结束时间。", "no_target": "当前没有可见目标。", "too_bright": "☀️ 天空太亮了。", "dso_too_bright": "☀️ 天空对深空目标来说太亮了。", "select_opt": "-- 请选择 --",
                "jupiter": "木星", "mars": "火星", "venus": "金星", "moon": "月球", "sun": "太阳", "weather": "天气", "mercury": "水星", "saturn": "土星", "uranus": "天王星", "neptune": "海王星",
                "mode": "模式:", "single_panel": "单面板", "mosaic": "拼接", "panels": "面板 (X, Y):", "overlap": "重叠度:", "time_per_panel": "每块面板时间", "fov_warning": "目标比你的视场还要大！考虑使用拼接拍摄。", "nina_mosaic_msg": "拼接模式已激活。请使用 N.I.N.A. 的构图助手生成面板坐标。",
                "gen_report_btn": "生成策略报告", "report_title": "拼接拍摄档案", "copy_report": "复制到剪贴板", "copied": "已复制!", "report_general": "基本信息", "report_strategy": "单面板策略", "report_plan": "曝光计划",
                "info_pos": "搜索地点或输入坐标。下方显示 Bortle 指数、光污染和未来几晚的情况；右侧地图显示您所在位置的天气预报。",
                "info_env": "时间轴所选时刻的逐小时天气预报（Open-Meteo 模型）。选择未来日期时，数值为该晚的预报。",
                "info_planetarium": "显示高于30°的行星和天体，包括被自定义地平线遮挡的天体。没有地平线轮廓时，深空天体按高度排序；有轮廓时，按当晚可用时长排序。每个深空天体的条形图从日落到日出：绿色可用，橙色低于30°，红色不可见；可用时长只计算天文夜，晨昏蒙影部分变暗显示。方位标签为绿色、橙色或红色，表示在所选时间天体无遮挡、距轮廓3°以内或被遮挡（无轮廓时为灰色）。滑块覆盖所选日期的夜晚，从民用晨昏蒙影结束到黎明；刻度标出天文夜。按 ▶ 播放。",
                "info_search": "如果本地数据库没有，系统将连接斯特拉斯堡 (SIMBAD) 获取坐标。",
                "info_setup": "计算视场。如果目标太大，请选择'拼接'，系统会将黑夜时间分配给各面板。",
                "info_smart": "系统根据可用黑夜时间自动分配最佳曝光参数。",
                "info_dither": "微调赤道仪位置以减少噪点。系统会在计算时间时扣除抖动丢失的秒数。",
                "info_hdr_col": "HDR 策略的短曝光时间。用于捕捉行星状星云和球状星团明亮核心而不使其过曝，与主要长曝光并行使用。算法会在 N.I.N.A. 文件中自动添加独立模块，HDR 帧数估算为主帧的 50%。",
                "rpt_hdr_note": "与主要曝光配合的短曝光，用于恢复明亮区域（恒星核心、星云中心）的细节而不过曝。HDR 帧数自动估算为主帧的 50%。",
                "info_nina": "导出 JSON 文件。将其拖入 N.I.N.A. 高级序列器即可实现全自动拍摄。",
                "mn_title": "多夜拍摄项目管理",
                "mn_warning": "N.I.N.A. 警告：请确保底部面板的“滤镜名称”与滤镜轮中的名称完全一致，否则序列将报错！",
                "mn_target_ai": "建议目标时间",
                "mn_planned": "已计划时间",
                "mn_add_night": "添加拍摄会话 (夜晚)",
                "ai_strat_title": "策略分析",
                "ai_tot_goal": "总目标：",
                "ai_hours": "小时",
                "ai_plan_btn": "计划多夜拍摄",
                "mn_sess": "会话",
                "mn_real_h": "实际时间：",
                "mn_start": "开始 (> 30°)：",
                "mn_end": "结束 (晨昏)：",
                "mn_filters": "本夜拍摄滤镜：",
                "mn_delete": "删除",
                "mn_export": "导出 N.I.N.A. 会话",
                "pro_back": "返回智能仪表板",
                "pro_session_start": "拍摄开始:",
                "pro_session_end": "拍摄结束:",
                "pro_overflow": "时间溢出！拆分为多夜拍摄",
                "pro_triggers": "触发器与硬件",
                "pro_preflight": "拍摄前准备",
                "pro_cool_cam": "相机降温至",
                "pro_auto_rotator": "自动旋转器",
                "pro_start_guide": "开始自动导星",
                "pro_af_title": "Autofocus",
                "pro_af_start": "序列开始时",
                "pro_af_filter": "切换滤镜时",
                "pro_af_hfr": "HFR增大时",
                "pro_af_every": "每隔",
                "pro_af_min": "分钟",
                "pro_af_temp_lbl": "温度变化",
                "pro_postflight": "拍摄后处理",
                "pro_warm_up": "相机回温",
                "pro_park": "赤道仪归位",
                "pro_cover": "关闭镜头盖",
                "pro_flat": "开启平场灯",
                "pro_sensor_osc": "彩色相机 (OSC)",
                "pro_sensor_mono": "黑白相机 (Mono)",
                "pro_seq_builder": "序列构建器",
                "pro_export_btn": "导出高级序列 (.json)",
                "mn_target_tpt": "项目目标 (TPT)",
                "mn_target_ai_label": "推荐目标",
                "mn_planned_time": "已计划时间",
                "mn_completed": "% 已完成"
            }
        };

        // lang già dichiarato in i18n.js
        i18n.it.go_to_pro = "Vai al Calcolatore PRO";
        i18n.en.go_to_pro = "Go to PRO Calculator";
        i18n.es.go_to_pro = "Ir a la Calculadora PRO";
        i18n.zh.go_to_pro = "进入 PRO 计算器";
        i18n.it.mosaic_active_msg = "Modalità Mosaico attiva.";
        i18n.en.mosaic_active_msg = "Mosaic Mode active.";
        i18n.es.mosaic_active_msg = "Modo Mosaico activo.";
        i18n.zh.mosaic_active_msg = "拼接模式已激活。";
	i18n.it.info_map = "Mappa del cielo sopra di te. Le nubi sono mostrate come copertura reale su 25 km intorno alla tua posizione; Jet stream, Umidità e Luna nel raggio indicato. Attiva i livelli dal pannello a sinistra della mappa, scorri la linea temporale o premi ▶ per vedere l'evoluzione nelle ore notturne.";
        i18n.en.info_map = "Map of the sky above you. Clouds are shown as real coverage over 25 km around your location; Jet stream, Humidity and Moon within the radius shown. Turn layers on from the panel on the left of the map, drag the timeline or press ▶ to see how things evolve through the night.";
        i18n.es.info_map = "Mapa del cielo sobre ti. Las nubes se muestran como cobertura real en 25 km alrededor de tu ubicación; Jet stream, Humedad y Luna en el radio indicado. Activa las capas desde el panel a la izquierda del mapa, desliza la línea temporal o pulsa ▶ para ver la evolución durante la noche.";
        i18n.zh.info_map = "您头顶的天空地图。云层以您所在位置周围 25 公里的真实覆盖显示；急流、湿度和月亮显示在标示的半径内。从地图左侧面板开启图层，拖动时间轴或按 ▶ 查看夜间的变化。";
        i18n.it.info_seq_opt = "Se clicchi sul pulsante <b>'Genera Sequenza Ottimale'</b> il sistema calcola i tempi e il numero di pose in base alle tempistiche di integrazione impostate, con un algoritmo ragionato su tipologia di subframe (Luminanza, banda larga o banda stretta...).<br><br>Se la modalità mosaico è attiva, il sistema dividerà ulteriormente l'integrazione totale per il numero di pannelli.";
        i18n.en.info_seq_opt = "If you click the <b>'Generate Optimal Sequence'</b> button, the system calculates times and exposure counts based on the integration timeframe, using an algorithm tailored to the subframe type (Luminance, broadband, or narrowband...).<br><br>If mosaic mode is active, the system will further divide the total integration by the number of panels.";
        i18n.es.info_seq_opt = "Si haces clic en el botón <b>'Generar Secuencia Óptima'</b>, el sistema calcula los tiempos y el número de tomas en función del tiempo de integración, con un algoritmo adaptado al tipo de subframe (Luminancia, banda ancha o banda estrecha...).<br><br>Si el modo mosaico está activo, el sistema dividirá aún más la integración total por el número de paneles.";
        i18n.zh.info_seq_opt = "如果点击 <b>“生成最佳曝光序列”</b> 按钮，系统将根据设置的拍摄时间，结合子帧类型（明度、宽带或窄带等）的算法，自动计算理想的曝光时间和帧数。<br><br>如果激活了拼接模式，系统会将总时间进一步除以面板的数量。";
        
        // ── TOOLTIP PRO: Calcolatore di Sequenze ─────────────────────────────
        i18n.it.info_pro_seq = "<b>Calcolatore di Sequenze PRO</b><br><br>Qui sei tu a decidere. Inserisci per ogni filtro il numero esatto di pose e il tempo di esposizione che vuoi ottenere nel progetto finale.<br><br>La <b>barra di riempimento</b> confronta il tempo totale delle pose con la finestra notturna disponibile:<br>🟢 Verde: tutto entra in una notte<br>🟡 Arancione: margine stretto<br>🔴 Rosso: sforamento → si attiva il pulsante <b>Progettazione Multinotte</b><br><br>Per ogni filtro puoi impostare <b>Gain, Offset, Binning</b> e frequenza di <b>Dithering</b> in modo indipendente. Il file JSON generato è pronto per N.I.N.A. Advanced Sequencer.";
        i18n.en.info_pro_seq = "<b>PRO Sequence Builder</b><br><br>Here you are in full control. Enter for each filter the exact number of frames and exposure time for your final project.<br><br>The <b>fill bar</b> compares total pose time against the available night window:<br>🟢 Green: everything fits in one night<br>🟡 Orange: tight margin<br>🔴 Red: overflow → the <b>Multi-Night</b> button activates<br><br>Each filter has independent <b>Gain, Offset, Binning</b> and <b>Dithering</b> frequency settings. The JSON file is ready to import into N.I.N.A. Advanced Sequencer.";
        i18n.es.info_pro_seq = "<b>Constructor de Secuencia PRO</b><br><br>Aquí decides tú. Introduce para cada filtro el número exacto de poses y el tiempo de exposición de tu proyecto final.<br><br>La <b>barra de relleno</b> compara el tiempo total con la ventana nocturna disponible:<br>🟢 Verde: todo cabe en una noche<br>🟡 Naranja: margen ajustado<br>🔴 Rojo: desbordamiento → se activa el botón <b>Multi-Noche</b><br><br>Cada filtro tiene <b>Gain, Offset, Binning</b> y frecuencia de <b>Dithering</b> independientes. El JSON se importa directamente en N.I.N.A. Advanced Sequencer.";
        i18n.zh.info_pro_seq = "<b>PRO 序列构建器</b><br><br>这里由您全权决定。为每个滤镜输入最终项目所需的精确帧数和曝光时间。<br><br><b>填充进度条</b>将总曝光时间与可用夜间窗口比较：<br>🟢 绿色：一夜内可完成<br>🟡 橙色：时间紧张<br>🔴 红色：超出 → 激活<b>多夜拍摄</b>按钮<br><br>每个滤镜可独立设置 <b>Gain、Offset、Binning</b> 和 <b>Dithering</b> 频率。生成的 JSON 可直接导入 N.I.N.A. 高级序列器。";

        // ── TOOLTIP: Progettazione Multinotte ────────────────────────────────
        i18n.it.info_multinight = "<b>Progettazione Multinotte</b><br><br>Quando le pose decise superano il tempo disponibile in una singola notte, questo strumento le distribuisce su più sessioni.<br><br>In cima trovi il <b>TPT</b> (Tempo Totale Pianificato): l'obiettivo fisso del tuo progetto, calcolato dalla griglia PRO. La barra di progresso diventa verde solo quando la somma delle notti raggiunge il TPT.<br><br>Per ogni notte puoi:<br>• Impostare orario di inizio e fine<br>• Decidere quante pose fare per filtro<br>• Verificare che le pose entrino nella finestra notturna<br>• Esportare un file N.I.N.A. dedicato a quella singola notte<br><br>Aggiungi notti finché il <b>Tempo Pianificato</b> raggiunge il TPT.";
        i18n.en.info_multinight = "<b>Multi-Night Planning</b><br><br>When your planned frames exceed a single night's time, this tool distributes them across multiple sessions.<br><br>At the top you find the <b>TPT</b> (Total Planned Time): the fixed goal of your project, calculated from the PRO grid. The progress bar turns green only when the sum of all nights reaches the TPT.<br><br>For each night you can:<br>• Set start and end times<br>• Decide how many frames per filter<br>• Check if frames fit in the night window<br>• Export a dedicated N.I.N.A. file for that night<br><br>Add nights until <b>Planned Time</b> reaches the TPT.";
        i18n.es.info_multinight = "<b>Planificación Multi-Noche</b><br><br>Cuando las poses superan el tiempo disponible en una sola noche, esta herramienta las distribuye en varias sesiones.<br><br>En la parte superior está el <b>TPT</b> (Tiempo Total Planificado): el objetivo fijo de tu proyecto, calculado desde la cuadrícula PRO. La barra de progreso se vuelve verde solo cuando la suma de las noches alcanza el TPT.<br><br>Para cada noche puedes:<br>• Establecer hora de inicio y fin<br>• Decidir cuántas poses por filtro<br>• Verificar si las poses caben en la ventana nocturna<br>• Exportar un archivo N.I.N.A. dedicado a esa noche<br><br>Añade noches hasta que el <b>Tiempo Planificado</b> alcance el TPT.";
        i18n.zh.info_multinight = "<b>多夜拍摄规划</b><br><br>当计划帧数超出单夜时间时，此工具将其分配到多个拍摄夜晚。<br><br>顶部显示 <b>TPT</b>（总计划时间）：您项目的固定目标，由 PRO 网格计算得出。只有当所有夜晚总和达到 TPT 时，进度条才变绿。<br><br>每个夜晚可以：<br>• 设置开始和结束时间<br>• 决定每个滤镜的拍摄帧数<br>• 检查帧数是否能在夜间窗口内完成<br>• 导出该夜专属的 N.I.N.A. 文件<br><br>持续添加夜晚直到<b>已计划时间</b>达到 TPT。";

        // Iniezione traduzioni per il bottone Salva
        i18n.it.save_btn = "Salva";
        i18n.en.save_btn = "Save";
        i18n.es.save_btn = "Guardar";
        i18n.zh.save_btn = "保存";
        i18n.it.aperture = "Diametro (mm):";
        i18n.en.aperture = "Aperture (mm):";
        i18n.es.aperture = "Diámetro (mm):";
        i18n.zh.aperture = "口径 (mm):";

        i18n.it.asiair_close = "Chiudi e Vai al Telescopio";
        i18n.en.asiair_close = "Close and Go to Mount";
        i18n.es.asiair_close = "Cerrar e Ir al Telescopio";
        i18n.zh.asiair_close = "关闭并开始拍摄";
        i18n.it.export_asiair = "Esporta per ZWO ASIAIR";
        i18n.en.export_asiair = "Export ZWO ASIAIR";
        i18n.es.export_asiair = "Exportar ZWO ASIAIR";
        i18n.zh.export_asiair = "导出 ZWO ASIAIR";
        i18n.it.info_strat_analysis = "L'analisi è generata da un algoritmo matematico che combina più fattori: tipologia del bersaglio (ogni categoria ha un tempo base calibrato), magnitudine superficiale, rapporto focale dello strumento, inquinamento lunare, caratteristiche del sensore e — dalla v5.9.3 — l'indice di Bortle del sito. I cieli bui (Bortle 1–4) riducono il tempo stimato; i cieli urbani (Bortle 6–9) lo aumentano progressivamente. Per nebulose a emissione con filtri narrowband attivi la penalità è attenuata. Quando la combinazione di fattori porta a stime irragionevoli, il sistema sconsiglia l'integrazione e suggerisce alternative.";
        i18n.en.info_strat_analysis = "The analysis is generated by a mathematical algorithm combining multiple factors: target type (each category has a calibrated base time), surface brightness, instrument focal ratio, lunar pollution, sensor characteristics and — from v5.9.3 — the site's Bortle index. Dark skies (Bortle 1–4) reduce the estimated time; urban skies (Bortle 6–9) progressively increase it. For emission nebulae with narrowband filters active, the penalty is reduced. When the combination of factors leads to unreasonable estimates, the system advises against imaging and suggests alternatives.";
        i18n.es.info_strat_analysis = "El análisis es generado por un algoritmo matemático que combina varios factores: tipo de objetivo (cada categoría tiene un tiempo base calibrado), brillo superficial, relación focal del instrumento, contaminación lunar, características del sensor y — desde la v5.9.3 — el índice Bortle del sitio. Los cielos oscuros (Bortle 1–4) reducen el tiempo estimado; los cielos urbanos (Bortle 6–9) lo aumentan progresivamente. Para nebulosas de emisión con filtros narrowband activos, la penalización se reduce. Cuando la combinación de factores lleva a estimaciones irrazonables, el sistema desaconseja y sugiere alternativas.";
        i18n.zh.info_strat_analysis = "该分析由数学算法生成，综合多个因素：目标类型（每个类别有校准的基础时间）、表面亮度、仪器焦比、月光污染、传感器特性，以及——从v5.9.3起——观测地点的博特尔指数。暗天空（博特尔1–4）减少估计时间；城市天空（博特尔6–9）逐步增加。对于使用窄带滤镜的发射星云，惩罚有所减轻。当多重因素叠加导致估计时间不合理时，系统会建议放弃并推荐替代方案。";
        i18n.it.rotation = "Rotazione:";
        i18n.en.rotation = "Rotation (PA):";
        i18n.es.rotation = "Rotación (PA):";
        i18n.zh.rotation = "相机旋转 (PA):";
        i18n.it.pixel_size = "Pixel (µm):";
        i18n.en.pixel_size = "Pixel (µm):";
        i18n.es.pixel_size = "Pixel (µm):";
        i18n.zh.pixel_size = "像素 (µm):";

        i18n.it.sampling_scale = "Scala di Campionamento";
        i18n.en.sampling_scale = "Image Scale (Sampling)";
        i18n.es.sampling_scale = "Escala de Muestreo";
        i18n.zh.sampling_scale = "采样率 (Image Scale)";

        i18n.it.oversampled = "Sovracampionato (Luce dispersa, minor SNR)";
        i18n.en.oversampled = "Oversampled (Light spread, lower SNR)";
        i18n.es.oversampled = "Sobremuestreado (Pérdida de luz/SNR)";
        i18n.zh.oversampled = "过采样 (星点模糊, 信噪比低)";

        i18n.it.ideal_sampling = "Campionamento Ideale";
        i18n.en.ideal_sampling = "Ideal Sampling";
        i18n.es.ideal_sampling = "Muestreo Ideal";
        i18n.zh.ideal_sampling = "理想采样";

        i18n.it.undersampled = "Sottocampionato (Stelle squadrate)";
        i18n.en.undersampled = "Undersampled (Blocky stars)";
        i18n.es.undersampled = "Submuestreado (Estrellas cuadradas)";
        i18n.zh.undersampled = "欠采样 (星点呈方形)";
        i18n.it.rotate_target = "Ruota Camera (Rotatore Auto)";
        i18n.en.rotate_target = "Rotate Camera (Auto Rotator)";
        i18n.es.rotate_target = "Rotar Cámara (Rotador Auto)";
        i18n.zh.rotate_target = "旋转相机 (自动旋转器)";

        

        i18n.it.fov_center_title = "Centro FOV";
        i18n.en.fov_center_title = "FOV Center";
        i18n.es.fov_center_title = "Centro FOV";
        i18n.zh.fov_center_title = "视场中心";

        i18n.it.fov_ra_label = "AR:";
        i18n.en.fov_ra_label = "RA:";
        i18n.es.fov_ra_label = "AR:";
        i18n.zh.fov_ra_label = "赤经:";

        i18n.it.fov_dec_label = "Dec:";
        i18n.en.fov_dec_label = "Dec:";
        i18n.es.fov_dec_label = "Dec:";
        i18n.zh.fov_dec_label = "赤纬:";

        i18n.it.fov_reset_btn = "⌖ Reset";
        i18n.en.fov_reset_btn = "⌖ Reset";
        i18n.es.fov_reset_btn = "⌖ Restablecer";
        i18n.zh.fov_reset_btn = "⌖ 重置";

        i18n.it.fov_reset_title = "Riporta FOV al centro del target";
        i18n.en.fov_reset_title = "Reset FOV to target center";
        i18n.es.fov_reset_title = "Restablecer FOV al centro del objetivo";
        i18n.zh.fov_reset_title = "将视场重置为目标中心";

        i18n.it.meridian_flip_time = "Meridian Flip";
        i18n.en.meridian_flip_time = "Meridian Flip";
        i18n.es.meridian_flip_time = "Meridian Flip";
        i18n.zh.meridian_flip_time = "子午翻转";

        i18n.it.meridian_flip_outside = "Fuori notte";
        i18n.en.meridian_flip_outside = "Outside night";
        i18n.es.meridian_flip_outside = "Fuera de noche";
        i18n.zh.meridian_flip_outside = "夜外";

        i18n.it.meridian_flip_warn = "Il Meridian Flip cade dentro la sessione pianificata! Considera di spezzare la sequenza in due blocchi.";
        i18n.en.meridian_flip_warn = "Meridian Flip falls within the planned session! Consider splitting the sequence into two blocks.";
        i18n.es.meridian_flip_warn = "El Meridian Flip ocurre durante la sesión planificada. Considera dividir la secuencia en dos bloques.";
        i18n.zh.meridian_flip_warn = "子午翻转发生在计划拍摄时间段内！建议将序列分为两段。";

        i18n.it.meridian_flip_ok = "Il Meridian Flip non interferisce con la sessione pianificata.";
        i18n.en.meridian_flip_ok = "Meridian Flip does not interfere with the planned session.";
        i18n.es.meridian_flip_ok = "El Meridian Flip no interfiere con la sesión planificada.";
        i18n.zh.meridian_flip_ok = "子午翻转不影响计划的拍摄时间段。";

        i18n.it.mf_warning = "Meridian Flip attivato — sottratti {TIME} dalla finestra temporale";
        i18n.en.mf_warning = "Meridian Flip active — {TIME} subtracted from session window";
        i18n.es.mf_warning = "Meridian Flip activo — {TIME} restados de la ventana temporal";
        i18n.zh.mf_warning = "中天翻转已启用 — 从拍摄窗口扣除{TIME}";

        i18n.it.mixed_filter_title = "Mix LRGB + Banda Stretta";
        i18n.en.mixed_filter_title = "LRGB + Narrowband Mix";
        i18n.es.mixed_filter_title = "Mezcla LRGB + Banda Estrecha";
        i18n.zh.mixed_filter_title = "LRGB + 窄带混合";

        i18n.it.mixed_filter_warn = "Hai selezionato filtri broadband <strong>(L, R, G, B)</strong> e narrowband <strong>(Ha, OIII, SII)</strong> nella stessa sessione.<br><br>Combinare le due modalità in una sola notte non è ottimale: i filtri broadband richiedono esposizioni brevi e cieli non necessariamente bui, mentre i narrowband richiedono esposizioni molto più lunghe e condizioni di seeing stabili.<br><br>La sequenza è stata comunque calcolata con rapporto <strong>L = Ha = OIII = SII</strong> e <strong>R = G = B = L/3</strong>.<br><br>💡 Per un risultato professionale valuta di usare il <strong>Pianificatore Multi-Notte</strong> o il <strong>Calcolatore PRO</strong> per dedicare notti separate alle due modalità.";
        i18n.en.mixed_filter_warn = "You selected both broadband <strong>(L, R, G, B)</strong> and narrowband <strong>(Ha, OIII, SII)</strong> filters in the same session.<br><br>Mixing the two modes in a single night is not ideal: broadband filters require shorter exposures and don't need perfectly dark skies, while narrowband filters need much longer exposures and stable seeing.<br><br>The sequence was calculated with ratio <strong>L = Ha = OIII = SII</strong> and <strong>R = G = B = L/3</strong>.<br><br>💡 For best results, consider the <strong>Multi-Night Planner</strong> or <strong>PRO Calculator</strong> to dedicate separate nights to each mode.";
        i18n.es.mixed_filter_warn = "Has seleccionado filtros de banda ancha <strong>(L, R, G, B)</strong> y banda estrecha <strong>(Ha, OIII, SII)</strong> en la misma sesión.<br><br>Combinar ambos modos en una sola noche no es óptimo. La secuencia fue calculada con ratio <strong>L = Ha = OIII = SII</strong> y <strong>R = G = B = L/3</strong>.<br><br>💡 Considera usar el <strong>Planificador Multi-Noche</strong> o la <strong>Calculadora PRO</strong> para noches separadas.";
        i18n.zh.mixed_filter_warn = "你同时选择了宽带滤镜 <strong>(L, R, G, B)</strong> 和窄带滤镜 <strong>(Ha, OIII, SII)</strong>。<br><br>在同一晚上混合使用两种模式并不理想。序列按 <strong>L = Ha = OIII = SII</strong>，<strong>R = G = B = L/3</strong> 的比例计算。<br><br>💡 建议使用<strong>多夜计划器</strong>或 <strong>PRO计算器</strong>分别安排不同夜晚。";

        i18n.it.mixed_filter_close = "OK, prosegui comunque";
        i18n.en.mixed_filter_close = "OK, proceed anyway";
        i18n.es.mixed_filter_close = "OK, continuar de todas formas";
        i18n.zh.mixed_filter_close = "好的，继续";

        i18n.it.overhead_col_tip  = "Il tempo per ogni riga include l'overhead tecnico per frame: readout sensore + download USB + salvataggio FITS su disco (~1.2s + 0.08s/MP). I Bias hanno exp=0 ma richiedono comunque questo overhead. Il dither viene aggiunto separatamente in base alla frequenza impostata per ogni filtro.";
        i18n.en.overhead_col_tip  = "Time per row includes per-frame technical overhead: sensor readout + USB download + FITS save to disk (~1.2s + 0.08s/MP). Bias frames have exp=0 but still require this overhead. Dithering is added separately based on the frequency set for each filter.";
        i18n.es.overhead_col_tip  = "El tiempo por fila incluye la sobrecarga técnica por fotograma: lectura del sensor + descarga USB + guardado FITS en disco (~1.2s + 0.08s/MP). Los Bias tienen exp=0 pero requieren igualmente este overhead. El dithering se añade por separado según la frecuencia de cada filtro.";
        i18n.zh.overhead_col_tip  = "每行时间包含每帧技术开销：传感器读出 + USB传输 + FITS保存至磁盘（约1.2秒 + 0.08秒/百万像素）。偏置帧曝光=0但仍需此开销。抖动时间根据每个滤镜的频率单独计算。";

        i18n.it.tbl_col_filter = "Filtro";
        i18n.en.tbl_col_filter = "Filter";
        i18n.es.tbl_col_filter = "Filtro";
        i18n.zh.tbl_col_filter = "滤镜";
        // 9.x: ordine di acquisizione dei filtri (maniglia di trascinamento e pulsante ↺)
        i18n.it.ordine_filtri_trascina = "Trascina per cambiare l'ordine di acquisizione";
        i18n.en.ordine_filtri_trascina = "Drag to change the acquisition order";
        i18n.es.ordine_filtri_trascina = "Arrastra para cambiar el orden de adquisición";
        i18n.zh.ordine_filtri_trascina = "拖动以更改拍摄顺序";
        i18n.it.ordine_filtri_reset = "Ripristina ordine predefinito";
        i18n.en.ordine_filtri_reset = "Restore default order";
        i18n.es.ordine_filtri_reset = "Restablecer orden predeterminado";
        i18n.zh.ordine_filtri_reset = "恢复默认顺序";

        i18n.it.tbl_col_pose = "Pose";
        i18n.en.tbl_col_pose = "Poses";
        i18n.es.tbl_col_pose = "Tomas";
        i18n.zh.tbl_col_pose = "张数";

        i18n.it.tbl_col_secs = "Secs";
        i18n.en.tbl_col_secs = "Secs";
        i18n.es.tbl_col_secs = "Segs";
        i18n.zh.tbl_col_secs = "秒";

        i18n.it.tbl_col_gain = "Gain";
        i18n.en.tbl_col_gain = "Gain";
        i18n.es.tbl_col_gain = "Ganancia";
        i18n.zh.tbl_col_gain = "增益";

        i18n.it.tbl_col_offset = "Offset";
        i18n.en.tbl_col_offset = "Offset";
        i18n.es.tbl_col_offset = "Offset";
        i18n.zh.tbl_col_offset = "偏置";

        i18n.it.tbl_col_bin = "Bin";
        i18n.en.tbl_col_bin = "Bin";
        i18n.es.tbl_col_bin = "Bin";
        i18n.zh.tbl_col_bin = "像素合并";

        i18n.it.tbl_col_dither = "Dither";
        i18n.en.tbl_col_dither = "Dither";
        i18n.es.tbl_col_dither = "Dither";
        i18n.zh.tbl_col_dither = "抖动";

        i18n.it.tbl_col_total = "Totale";
        i18n.en.tbl_col_total = "Total";
        i18n.es.tbl_col_total = "Total";
        i18n.zh.tbl_col_total = "总计";

        i18n.it.tbl_col_dither_freq = "Dither (Freq.)";
        i18n.en.tbl_col_dither_freq = "Dither (Freq.)";
        i18n.es.tbl_col_dither_freq = "Dither (Frec.)";
        i18n.zh.tbl_col_dither_freq = "抖动（频率）";

        i18n.it.nina_osc_camera = "OSC Camera.";
        i18n.en.nina_osc_camera = "OSC Camera.";
        i18n.es.nina_osc_camera = "Cámara OSC.";
        i18n.zh.nina_osc_camera = "OSC 彩色相机。";

        i18n.it.nina_osc_no_map = "Sensore OSC Color. Mappatura non necessaria.";
        i18n.en.nina_osc_no_map = "OSC Color sensor. Mapping not required.";
        i18n.es.nina_osc_no_map = "Sensor OSC Color. Mapeo no necesario.";
        i18n.zh.nina_osc_no_map = "OSC彩色传感器。无需映射。";

        i18n.it.bias_overhead_tip = "Tempo tecnico stimato per frame (readout sensore + salvataggio FITS). I Bias hanno exp=0 ma richiedono comunque questo overhead per file.";
        i18n.en.bias_overhead_tip = "Estimated technical overhead per frame (sensor readout + FITS save). Bias frames have exp=0 but still require this per-frame overhead.";
        i18n.es.bias_overhead_tip = "Sobrecarga técnica estimada por fotograma (lectura del sensor + guardado FITS). Los Bias tienen exp=0 pero requieren este tiempo.";
        i18n.zh.bias_overhead_tip = "每帧预估技术开销（传感器读出 + FITS保存）。偏置帧曝光=0，但每帧仍需此时间开销。";

        i18n.it.light_overhead_tip = "Il tempo visualizzato include l'overhead tecnico per frame: readout sensore + download USB + salvataggio FITS su disco. Stimato ~1.2s + 0.08s/MP (es. ~3s @ 20MP, ~5s @ 45MP FF). Viene sottratto dal budget disponibile per garantire che la sessione non sfori mai.";
        i18n.en.light_overhead_tip = "The displayed time includes per-frame technical overhead: sensor readout + USB download + FITS save to disk. Estimated ~1.2s + 0.08s/MP (e.g. ~3s @ 20MP, ~5s @ 45MP FF). It is subtracted from the available budget to ensure the session never runs over.";
        i18n.es.light_overhead_tip = "El tiempo mostrado incluye la sobrecarga técnica por fotograma: lectura del sensor + descarga USB + guardado FITS en disco. Estimado ~1.2s + 0.08s/MP (p.ej. ~3s @ 20MP, ~5s @ 45MP FF). Se descuenta del presupuesto disponible para garantizar que la sesión no se exceda.";
        i18n.zh.light_overhead_tip = "显示时间包含每帧技术开销：传感器读出 + USB传输 + FITS保存至磁盘。估算约1.2秒 + 0.08秒/百万像素（如20MP约3秒，45MP全画幅约5秒）。已从可用预算中扣除，确保拍摄时间不会超出。";

        i18n.it.acc_none           = "Nessun accessorio";
        i18n.en.acc_none           = "No accessory";
        i18n.es.acc_none           = "Sin accesorio";
        i18n.zh.acc_none           = "无配件";

        i18n.it.acc_active         = "attivo";
        i18n.en.acc_active         = "active";
        i18n.es.acc_active         = "activo";
        i18n.zh.acc_active         = "已启用";

        i18n.it.acc_modal_title    = "Accessorio Ottico";
        i18n.en.acc_modal_title    = "Optical Accessory";
        i18n.es.acc_modal_title    = "Accesorio Óptico";
        i18n.zh.acc_modal_title    = "光学附件";

        i18n.it.acc_select_label   = "Seleziona accessorio";
        i18n.en.acc_select_label   = "Select accessory";
        i18n.es.acc_select_label   = "Selecciona accesorio";
        i18n.zh.acc_select_label   = "选择配件";

        i18n.it.acc_custom         = "Valore personalizzato…";
        i18n.en.acc_custom         = "Custom value…";
        i18n.es.acc_custom         = "Valor personalizado…";
        i18n.zh.acc_custom         = "自定义值…";

        i18n.it.acc_custom_label   = "Fattore (es. 0.85):";
        i18n.en.acc_custom_label   = "Factor (e.g. 0.85):";
        i18n.es.acc_custom_label   = "Factor (p.ej. 0.85):";
        i18n.zh.acc_custom_label   = "倍率（如 0.85）：";

        i18n.it.acc_confirm        = "Applica";
        i18n.en.acc_confirm        = "Apply";
        i18n.es.acc_confirm        = "Aplicar";
        i18n.zh.acc_confirm        = "应用";

        i18n.it.acc_info_tip       = "Il fattore accessorio modifica focale effettiva e f/ratio. Barlow 2× su f/8 → f/16 (4× più lento, tempi di posa quadruplicati). Riduttore 0.8× su f/8 → f/6.4 (più luminoso, campo più ampio). Tutti i calcoli di FOV, campionamento e Smart usano la focale risultante.";
        i18n.en.acc_info_tip       = "The accessory factor modifies the effective focal length and f/ratio. Barlow 2× on f/8 → f/16 (4× slower, exposure times quadrupled). Reducer 0.8× on f/8 → f/6.4 (brighter, wider field). All FOV, sampling and Smart calculations use the resulting focal length.";
        i18n.es.acc_info_tip       = "El factor del accesorio modifica la focal efectiva y el f/ratio. Barlow 2× en f/8 → f/16 (4× más lento, tiempos cuadruplicados). Reductor 0.8× en f/8 → f/6.4 (más luminoso, campo más amplio). Todos los cálculos de FOV, muestreo y Smart usan la focal resultante.";
        i18n.zh.acc_info_tip       = "附件倍率改变有效焦距和f值。2×巴罗镜用于f/8 → f/16（速度慢4倍，曝光时间变为4倍）。0.8×减焦镜用于f/8 → f/6.4（更亮，视场更宽）。所有FOV、采样和智能计算均使用最终焦距。";

        i18n.it.acc_info_body      = "Il fattore modifica la focale effettiva: <b>Barlow</b> moltiplica (es. 2× raddoppia la focale, dimezza il FOV), <b>Riduttore</b> riduce (es. 0.8× accorcia focale e f/ratio, allargando il campo). Tutti i calcoli di FOV, campionamento e tempi di posa usano la focale risultante.";
        i18n.en.acc_info_body      = "The factor modifies the effective focal length: a <b>Barlow</b> multiplies it (e.g. 2× doubles focal length, halves FOV), a <b>Reducer</b> shortens it (e.g. 0.8× reduces focal length and f/ratio, widening the field). All FOV, sampling and exposure time calculations use the resulting focal length.";
        i18n.es.acc_info_body      = "El factor modifica la focal efectiva: la <b>Barlow</b> la multiplica (p.ej. 2× dobla la focal, reduce el campo a la mitad), el <b>Reductor</b> la acorta (p.ej. 0.8× reduce focal y f/ratio, ampliando el campo). Todos los cálculos de FOV, muestreo y tiempos de pose usan la focal resultante.";
        i18n.zh.acc_info_body      = "该倍率修改有效焦距：<b>巴罗镜</b>增大焦距（如2×使焦距加倍，视场减半），<b>减焦镜</b>缩短焦距（如0.8×缩短焦距和f值，扩大视场）。所有FOV、采样和曝光时间计算均使用最终焦距。";

        i18n.it.acc_group_reducer  = "Riduttore di focale";
        i18n.en.acc_group_reducer  = "Focal reducer";
        i18n.es.acc_group_reducer  = "Reductor de focal";
        i18n.zh.acc_group_reducer  = "减焦镜";

        i18n.it.acc_reducer        = "Riduttore";
        i18n.en.acc_reducer        = "Reducer";
        i18n.es.acc_reducer        = "Reductor";
        i18n.zh.acc_reducer        = "减焦镜";
        i18n.it.lens_label         = "Lenti:";
        i18n.en.lens_label         = "Lenses:";
        i18n.es.lens_label         = "Lentes:";
        i18n.zh.lens_label         = "镜片:";

        i18n.it.gps_btn_label      = "Posizione attuale";
        i18n.en.gps_btn_label      = "Current location";
        i18n.es.gps_btn_label      = "Ubicación actual";
        i18n.zh.gps_btn_label      = "当前位置";
        i18n.it.apply_coords_btn   = "✓ Applica coordinate";
        i18n.en.apply_coords_btn   = "✓ Apply coordinates";
        i18n.es.apply_coords_btn   = "✓ Aplicar coordenadas";
        i18n.zh.apply_coords_btn   = "✓ 应用坐标";

        i18n.it.gps_btn_tip        = "Usa la posizione GPS del dispositivo";
        i18n.en.gps_btn_tip        = "Use the device GPS position";
        i18n.es.gps_btn_tip        = "Usar la posición GPS del dispositivo";
        i18n.zh.gps_btn_tip        = "使用设备GPS位置";

        i18n.it.gps_not_supported  = "La geolocalizzazione non è supportata da questo browser.";
        i18n.en.gps_not_supported  = "Geolocation is not supported by this browser.";
        i18n.es.gps_not_supported  = "La geolocalización no está soportada por este navegador.";
        i18n.zh.gps_not_supported  = "此浏览器不支持地理定位。";

        i18n.it.gps_denied         = "Accesso alla posizione negato. Cerca il luogo manualmente.";
        i18n.en.gps_denied         = "Location access denied. Search manually.";
        i18n.es.gps_denied         = "Acceso a la ubicación denegado. Busca manualmente.";
        i18n.zh.gps_denied         = "位置访问被拒绝。请手动搜索。";

        // ── Bortle conferma UI ────────────────────────────────────────────
        i18n.it.bortle_confirm_btn        = "Conferma";
        i18n.en.bortle_confirm_btn        = "Confirm";
        i18n.es.bortle_confirm_btn        = "Confirmar";
        i18n.zh.bortle_confirm_btn        = "确认";

        i18n.it.bortle_confirmed_ok       = "Confermato ✓";
        i18n.en.bortle_confirmed_ok       = "Confirmed ✓";
        i18n.es.bortle_confirmed_ok       = "Confirmado ✓";
        i18n.zh.bortle_confirmed_ok       = "已确认 ✓";

        i18n.it.bortle_unconfirmed_banner = "Indice Bortle non confermato per la tua zona — i calcoli di esposizione potrebbero essere imprecisi.";
        i18n.en.bortle_unconfirmed_banner = "Bortle index not confirmed for your location — exposure calculations may be inaccurate.";
        i18n.es.bortle_unconfirmed_banner = "Índice Bortle no confirmado para tu zona — los cálculos de exposición pueden ser imprecisos.";
        i18n.zh.bortle_unconfirmed_banner = "您所在区域的博特尔指数未确认 — 曝光计算可能不准确。";

        i18n.it.bortle_goto_btn           = "Vai al Bortle";
        i18n.en.bortle_goto_btn           = "Go to Bortle";
        i18n.es.bortle_goto_btn           = "Ir al Bortle";
        i18n.zh.bortle_goto_btn           = "前往博特尔";

        i18n.it.bortle_popup_title        = "Indice Bortle non confermato";
        i18n.en.bortle_popup_title        = "Bortle index not confirmed";
        i18n.es.bortle_popup_title        = "Índice Bortle no confirmado";
        i18n.zh.bortle_popup_title        = "博特尔指数未确认";

        i18n.it.bortle_popup_desc         = "Il Bortle influenza direttamente i calcoli di esposizione. Conferma o modifica il valore rilevato per la tua posizione prima di procedere con l'analisi.";
        i18n.en.bortle_popup_desc         = "The Bortle index directly affects exposure calculations. Confirm or adjust the detected value for your location before proceeding with the analysis.";
        i18n.es.bortle_popup_desc         = "El índice Bortle afecta directamente los cálculos de exposición. Confirma o ajusta el valor detectado para tu posición antes de continuar con el análisis.";
        i18n.zh.bortle_popup_desc         = "博特尔指数直接影响曝光计算。在进行分析之前，请确认或调整您所在位置的检测值。";

        i18n.it.bortle_popup_skip         = "Ignora per ora";
        i18n.en.bortle_popup_skip         = "Ignore for now";
        i18n.es.bortle_popup_skip         = "Ignorar por ahora";
        i18n.zh.bortle_popup_skip         = "暂时忽略";

        i18n.it.bortle_status_confirmed   = "Bortle confermato ✓";
        i18n.en.bortle_status_confirmed   = "Bortle confirmed ✓";
        i18n.es.bortle_status_confirmed   = "Bortle confirmado ✓";
        i18n.zh.bortle_status_confirmed   = "博特尔值已确认 ✓";

        i18n.it.bortle_status_unconfirmed = "Conferma il valore dell'indice Bortle per questa posizione";
        i18n.en.bortle_status_unconfirmed = "Confirm the Bortle index value for this location";
        i18n.es.bortle_status_unconfirmed = "Confirma el valor del índice Bortle para esta ubicación";
        i18n.zh.bortle_status_unconfirmed = "请确认此位置的博特尔指数值";

        i18n.it.gps_locating = "Rilevamento posizione in corso…";
        i18n.en.gps_locating = "Detecting location…";
        i18n.es.gps_locating = "Detectando ubicación…";
        i18n.zh.gps_locating = "正在检测位置…";

        // ── Legenda LP Lorenz — tooltip per zona ──────────────────────────
        i18n.it.lp_tap_hint = "tocca per info";
        i18n.en.lp_tap_hint = "tap for info";
        i18n.es.lp_tap_hint = "toca para info";
        i18n.zh.lp_tap_hint = "点击查看";

        i18n.it.lp_z0  = "<b>Zona 0</b> — Bortle ~1<br>SQM &gt;22.00 mag/arcsec²<br>Cielo pristino teorico. Luminosità artificiale quasi nulla, limitata solo dall'airglow e dalla luce zodiacale.";
        i18n.it.lp_z1a = "<b>Zona 1a</b> — Bortle ~2<br>SQM 21.93–21.99<br>Gegenschein visibile. Via Lattea così brillante da proiettare ombre su oggetti bianchi.";
        i18n.it.lp_z1b = "<b>Zona 1b</b> — Bortle ~2<br>SQM 21.89–21.93<br>Le nuvole appaiono come buchi neri nel cielo. Nessuna cupola di luce all'orizzonte.";
        i18n.it.lp_z2a = "<b>Zona 2a</b> — Bortle ~3<br>SQM 21.81–21.89<br>Cielo rurale tipico. Il cielo è affollato di stelle fino all'orizzonte. M33 visibile ad occhio nudo.";
        i18n.it.lp_z2b = "<b>Zona 2b</b> — Bortle ~3<br>SQM 21.69–21.81<br>Lievi cupole di luce (10–15°) all'orizzonte. Via Lattea mostra il rigonfiamento verso l'Ofiuco.";
        i18n.it.lp_z3a = "<b>Zona 3a</b> — Bortle ~4<br>SQM 21.51–21.69<br>Transizione rurale. Bagliore visibile verso almeno una città. Le nuvole sono chiare vicino al bagliore.";
        i18n.it.lp_z3b = "<b>Zona 3b</b> — Bortle ~4<br>SQM 21.25–21.51<br>Luce zodiacale visibile nelle notti migliori. Via Lattea mostra struttura delle corsie oscure.";
        i18n.it.lp_z4a = "<b>Zona 4a</b> — Bortle ~4.5<br>SQM 20.91–21.25<br>Via Lattea brillante allo zenit ma invisibile all'orizzonte. Cupole di luce fino a 45°. M33 difficile.";
        i18n.it.lp_z4b = "<b>Zona 4b</b> — Bortle ~4.5<br>SQM 20.49–20.91<br>Via Lattea lavata allo zenit, invisibile all'orizzonte. Molte cupole di luce. M31 facilmente visibile.";
        i18n.it.lp_z5a = "<b>Zona 5a</b> — Bortle ~5<br>SQM 20.02–20.49<br>Cielo suburbano. Via Lattea tenue solo allo zenit. Le nuvole sono più luminose del cielo. Mag. limite ~5.6.";
        i18n.it.lp_z5b = "<b>Zona 5b</b> — Bortle ~5<br>SQM 19.50–20.02<br>Cielo suburbano chiaro. Via Lattea appena percettibile. Il cielo appare grigio e scolorito verso le città.";
        i18n.it.lp_z6a = "<b>Zona 6a</b> — Bortle ~6<br>SQM 18.95–19.50<br>Periferia urbana. Via Lattea marginale solo allo zenit. Il cielo è grigio fino a 35°. Mag. limite 5.0–5.5.";
        i18n.it.lp_z6b = "<b>Zona 6b</b> — Bortle ~7<br>SQM 18.38–18.95<br>Cielo urbano. Costellazioni familiari con stelle mancanti. Meno di 20 stelle sopra i 30°.";
        i18n.it.lp_z7a = "<b>Zona 7a</b> — Bortle ~8<br>SQM 17.80–18.38<br>Centro urbano. Il cielo è grigio o più chiaro ovunque. L'imaging CCD è ancora possibile. Mag. limite 3–4.";
        i18n.it.lp_z7b = "<b>Zona 7b</b> — Bortle ~9<br>SQM &lt;17.80<br>Centro città. Le stelle sono deboli e sbiadite, ridotte a poche centinaia. Il cielo è luminoso e scolorito.";

        // Copia EN/ES/ZH come fallback IT per ora (da tradurre)
        ["lp_z0","lp_z1a","lp_z1b","lp_z2a","lp_z2b","lp_z3a","lp_z3b","lp_z4a","lp_z4b","lp_z5a","lp_z5b","lp_z6a","lp_z6b","lp_z7a","lp_z7b"].forEach(k => {
            i18n.en[k] = i18n.it[k];
            i18n.es[k] = i18n.it[k];
            i18n.zh[k] = i18n.it[k];
        });

        // ── Tooltip chip Bortle 1-9 (nuova legenda) ──────────────────────
        i18n.it.lp_b1 = "<b>Bortle 1</b> — Cielo pristino<br>SQM &gt;22.00 mag/arcsec²<br>Luminosità artificiale quasi nulla. Gegenschein visibile, Via Lattea proietta ombre. Cielo ideale per qualsiasi target.";
        i18n.it.lp_b2 = "<b>Bortle 2</b> — Cielo molto buio<br>SQM 21.89–21.99<br>Nessuna cupola di luce. Le nuvole appaiono come buchi neri nel cielo. Ottimo per oggetti deboli.";
        i18n.it.lp_b3 = "<b>Bortle 3</b> — Cielo rurale<br>SQM 21.69–21.89 (zone 2a/2b)<br>Lievi cupole di luce all'orizzonte. M33 visibile ad occhio nudo. Eccellente per l'astrofotografia.";
        i18n.it.lp_b4 = "<b>Bortle 4</b> — Transizione rurale<br>SQM 21.25–21.69 (zone 3a/3b)<br>Bagliore visibile verso una o più città. Via Lattea mostra struttura delle corsie oscure.";
        i18n.it.lp_b5 = "<b>Bortle 5</b> — Cielo suburbano<br>SQM 19.50–21.25 (zone 4a/4b)<br>Via Lattea tenue solo allo zenit. Molte cupole di luce. Filtri broadband consigliati.";
        i18n.it.lp_b6 = "<b>Bortle 6</b> — Periferia urbana<br>SQM 19.50–20.02 (zona 5b)<br>Via Lattea marginale. Il cielo appare grigio fino a 35°. Filtri narrowband raccomandati.";
        i18n.it.lp_b7 = "<b>Bortle 7</b> — Cielo urbano<br>SQM 18.38–18.95 (zona 6b)<br>Via Lattea assente. Costellazioni con stelle mancanti. Solo narrowband.";
        i18n.it.lp_b8 = "<b>Bortle 8</b> — Centro urbano<br>SQM 17.80–18.38 (zona 7a)<br>Il cielo è grigio ovunque. Imaging possibile solo con filtri Ha/OIII.";
        i18n.it.lp_b9 = "<b>Bortle 9</b> — Centro città<br>SQM &lt;17.80 (zona 7b)<br>Cielo luminoso e scolorito. Solo luna, pianeti e stelle doppie senza filtri.";

        i18n.en.lp_b1 = "<b>Bortle 1</b> — Pristine sky<br>SQM &gt;22.00 mag/arcsec²<br>Virtually no artificial light. Gegenschein visible, Milky Way casts shadows. Ideal for any target.";
        i18n.en.lp_b2 = "<b>Bortle 2</b> — Very dark sky<br>SQM 21.89–21.99<br>No light domes. Clouds appear as black holes in the sky. Excellent for faint objects.";
        i18n.en.lp_b3 = "<b>Bortle 3</b> — Rural sky<br>SQM 21.69–21.89 (zones 2a/2b)<br>Slight light domes on horizon. M33 naked-eye visible. Excellent for astrophotography.";
        i18n.en.lp_b4 = "<b>Bortle 4</b> — Rural transition<br>SQM 21.25–21.69 (zones 3a/3b)<br>Glow visible toward one or more cities. Milky Way shows dark lane structure.";
        i18n.en.lp_b5 = "<b>Bortle 5</b> — Suburban sky<br>SQM 19.50–21.25 (zones 4a/4b)<br>Milky Way faint only at zenith. Many light domes. Broadband filters recommended.";
        i18n.en.lp_b6 = "<b>Bortle 6</b> — Urban fringe<br>SQM 19.50–20.02 (zone 5b)<br>Milky Way marginal. Sky appears grey up to 35°. Narrowband filters recommended.";
        i18n.en.lp_b7 = "<b>Bortle 7</b> — Urban sky<br>SQM 18.38–18.95 (zone 6b)<br>No Milky Way. Familiar constellations missing stars. Narrowband only.";
        i18n.en.lp_b8 = "<b>Bortle 8</b> — Urban center<br>SQM 17.80–18.38 (zone 7a)<br>Sky is grey everywhere. Imaging possible only with Ha/OIII filters.";
        i18n.en.lp_b9 = "<b>Bortle 9</b> — City center<br>SQM &lt;17.80 (zone 7b)<br>Bright discoloured sky. Only moon, planets and double stars without filters.";

        i18n.es.lp_b1 = "<b>Bortle 1</b> — Cielo prístino<br>SQM &gt;22.00 mag/arcsec²<br>Luminosidad artificial casi nula. Gegenschein visible, la Vía Láctea proyecta sombras. Ideal para cualquier objetivo.";
        i18n.es.lp_b2 = "<b>Bortle 2</b> — Cielo muy oscuro<br>SQM 21.89–21.99<br>Sin cúpulas de luz. Las nubes aparecen como agujeros negros. Excelente para objetos débiles.";
        i18n.es.lp_b3 = "<b>Bortle 3</b> — Cielo rural<br>SQM 21.69–21.89 (zonas 2a/2b)<br>Leves cúpulas en el horizonte. M33 visible a simple vista. Excelente para astrofotografía.";
        i18n.es.lp_b4 = "<b>Bortle 4</b> — Transición rural<br>SQM 21.25–21.69 (zonas 3a/3b)<br>Resplandor visible hacia ciudades. La Vía Láctea muestra estructura de carriles oscuros.";
        i18n.es.lp_b5 = "<b>Bortle 5</b> — Cielo suburbano<br>SQM 19.50–21.25 (zonas 4a/4b)<br>Vía Láctea tenue solo en el cénit. Muchas cúpulas de luz. Filtros broadband recomendados.";
        i18n.es.lp_b6 = "<b>Bortle 6</b> — Periferia urbana<br>SQM 19.50–20.02 (zona 5b)<br>Vía Láctea marginal. El cielo aparece gris hasta 35°. Filtros narrowband recomendados.";
        i18n.es.lp_b7 = "<b>Bortle 7</b> — Cielo urbano<br>SQM 18.38–18.95 (zona 6b)<br>Sin Vía Láctea. Constelaciones con estrellas faltantes. Solo narrowband.";
        i18n.es.lp_b8 = "<b>Bortle 8</b> — Centro urbano<br>SQM 17.80–18.38 (zona 7a)<br>El cielo es gris en todas partes. Imaging solo con filtros Ha/OIII.";
        i18n.es.lp_b9 = "<b>Bortle 9</b> — Centro ciudad<br>SQM &lt;17.80 (zona 7b)<br>Cielo brillante y decolorado. Solo luna, planetas y estrellas dobles sin filtros.";

        i18n.zh.lp_b1 = "<b>博特勒1级</b> — 原始天空<br>SQM &gt;22.00 mag/arcsec²<br>几乎无人工光。对地光可见，銀河投影。适合任何目标。";
        i18n.zh.lp_b2 = "<b>博特勒2级</b> — 极暗天空<br>SQM 21.89–21.99<br>无光穹。云彩呈黑洞状。适合拍摄暗弱天体。";
        i18n.zh.lp_b3 = "<b>博特勒3级</b> — 农村天空<br>SQM 21.69–21.89ﾈ2a/2b区ﾉ<br>地平线有轻微光穹。M33肉眼可见。适合天文摄影。";
        i18n.zh.lp_b4 = "<b>博特勒4级</b> — 农村过渡<br>SQM 21.25–21.69ﾈ3a/3b区ﾉ<br>城市方向可见辉光。銀河显示暗带结构。";
        i18n.zh.lp_b5 = "<b>博特勒5级</b> — 郊区天空<br>SQM 19.50–21.25ﾈ4a/4b区ﾉ<br>銀河仅在天顶隐约可见。多个光穹。建议使用宿带滤镜。";
        i18n.zh.lp_b6 = "<b>博特勒6级</b> — 城市边缘<br>SQM 19.50–20.02ﾈ5b区ﾉ<br>銀河勉强可见。天空呈灰色至35°。建议窄带滤镜。";
        i18n.zh.lp_b7 = "<b>博特勒7级</b> — 城市天空<br>SQM 18.38–18.95ﾈ6b区ﾉ<br>无銀河。星座缺少暗星。仅限窄带摄影。";
        i18n.zh.lp_b8 = "<b>博特勒8级</b> — 城市中心<br>SQM 17.80–18.38ﾈ7a区ﾉ<br>天空处处灰暗。仅可用Ha/OIII滤镜拍摄。";
        i18n.zh.lp_b9 = "<b>博特勒9级</b> — 市中心<br>SQM &lt;17.80ﾈ7b区ﾉ<br>天空明亮变色。无滤镜仅可观测月球、行星和双星。";

        i18n.it.info_hdr_row = "La riga <b>Light HDR</b> serve per la strategia ad alto dinamismo: affianca alle pose lunghe un set di esposizioni brevi per catturare i dettagli nei nuclei sovraesposti (es. nebulose planetarie, ammassi globulari) senza saturarli.<br><br>Imposta <b>Pose</b> e <b>Secondi</b> liberamente — i lucchetti 🔒 proteggono i tuoi valori personalizzati quando clicchi su 'Genera Sequenza Ottimale'.<br><br>Le pose HDR vengono incluse nel calcolo dei tempi e nell'export N.I.N.A., dove appaiono come blocco separato con il suffisso <i>HDR</i>.";
        i18n.en.info_hdr_row = "The <b>Light HDR</b> row enables a high-dynamic-range strategy: it pairs short exposures alongside the main long ones to capture detail in overexposed cores (e.g. planetary nebulae, globular clusters) without saturation.<br><br>Set <b>Frames</b> and <b>Seconds</b> freely — the 🔒 locks protect your custom values when you click 'Generate Optimal Sequence'.<br><br>HDR frames are included in the time calculation and in the N.I.N.A. export, where they appear as a separate block with the <i>HDR</i> suffix.";
        i18n.es.info_hdr_row = "La fila <b>Light HDR</b> permite una estrategia de alto rango dinámico: complementa las exposiciones largas con exposiciones cortas para capturar detalles en núcleos sobreexpuestos (nebulosas planetarias, cúmulos globulares) sin saturarlos.<br><br>Ajusta <b>Poses</b> y <b>Segundos</b> libremente — los 🔒 protegen tus valores personalizados al hacer clic en 'Generar Secuencia Óptima'.<br><br>Las poses HDR se incluyen en el cálculo de tiempos y en el export N.I.N.A., donde aparecen como bloque separado con el sufijo <i>HDR</i>.";
        i18n.zh.info_hdr_row = "<b>Light HDR</b> 行用于高动态范围策略：将短曝光与主要长曝光配合使用，以捕捉过曝核心（如行星状星云、球状星团）的细节而不饱和。<br><br>自由设置<b>帧数</b>和<b>秒数</b> — 🔒 锁定键在点击'生成最优序列'时保护您的自定义值。<br><br>HDR 帧将计入时间计算，并在 N.I.N.A. 导出文件中以独立模块显示，后缀为 <i>HDR</i>。";

        i18n.it.rotate_hint = "Per una visualizzazione ottimale della griglia filtri, ruota il telefono in orizzontale.";
        i18n.en.rotate_hint = "For optimal filter grid display, rotate your phone to landscape.";
        i18n.es.rotate_hint = "Para una visualización óptima de la cuadrícula, gira el teléfono en horizontal.";
        i18n.zh.rotate_hint = "为了最佳滤镜网格显示效果，请将手机横向旋转。";

        i18n.it.bin_label = "BIN:";
        i18n.en.bin_label = "BIN:";
        i18n.es.bin_label = "BIN:";
        i18n.zh.bin_label = "像素合并:";

        i18n.it.report_pdf_btn    = "Esporta Report HTML";
        i18n.en.report_pdf_btn    = "Export HTML Report";
        i18n.es.report_pdf_btn    = "Exportar Informe HTML";
        i18n.zh.report_pdf_btn    = "导出HTML报告";

        i18n.it.report_mn_pdf_btn = "Esporta Report HTML Progetto";
        i18n.en.report_mn_pdf_btn = "Export Project HTML Report";
        i18n.es.report_mn_pdf_btn = "Exportar Informe HTML del Proyecto";
        i18n.zh.report_mn_pdf_btn = "导出项目HTML报告";

        // ── Traduzioni PDF Report ──────────────────────────────────────────────
        i18n.it.rpt_session_title   = "Report Sessione di Ripresa";
        i18n.en.rpt_session_title   = "Imaging Session Report";
        i18n.es.rpt_session_title   = "Informe de Sesion de Captura";
        i18n.zh.rpt_session_title   = "拍摄会话报告";

        i18n.it.rpt_mn_title        = "Report Progetto Multinotte";
        i18n.en.rpt_mn_title        = "Multi-Night Project Report";
        i18n.es.rpt_mn_title        = "Informe Proyecto Multinoche";
        i18n.zh.rpt_mn_title        = "多夜项目报告";

        i18n.it.rpt_nights_lbl      = "notti";
        i18n.en.rpt_nights_lbl      = "nights";
        i18n.es.rpt_nights_lbl      = "noches";
        i18n.zh.rpt_nights_lbl      = "夜";

        i18n.it.rpt_generated       = "Generato il";
        i18n.en.rpt_generated       = "Generated on";
        i18n.es.rpt_generated       = "Generado el";
        i18n.zh.rpt_generated       = "生成于";

        i18n.it.rpt_page            = "Pag.";
        i18n.en.rpt_page            = "Page";
        i18n.es.rpt_page            = "Pag.";
        i18n.zh.rpt_page            = "第";

        // Titoli sezioni
        i18n.it.rpt_sec_target      = "Informazioni Target";
        i18n.en.rpt_sec_target      = "Target Information";
        i18n.es.rpt_sec_target      = "Informacion del Objetivo";
        i18n.zh.rpt_sec_target      = "目标信息";

        i18n.it.rpt_sec_optics      = "Setup Ottico";
        i18n.en.rpt_sec_optics      = "Optical Setup";
        i18n.es.rpt_sec_optics      = "Configuracion Optica";
        i18n.zh.rpt_sec_optics      = "光学设置";

        i18n.it.rpt_sec_ephemeris   = "Effemeridi della Notte";
        i18n.en.rpt_sec_ephemeris   = "Night Ephemeris";
        i18n.es.rpt_sec_ephemeris   = "Efemerides Nocturnas";
        i18n.zh.rpt_sec_ephemeris   = "夜间天文历";

        i18n.it.rpt_sec_program     = "Programmazione Sessione";
        i18n.en.rpt_sec_program     = "Session Schedule";
        i18n.es.rpt_sec_program     = "Programacion de Sesion";
        i18n.zh.rpt_sec_program     = "会话计划";

        i18n.it.rpt_sec_analysis    = "Analisi Strategica";
        i18n.en.rpt_sec_analysis    = "Strategic Analysis";
        i18n.es.rpt_sec_analysis    = "Analisis Estrategico";
        i18n.zh.rpt_sec_analysis    = "策略分析";

        i18n.it.rpt_sec_project     = "Riepilogo Progetto";
        i18n.en.rpt_sec_project     = "Project Summary";
        i18n.es.rpt_sec_project     = "Resumen del Proyecto";
        i18n.zh.rpt_sec_project     = "项目摘要";

        // Label griglia target
        i18n.it.rpt_label_type      = "Tipologia";
        i18n.en.rpt_label_type      = "Type";
        i18n.es.rpt_label_type      = "Tipo";
        i18n.zh.rpt_label_type      = "类型";

        i18n.it.rpt_label_mag       = "Magnitudine App.";
        i18n.en.rpt_label_mag       = "App. Magnitude";
        i18n.es.rpt_label_mag       = "Magnitud Ap.";
        i18n.zh.rpt_label_mag       = "视星等";

        i18n.it.rpt_label_dist      = "Distanza";
        i18n.en.rpt_label_dist      = "Distance";
        i18n.es.rpt_label_dist      = "Distancia";
        i18n.zh.rpt_label_dist      = "距离";

        i18n.it.rpt_label_size      = "Dimensione";
        i18n.en.rpt_label_size      = "Size";
        i18n.es.rpt_label_size      = "Tamano";
        i18n.zh.rpt_label_size      = "尺寸";

        // Label griglia setup ottico
        i18n.it.rpt_label_focal     = "Telescopio - Focale";
        i18n.en.rpt_label_focal     = "Telescope - Focal Length";
        i18n.es.rpt_label_focal     = "Telescopio - Focal";
        i18n.zh.rpt_label_focal     = "望远镜 - 焦距";

        i18n.it.rpt_label_focal2    = "Focale";
        i18n.en.rpt_label_focal2    = "Focal Length";
        i18n.es.rpt_label_focal2    = "Focal";
        i18n.zh.rpt_label_focal2    = "焦距";

        i18n.it.rpt_label_diameter  = "Diametro / Rapporto";
        i18n.en.rpt_label_diameter  = "Diameter / Ratio";
        i18n.es.rpt_label_diameter  = "Diametro / Relacion";
        i18n.zh.rpt_label_diameter  = "口径 / 焦比";

        i18n.it.rpt_label_sensorw   = "Sensore Larg. W";
        i18n.en.rpt_label_sensorw   = "Sensor Width W";
        i18n.es.rpt_label_sensorw   = "Sensor Ancho W";
        i18n.zh.rpt_label_sensorw   = "传感器宽度 W";

        i18n.it.rpt_label_sensorh   = "Sensore Alt. H";
        i18n.en.rpt_label_sensorh   = "Sensor Height H";
        i18n.es.rpt_label_sensorh   = "Sensor Alto H";
        i18n.zh.rpt_label_sensorh   = "传感器高度 H";

        i18n.it.rpt_label_sensor_wh = "Sensore W x H";
        i18n.en.rpt_label_sensor_wh = "Sensor W x H";
        i18n.es.rpt_label_sensor_wh = "Sensor W x H";
        i18n.zh.rpt_label_sensor_wh = "传感器 W x H";

        i18n.it.rpt_label_pixel     = "Pixel";
        i18n.en.rpt_label_pixel     = "Pixel Size";
        i18n.es.rpt_label_pixel     = "Pixel";
        i18n.zh.rpt_label_pixel     = "像素尺寸";

        i18n.it.rpt_label_mode      = "Modalita";
        i18n.en.rpt_label_mode      = "Mode";
        i18n.es.rpt_label_mode      = "Modo";
        i18n.zh.rpt_label_mode      = "模式";

        i18n.it.rpt_label_samp_native = "Campionamento nativo";
        i18n.en.rpt_label_samp_native = "Native Sampling";
        i18n.es.rpt_label_samp_native = "Muestreo Nativo";
        i18n.zh.rpt_label_samp_native = "原始采样";

        i18n.it.rpt_label_samp      = "Campionamento";
        i18n.en.rpt_label_samp      = "Sampling";
        i18n.es.rpt_label_samp      = "Muestreo";
        i18n.zh.rpt_label_samp      = "采样率";

        i18n.it.rpt_label_bin       = "BIN sessione";
        i18n.en.rpt_label_bin       = "Session BIN";
        i18n.es.rpt_label_bin       = "BIN de sesion";
        i18n.zh.rpt_label_bin       = "会话像素合并";

        i18n.it.rpt_label_bin_sensor = "BIN / Tipo sensore";
        i18n.en.rpt_label_bin_sensor = "BIN / Sensor Type";
        i18n.es.rpt_label_bin_sensor = "BIN / Tipo sensor";
        i18n.zh.rpt_label_bin_sensor = "像素合并 / 传感器类型";

        i18n.it.rpt_label_fov       = "FOV calcolato";
        i18n.en.rpt_label_fov       = "Calculated FOV";
        i18n.es.rpt_label_fov       = "FOV calculado";
        i18n.zh.rpt_label_fov       = "计算FOV";

        i18n.it.rpt_label_rotation  = "Rotazione PA";
        i18n.en.rpt_label_rotation  = "PA Rotation";
        i18n.es.rpt_label_rotation  = "Rotacion PA";
        i18n.zh.rpt_label_rotation  = "位置角旋转";

        i18n.it.rpt_label_sensor_type = "Tipo sensore";
        i18n.en.rpt_label_sensor_type = "Sensor Type";
        i18n.es.rpt_label_sensor_type = "Tipo de sensor";
        i18n.zh.rpt_label_sensor_type = "传感器类型";

        i18n.it.rpt_label_sensor    = "Sensore";
        i18n.en.rpt_label_sensor    = "Sensor";
        i18n.es.rpt_label_sensor    = "Sensor";
        i18n.zh.rpt_label_sensor    = "传感器";

        // Label griglia effemeridi
        i18n.it.rpt_label_sunset    = "Tramonto";
        i18n.en.rpt_label_sunset    = "Sunset";
        i18n.es.rpt_label_sunset    = "Puesta de sol";
        i18n.zh.rpt_label_sunset    = "日落";

        i18n.it.rpt_label_nightstart = "Inizio Notte Astr.";
        i18n.en.rpt_label_nightstart = "Astro Night Start";
        i18n.es.rpt_label_nightstart = "Inicio Noche Astro.";
        i18n.zh.rpt_label_nightstart = "天文夜开始";

        i18n.it.rpt_label_flip      = "Meridian Flip";
        i18n.en.rpt_label_flip      = "Meridian Flip";
        i18n.es.rpt_label_flip      = "Meridian Flip";
        i18n.zh.rpt_label_flip      = "子午翻转";

        i18n.it.rpt_label_nightend  = "Fine Notte Astr.";
        i18n.en.rpt_label_nightend  = "Astro Night End";
        i18n.es.rpt_label_nightend  = "Fin Noche Astro.";
        i18n.zh.rpt_label_nightend  = "天文夜结束";

        i18n.it.rpt_label_sunrise   = "Alba";
        i18n.en.rpt_label_sunrise   = "Sunrise";
        i18n.es.rpt_label_sunrise   = "Amanecer";
        i18n.zh.rpt_label_sunrise   = "日出";

        i18n.it.rpt_label_window    = "Finestra ripresa";
        i18n.en.rpt_label_window    = "Imaging Window";
        i18n.es.rpt_label_window    = "Ventana de captura";
        i18n.zh.rpt_label_window    = "拍摄时间窗口";

        // Label griglia programmazione
        i18n.it.rpt_label_start     = "Inizio";
        i18n.en.rpt_label_start     = "Start";
        i18n.es.rpt_label_start     = "Inicio";
        i18n.zh.rpt_label_start     = "开始";

        i18n.it.rpt_label_end       = "Fine";
        i18n.en.rpt_label_end       = "End";
        i18n.es.rpt_label_end       = "Fin";
        i18n.zh.rpt_label_end       = "结束";

        i18n.it.rpt_label_duration  = "Durata totale";
        i18n.en.rpt_label_duration  = "Total Duration";
        i18n.es.rpt_label_duration  = "Duracion total";
        i18n.zh.rpt_label_duration  = "总时长";

        i18n.it.rpt_label_frames    = "Frame totali";
        i18n.en.rpt_label_frames    = "Total Frames";
        i18n.es.rpt_label_frames    = "Fotogramas totales";
        i18n.zh.rpt_label_frames    = "总帧数";

        i18n.it.rpt_label_int_net   = "Integrazione netta";
        i18n.en.rpt_label_int_net   = "Net Integration";
        i18n.es.rpt_label_int_net   = "Integracion neta";
        i18n.zh.rpt_label_int_net   = "净积分时间";

        i18n.it.rpt_label_int_total = "Integrazione totale";
        i18n.en.rpt_label_int_total = "Total Integration";
        i18n.es.rpt_label_int_total = "Integracion total";
        i18n.zh.rpt_label_int_total = "总积分时间";

        i18n.it.rpt_label_nights    = "Notti pianificate";
        i18n.en.rpt_label_nights    = "Planned Nights";
        i18n.es.rpt_label_nights    = "Noches planificadas";
        i18n.zh.rpt_label_nights    = "计划夜数";

        i18n.it.rpt_label_tpt       = "Obiettivo TPT";
        i18n.en.rpt_label_tpt       = "TPT Goal";
        i18n.es.rpt_label_tpt       = "Objetivo TPT";
        i18n.zh.rpt_label_tpt       = "TPT目标";

        i18n.it.rpt_label_context   = "Modalità ripresa";
        i18n.en.rpt_label_context   = "Capture Mode";
        i18n.es.rpt_label_context   = "Modo de captura";
        i18n.zh.rpt_label_context   = "拍摄模式";

        i18n.it.rpt_label_nights_vs = "Notti completate / pianificate";
        i18n.en.rpt_label_nights_vs = "Completed / Planned nights";
        i18n.es.rpt_label_nights_vs = "Noches completadas / planificadas";
        i18n.zh.rpt_label_nights_vs = "已完成 / 计划夜数";

        i18n.it.rpt_label_night_int = "Integrazione notte:";
        i18n.en.rpt_label_night_int = "Night integration:";
        i18n.es.rpt_label_night_int = "Integracion noche:";
        i18n.zh.rpt_label_night_int = "本夜积分:";

        // Valori fissi
        i18n.it.rpt_val_mono        = "Monocromatico";
        i18n.en.rpt_val_mono        = "Monochrome";
        i18n.es.rpt_val_mono        = "Monocromático";
        i18n.zh.rpt_val_mono        = "单色";

        i18n.it.rpt_val_color       = "Colore (OSC)";
        i18n.en.rpt_val_color       = "Color (OSC)";
        i18n.es.rpt_val_color       = "Color (OSC)";
        i18n.zh.rpt_val_color       = "彩色 (OSC)";

        i18n.it.rpt_val_single      = "Scatto Singolo";
        i18n.en.rpt_val_single      = "Single Frame";
        i18n.es.rpt_val_single      = "Disparo Unico";
        i18n.zh.rpt_val_single      = "单次拍摄";

        i18n.it.rpt_val_mosaic      = "Mosaico";
        i18n.en.rpt_val_mosaic      = "Mosaic";
        i18n.es.rpt_val_mosaic      = "Mosaico";
        i18n.zh.rpt_val_mosaic      = "马赛克";

        i18n.it.rpt_val_pro         = "PRO";
        i18n.en.rpt_val_pro         = "PRO";
        i18n.es.rpt_val_pro         = "PRO";
        i18n.zh.rpt_val_pro         = "PRO";

        i18n.it.rpt_val_smart       = "Smart";
        i18n.en.rpt_val_smart       = "Smart";
        i18n.es.rpt_val_smart       = "Smart";
        i18n.zh.rpt_val_smart       = "Smart";

        // Intestazione tabella filtri
        i18n.it.rpt_th_filter       = "Filtro";
        i18n.en.rpt_th_filter       = "Filter";
        i18n.es.rpt_th_filter       = "Filtro";
        i18n.zh.rpt_th_filter       = "滤镜";

        i18n.it.rpt_th_frames       = "Pose";
        i18n.en.rpt_th_frames       = "Frames";
        i18n.es.rpt_th_frames       = "Poses";
        i18n.zh.rpt_th_frames       = "帧数";

        i18n.it.rpt_th_exp          = "Esposizione";
        i18n.en.rpt_th_exp          = "Exposure";
        i18n.es.rpt_th_exp          = "Exposicion";
        i18n.zh.rpt_th_exp          = "曝光时间";

        i18n.it.rpt_th_gain         = "Gain";
        i18n.en.rpt_th_gain         = "Gain";
        i18n.es.rpt_th_gain         = "Ganancia";
        i18n.zh.rpt_th_gain         = "增益";

        i18n.it.rpt_th_offset       = "Offset";
        i18n.en.rpt_th_offset       = "Offset";
        i18n.es.rpt_th_offset       = "Offset";
        i18n.zh.rpt_th_offset       = "偏置";

        i18n.it.rpt_th_bin          = "BIN";
        i18n.en.rpt_th_bin          = "BIN";
        i18n.es.rpt_th_bin          = "BIN";
        i18n.zh.rpt_th_bin          = "像素合并";

        i18n.it.rpt_th_total        = "Totale";
        i18n.en.rpt_th_total        = "Total";
        i18n.es.rpt_th_total        = "Total";
        i18n.zh.rpt_th_total        = "合计";

        // Consiglio tattico
        i18n.it.rpt_tip_label       = "Consiglio Tattico:";
        i18n.en.rpt_tip_label       = "Tactical Tip:";
        i18n.es.rpt_tip_label       = "Consejo Tactico:";
        i18n.zh.rpt_tip_label       = "战术建议:";

        // Qualita campionamento (forma lunga singola notte)
        i18n.it.rpt_q_over          = "Sovracampionamento - stai sprecando fotoni";
        i18n.en.rpt_q_over          = "Oversampling - you are wasting photons";
        i18n.es.rpt_q_over          = "Sobremuestreo - estas desperdiciando fotones";
        i18n.zh.rpt_q_over          = "过采样 - 正在浪费光子";

        i18n.it.rpt_q_ideal         = "Campionamento ideale - configurazione ottimale";
        i18n.en.rpt_q_ideal         = "Ideal sampling - optimal setup";
        i18n.es.rpt_q_ideal         = "Muestreo ideal - configuracion optima";
        i18n.zh.rpt_q_ideal         = "理想采样 - 最优配置";

        i18n.it.rpt_q_under         = "Sottocampionamento - stelle leggermente squadrate";
        i18n.en.rpt_q_under         = "Undersampling - slightly squared stars";
        i18n.es.rpt_q_under         = "Submuestreo - estrellas ligeramente cuadradas";
        i18n.zh.rpt_q_under         = "欠采样 - 星点略呈方形";

        // Qualita campionamento (forma breve multinotte)
        i18n.it.rpt_q_over_s        = "Sovracampionamento";
        i18n.en.rpt_q_over_s        = "Oversampling";
        i18n.es.rpt_q_over_s        = "Sobremuestreo";
        i18n.zh.rpt_q_over_s        = "过采样";

        i18n.it.rpt_q_ideal_s       = "Campionamento ideale";
        i18n.en.rpt_q_ideal_s       = "Ideal sampling";
        i18n.es.rpt_q_ideal_s       = "Muestreo ideal";
        i18n.zh.rpt_q_ideal_s       = "理想采样";

        i18n.it.rpt_q_under_s       = "Sottocampionamento";
        i18n.en.rpt_q_under_s       = "Undersampling";
        i18n.es.rpt_q_under_s       = "Submuestreo";
        i18n.zh.rpt_q_under_s       = "欠采样";

        // Qualita integrazione
        i18n.it.rpt_q_int_low       = "Integrazione bassa - aumenta le pose";
        i18n.en.rpt_q_int_low       = "Low integration - add more frames";
        i18n.es.rpt_q_int_low       = "Integracion baja - agrega mas poses";
        i18n.zh.rpt_q_int_low       = "积分不足 - 请增加帧数";

        i18n.it.rpt_q_int_good      = "Integrazione buona - sufficiente per soggetti brillanti";
        i18n.en.rpt_q_int_good      = "Good integration - sufficient for bright targets";
        i18n.es.rpt_q_int_good      = "Buena integracion - suficiente para objetos brillantes";
        i18n.zh.rpt_q_int_good      = "积分良好 - 适合亮目标";

        i18n.it.rpt_q_int_high      = "Integrazione elevata - ottima per soggetti deboli";
        i18n.en.rpt_q_int_high      = "High integration - excellent for faint targets";
        i18n.es.rpt_q_int_high      = "Alta integracion - excelente para objetos debiles";
        i18n.zh.rpt_q_int_high      = "积分充足 - 适合暗弱目标";

        i18n.it.rpt_q_int_low_s     = "Integrazione bassa";
        i18n.en.rpt_q_int_low_s     = "Low integration";
        i18n.es.rpt_q_int_low_s     = "Integracion baja";
        i18n.zh.rpt_q_int_low_s     = "积分不足";

        i18n.it.rpt_q_int_good_s    = "Integrazione buona";
        i18n.en.rpt_q_int_good_s    = "Good integration";
        i18n.es.rpt_q_int_good_s    = "Buena integracion";
        i18n.zh.rpt_q_int_good_s    = "积分良好";

        i18n.it.rpt_q_int_high_s    = "Integrazione elevata";
        i18n.en.rpt_q_int_high_s    = "High integration";
        i18n.es.rpt_q_int_high_s    = "Alta integracion";
        i18n.zh.rpt_q_int_high_s    = "积分充足";

        // Alert
        i18n.it.rpt_alert_no_target = "Nessun target selezionato!";
        i18n.en.rpt_alert_no_target = "No target selected!";
        i18n.es.rpt_alert_no_target = "Ningun objetivo seleccionado!";
        i18n.zh.rpt_alert_no_target = "未选择目标！";

        i18n.it.rpt_alert_no_lib    = "Libreria PDF non caricata.\nVerifica la connessione internet e ricarica la pagina.";
        i18n.en.rpt_alert_no_lib    = "PDF library not loaded.\nCheck your internet connection and reload the page.";
        i18n.es.rpt_alert_no_lib    = "Libreria PDF no cargada.\nVerifica la conexion a internet y recarga la pagina.";
        i18n.zh.rpt_alert_no_lib    = "PDF库未加载。\n请检查网络连接后重新加载页面。";

        i18n.it.rpt_frames_unit     = "pose";
        i18n.en.rpt_frames_unit     = "frames";
        i18n.es.rpt_frames_unit     = "poses";
        i18n.zh.rpt_frames_unit     = "帧";

        i18n.it.rpt_calib_dark      = "Dark";
        i18n.en.rpt_calib_dark      = "Dark";
        i18n.es.rpt_calib_dark      = "Dark";
        i18n.zh.rpt_calib_dark      = "暗帧";

        i18n.it.rpt_calib_bias      = "Bias";
        i18n.en.rpt_calib_bias      = "Bias";
        i18n.es.rpt_calib_bias      = "Bias";
        i18n.zh.rpt_calib_bias      = "偏置帧";

        i18n.it.rpt_calib_overhead  = "overhead";
        i18n.en.rpt_calib_overhead  = "overhead";
        i18n.es.rpt_calib_overhead  = "overhead";
        i18n.zh.rpt_calib_overhead  = "开销";

        i18n.it.sw_update_msg       = "Aggiornamento disponibile";
        i18n.en.sw_update_msg       = "Update available";
        i18n.es.sw_update_msg       = "Actualizacion disponible";
        i18n.zh.sw_update_msg       = "有可用更新";

        i18n.it.save_tel_title      = "Salva Telescopio";
        i18n.en.save_tel_title      = "Save Telescope";
        i18n.es.save_tel_title      = "Guardar Telescopio";
        i18n.zh.save_tel_title      = "保存望远镜";

        i18n.it.save_tel_label      = "Nome telescopio / obiettivo:";
        i18n.en.save_tel_label      = "Telescope / lens name:";
        i18n.es.save_tel_label      = "Nombre del telescopio / objetivo:";
        i18n.zh.save_tel_label      = "望远镜 / 镜头名称:";

        i18n.it.save_tel_confirm    = "Salva";
        i18n.en.save_tel_confirm    = "Save";
        i18n.es.save_tel_confirm    = "Guardar";
        i18n.zh.save_tel_confirm    = "保存";

        i18n.it.save_tel_cancel     = "Annulla";
        i18n.en.save_tel_cancel     = "Cancel";
        i18n.es.save_tel_cancel     = "Cancelar";
        i18n.zh.save_tel_cancel     = "取消";

        i18n.it.del_tel_btn         = "";
        i18n.en.del_tel_btn         = "";
        i18n.es.del_tel_btn         = "";
        i18n.zh.del_tel_btn         = "";

        i18n.it.del_tel_title       = "Elimina Telescopio";
        i18n.en.del_tel_title       = "Delete Telescope";
        i18n.es.del_tel_title       = "Eliminar Telescopio";
        i18n.zh.del_tel_title       = "删除望远镜";

        i18n.it.del_tel_empty       = "Nessun telescopio salvato.";

        // Bortle
        i18n.it.bortle_label   = "Bortle (inquinamento luminoso):";
        i18n.en.bortle_label   = "Bortle (light pollution):";
        i18n.es.bortle_label   = "Bortle (contaminación lumínica):";
        i18n.zh.bortle_label   = "Bortle（光污染等级）:";

        i18n.it.bortle_1 = "1 — Cielo eccellente (buio totale)";
        i18n.en.bortle_1 = "1 — Excellent sky (total darkness)";
        i18n.es.bortle_1 = "1 — Cielo excelente (oscuridad total)";
        i18n.zh.bortle_1 = "1 — 优秀天空（完全黑暗）";

        i18n.it.bortle_2 = "2 — Cielo molto buio";
        i18n.en.bortle_2 = "2 — Very dark sky";
        i18n.es.bortle_2 = "2 — Cielo muy oscuro";
        i18n.zh.bortle_2 = "2 — 非常暗的天空";

        i18n.it.bortle_3 = "3 — Cielo rurale";
        i18n.en.bortle_3 = "3 — Rural sky";
        i18n.es.bortle_3 = "3 — Cielo rural";
        i18n.zh.bortle_3 = "3 — 农村天空";

        i18n.it.bortle_4 = "4 — Periferia rurale/urbana";
        i18n.en.bortle_4 = "4 — Rural/urban transition";
        i18n.es.bortle_4 = "4 — Transición rural/urbana";
        i18n.zh.bortle_4 = "4 — 农村/城市过渡带";

        i18n.it.bortle_5 = "5 — Periferia (cielo suburbano)";
        i18n.en.bortle_5 = "5 — Suburban sky";
        i18n.es.bortle_5 = "5 — Cielo suburbano";
        i18n.zh.bortle_5 = "5 — 郊区天空";

        i18n.it.bortle_6 = "6 — Periferia urbana";
        i18n.en.bortle_6 = "6 — Bright suburban sky";
        i18n.es.bortle_6 = "6 — Periferia urbana";
        i18n.zh.bortle_6 = "6 — 明亮郊区天空";

        i18n.it.bortle_7 = "7 — Cielo urbano";
        i18n.en.bortle_7 = "7 — Urban sky";
        i18n.es.bortle_7 = "7 — Cielo urbano";
        i18n.zh.bortle_7 = "7 — 城市天空";

        i18n.it.bortle_8 = "8 — Città (inquinamento elevato)";
        i18n.en.bortle_8 = "8 — City sky (heavy pollution)";
        i18n.es.bortle_8 = "8 — Ciudad (contaminación alta)";
        i18n.zh.bortle_8 = "8 — 城市天空（严重污染）";

        i18n.it.bortle_9 = "9 — Centro città (cielo arancione)";
        i18n.en.bortle_9 = "9 — Inner city (orange sky)";
        i18n.es.bortle_9 = "9 — Centro ciudad (cielo naranja)";
        i18n.zh.bortle_9 = "9 — 市中心（橙色天空）";

        i18n.it.lp_layer = "Inquinamento Luminoso";
        i18n.en.lp_layer = "Light Pollution";

        i18n.it.wind_layer = "Vento";
        i18n.en.wind_layer = "Wind";
        i18n.es.wind_layer = "Viento";
        i18n.zh.wind_layer = "风速";
        i18n.es.lp_layer = "Contaminación Lumínica";
        i18n.zh.lp_layer = "光污染";
        // Legenda LP
        i18n.it.lp_legend_title = "Scala Inquinamento Luminoso (Lorenz 2025)";
        i18n.en.lp_legend_title = "Light Pollution Scale (Lorenz 2025)";
        i18n.es.lp_legend_title = "Escala de Contaminación Lumínica (Lorenz 2025)";
        i18n.zh.lp_legend_title = "光污染等级（Lorenz 2025）";
        i18n.it.bortle_info_tip = "💡 Non sei sicuro del tuo Bortle? Attiva il layer <b>Inq. Luminoso</b> sulla mappa: i colori (blu→verde→giallo→rosso→bianco) corrispondono ai livelli Bortle 1→9. Individua la tua posizione e scegli il valore corrispondente.";
        i18n.en.bortle_info_tip = "💡 Not sure about your Bortle? Enable the <b>Light Pollution</b> layer on the map: colors (blue→green→yellow→red→white) correspond to Bortle levels 1→9. Find your location and pick the matching value.";
        i18n.es.bortle_info_tip = "💡 ¿No estás seguro de tu Bortle? Activa la capa <b>Contaminación Lumínica</b> en el mapa: los colores (azul→verde→amarillo→rojo→blanco) corresponden a los niveles Bortle 1→9. Localiza tu posición y elige el valor correspondiente.";
        i18n.zh.bortle_info_tip = "💡 不确定你的博特尔等级？在地图上启用<b>光污染</b>图层：颜色（蓝→绿→黄→红→白）对应博特尔1→9级。找到你的位置并选择对应的值。";
        i18n.en.del_tel_empty       = "No saved telescopes.";
        i18n.es.del_tel_empty       = "No hay telescopios guardados.";
        i18n.zh.del_tel_empty       = "没有已保存的望远镜。";

        i18n.it.sw_update_btn       = "Ricarica";
        i18n.en.sw_update_btn       = "Reload";
        i18n.es.sw_update_btn       = "Recargar";
        i18n.zh.sw_update_btn       = "刷新";

        i18n.it.rpt_alert_no_nights = "Nessuna notte pianificata!";
        i18n.en.rpt_alert_no_nights = "No nights planned!";
        i18n.es.rpt_alert_no_nights = "Ninguna noche planificada!";
        i18n.zh.rpt_alert_no_nights = "未规划任何夜晚！";

        i18n.it.del_tel_empty       = "Nessun telescopio salvato.";
        i18n.en.del_tel_empty       = "No saved telescopes.";
        i18n.es.del_tel_empty       = "No hay telescopios guardados.";
        i18n.zh.del_tel_empty       = "没有已保存的望远镜。";

        // --- CHANGELOG v5.9.3 ---
        i18n.it.cl_update_label     = "Aggiornamento";
        i18n.en.cl_update_label     = "Update";
        i18n.es.cl_update_label     = "Actualización";
        i18n.zh.cl_update_label     = "更新";

        i18n.it.cl_subtitle         = "Novità rispetto alla versione precedente";
        i18n.en.cl_subtitle         = "What's new since the previous version";
        i18n.es.cl_subtitle         = "Novedades respecto a la versión anterior";
        i18n.zh.cl_subtitle         = "与上一版本相比的新内容";

        i18n.it.report_download_ok = "Report salvato con successo!";
        i18n.en.report_download_ok = "Report saved successfully!";
        i18n.es.report_download_ok = "¡Informe guardado con éxito!";
        i18n.zh.report_download_ok = "报告保存成功！";

        // Filtro narrowband OSC
        i18n.it.info_filter_type = "Seleziona il filtro narrowband montato sulla camera OSC.<br><br><b>Dual-Band (Ha+OIII):</b> Passa solo Hα (656nm) e OIII (500nm). Ideale per nebulose a emissione sotto cieli inquinati. Richiede pose lunghe (10–25 min).<br><br><b>Quad-Band:</b> Aggiunge SII e Hβ al dual-band. Più segnale per nebulose ricche di zolfo. Riduzione fondo cielo leggermente inferiore al dual-band.<br><br><b>Attenzione:</b> questi filtri non funzionano su galassie e nebulose a riflessione.";
        i18n.en.info_filter_type = "Select the narrowband filter mounted on your OSC camera.<br><br><b>Dual-Band (Ha+OIII):</b> Passes only Hα (656nm) and OIII (500nm). Ideal for emission nebulae under light-polluted skies. Requires long exposures (10–25 min).<br><br><b>Quad-Band:</b> Adds SII and Hβ to dual-band. More signal for sulphur-rich nebulae. Slightly lower sky rejection than dual-band.<br><br><b>Warning:</b> these filters do not work on galaxies and reflection nebulae.";
        i18n.es.info_filter_type = "Selecciona el filtro de banda estrecha montado en tu cámara OSC.<br><br><b>Dual-Band (Ha+OIII):</b> Solo pasa Hα (656nm) y OIII (500nm). Ideal para nebulosas de emisión bajo cielos contaminados. Requiere poses largas (10–25 min).<br><br><b>Quad-Band:</b> Añade SII y Hβ al dual-band. Más señal para nebulosas ricas en azufre.<br><br><b>Atención:</b> estos filtros no funcionan en galaxias y nebulosas de reflexión.";
        i18n.zh.info_filter_type = "选择安装在OSC相机上的窄带滤镜。<br><br><b>双频带 (Ha+OIII)：</b>仅通过Hα(656nm)和OIII(500nm)。适合在光污染天空下拍摄发射星云，需要长时间曝光(10-25分钟)。<br><br><b>四频带：</b>在双频带基础上增加SII和Hβ，对富含硫的星云信号更强。<br><br><b>注意：</b>这些滤镜对星系和反射星云无效。";

        i18n.it.filter_type_none = "Nessun filtro NB";
        i18n.en.filter_type_none = "No NB filter";
        i18n.es.filter_type_none = "Sin filtro NB";
        i18n.zh.filter_type_none = "无窄带滤镜";

        i18n.it.filter_type_dual = "Dual-band (Ha+OIII)";
        i18n.en.filter_type_dual = "Dual-band (Ha+OIII)";
        i18n.es.filter_type_dual = "Dual-banda (Ha+OIII)";
        i18n.zh.filter_type_dual = "双频带 (Ha+OIII)";

        i18n.it.filter_type_quad = "Quad-band (Ha+OIII+SII+Hβ)";
        i18n.en.filter_type_quad = "Quad-band (Ha+OIII+SII+Hβ)";
        i18n.es.filter_type_quad = "Cuatro bandas (Ha+OIII+SII+Hβ)";
        i18n.zh.filter_type_quad = "四频带 (Ha+OIII+SII+Hβ)";

        // Filtro OSC dual/quad-band
        i18n.it.filter_osc_none = "Nessun filtro";
        i18n.en.filter_osc_none = "No filter";
        i18n.es.filter_osc_none = "Sin filtro";
        i18n.zh.filter_osc_none = "无滤镜";

        i18n.it.filter_osc_dual = "Dual-band (Ha+OIII)";
        i18n.en.filter_osc_dual = "Dual-band (Ha+OIII)";
        i18n.es.filter_osc_dual = "Doble banda (Ha+OIII)";
        i18n.zh.filter_osc_dual = "双波段 (Ha+OIII)";

        i18n.it.filter_osc_quad = "Quad-band (Ha+OIII+SII+Hβ)";
        i18n.en.filter_osc_quad = "Quad-band (Ha+OIII+SII+Hβ)";
        i18n.es.filter_osc_quad = "Cuatro bandas (Ha+OIII+SII+Hβ)";
        i18n.zh.filter_osc_quad = "四波段 (Ha+OIII+SII+Hβ)";


        i18n.it.info_filter_osc = "Filtri Narrowband OSC\n\nDual-band: passa solo Ha e OIII. Riduce il fondo cielo del 94-95%. Ideale per nebulose a emissione da cieli urbani. Richiede pose lunghe (10-20 min). Non usare su galassie.\n\nQuad-band: aggiunge SII e H-beta. Utile per nebulose con forte emissione SII. Riduzione fondo cielo leggermente inferiore al dual-band.\n\nIl calcolo del tempo di posa si aggiorna automaticamente.";
        i18n.en.info_filter_osc = "OSC Narrowband Filters\n\nDual-band: passes only Ha and OIII. Reduces sky background by 94-95%. Ideal for emission nebulae from light-polluted skies. Requires long exposures (10-20 min). Do not use on galaxies.\n\nQuad-band: adds SII and H-beta bands. Useful for nebulae with strong SII emission. Sky reduction slightly lower than dual-band.\n\nExposure time is updated automatically.";
        i18n.es.info_filter_osc = "Filtros Narrowband OSC\n\nDoble banda: deja pasar solo Ha y OIII. Reduce el fondo del cielo un 94-95%. Ideal para nebulosas de emision desde cielos urbanos. Requiere poses largas (10-20 min). No usar en galaxias.\n\nCuatro bandas: anade SII y H-beta. Util para nebulosas con fuerte emision SII. Reduccion del fondo ligeramente menor.\n\nEl tiempo de exposicion se actualiza automaticamente.";
        i18n.zh.info_filter_osc = "OSC窄带滤镜\n\n双波段：仅透过Ha和OIII。将背景降低94-95%。适合城市天空下的发射星云。需要长曝光(10-20分钟)。不适用于星系。\n\n四波段：增加SII和H-beta。适用于SII发射强烈的星云。背景降低效果略低。\n\n曝光时间会自动更新。";

                i18n.it.warn_not_visible  = "Attenzione: questo oggetto non raggiungerà i 30° sull'orizzonte stanotte. Scegli una notte diversa o un altro target.";
        i18n.en.warn_not_visible  = "Warning: this object will not reach 30° above the horizon tonight. Choose a different night or target.";
        i18n.es.warn_not_visible  = "Atención: este objeto no alcanzará los 30° sobre el horizonte esta noche. Elige otra noche u otro objetivo.";
        i18n.zh.warn_not_visible  = "警告：今晚该目标不会升至地平线30°以上。请选择其他夜晚或目标。";

        i18n.it.warn_already_set  = "Attenzione: questo oggetto non è più visibile a quest'ora — è già tramontato sotto i 30°. La finestra di ripresa di stanotte è terminata.";
        i18n.en.warn_already_set  = "Warning: this object is no longer visible at this time — it has already set below 30°. Tonight's imaging window has ended.";
        i18n.es.warn_already_set  = "Atención: este objeto ya no es visible a esta hora — ya se ha puesto por debajo de 30°. La ventana de captura de esta noche ha terminado.";
        i18n.zh.warn_already_set  = "警告：此目标当前已不可见——已降至30°以下。今晚的拍摄窗口已结束。";

        i18n.it.nina_osc_filter_label = "Nome filtro in N.I.N.A.";
        i18n.en.nina_osc_filter_label = "Filter name in N.I.N.A.";
        i18n.es.nina_osc_filter_label = "Nombre del filtro en N.I.N.A.";
        i18n.zh.nina_osc_filter_label = "N.I.N.A.中的滤镜名称";

        i18n.it.nina_osc_filter_info = "Inserisci il nome esatto del filtro dual/quad-band come appare nella tua ruota portafiltri in N.I.N.A. (es. \"L-eXtreme\", \"ALP-T\", \"L-Ultimate\"). Se lasci vuoto viene usato \"Dual-band\" o \"Quad-band\" come default. Il nome viene inserito nel blocco SwitchFilter della sequenza esportata.";
        i18n.en.nina_osc_filter_info = "Enter the exact name of your dual/quad-band filter as it appears in your N.I.N.A. filter wheel (e.g. \"L-eXtreme\", \"ALP-T\", \"L-Ultimate\"). If left empty, \"Dual-band\" or \"Quad-band\" is used as default. The name is inserted in the SwitchFilter block of the exported sequence.";
        i18n.es.nina_osc_filter_info = "Introduce el nombre exacto del filtro dual/quad-band tal como aparece en tu rueda de filtros de N.I.N.A. (p.ej. \"L-eXtreme\", \"ALP-T\"). Si se deja vacío se usa \"Dual-band\" o \"Quad-band\" por defecto.";
        i18n.zh.nina_osc_filter_info = "输入双/四波段滤镜在N.I.N.A.滤镜轮中显示的确切名称（如\"L-eXtreme\"、\"ALP-T\"）。留空则默认使用\"Dual-band\"或\"Quad-band\"。";

        i18n.it.filter_modal_title   = "Configurazione Filtro Narrowband";
        i18n.en.filter_modal_title   = "Narrowband Filter Configuration";
        i18n.es.filter_modal_title   = "Configuración Filtro Narrowband";
        i18n.zh.filter_modal_title   = "窄带滤镜配置";

        i18n.it.filter_modal_context = "Parametri sessione corrente";
        i18n.en.filter_modal_context = "Current session parameters";
        i18n.es.filter_modal_context = "Parámetros de sesión actuales";
        i18n.zh.filter_modal_context = "当前会话参数";

        i18n.it.filter_ctx_bortle    = "Bortle";
        i18n.en.filter_ctx_bortle    = "Bortle";
        i18n.es.filter_ctx_bortle    = "Bortle";
        i18n.zh.filter_ctx_bortle    = "博特尔";

        i18n.it.filter_ctx_sensor    = "Sensore";
        i18n.en.filter_ctx_sensor    = "Sensor";
        i18n.es.filter_ctx_sensor    = "Sensor";
        i18n.zh.filter_ctx_sensor    = "传感器";

        i18n.it.filter_db_label      = "Seleziona filtro dal database";
        i18n.en.filter_db_label      = "Select filter from database";
        i18n.es.filter_db_label      = "Seleccionar filtro de la base de datos";
        i18n.zh.filter_db_label      = "从数据库选择滤镜";

        i18n.it.filter_modal_type    = "Tipo filtro";
        i18n.en.filter_modal_type    = "Filter type";
        i18n.es.filter_modal_type    = "Tipo de filtro";
        i18n.zh.filter_modal_type    = "滤镜类型";

        i18n.it.filter_modal_bw      = "Banda totale (nm)";
        i18n.en.filter_modal_bw      = "Total bandwidth (nm)";
        i18n.es.filter_modal_bw      = "Ancho de banda total (nm)";
        i18n.zh.filter_modal_bw      = "总带宽 (nm)";

        i18n.it.filter_modal_sensor  = "Sensore camera";
        i18n.en.filter_modal_sensor  = "Camera sensor";
        i18n.es.filter_modal_sensor  = "Sensor de la cámara";
        i18n.zh.filter_modal_sensor  = "相机传感器";

        i18n.it.filter_result_label  = "Posa minima consigliata";
        i18n.en.filter_result_label  = "Minimum recommended exposure";
        i18n.es.filter_result_label  = "Exposición mínima recomendada";
        i18n.zh.filter_result_label  = "建议最短曝光时间";

        i18n.it.filter_warn_fratio   = "A f/4 o inferiore con filtri stretti (\u22647nm) la perdita di efficienza per blue-shift può superare il 10%. Considera un filtro con banda più larga.";
        i18n.en.filter_warn_fratio   = "At f/4 or faster with narrow filters (\u22647nm), blue-shift efficiency loss can exceed 10%. Consider a wider bandwidth filter.";
        i18n.es.filter_warn_fratio   = "A f/4 o más rápido con filtros estrechos (\u22647nm), la pérdida por desplazamiento azul puede superar el 10%. Considera un filtro de mayor ancho de banda.";
        i18n.zh.filter_warn_fratio   = "在f/4或更快的光学系统中使用窄带滤镜（\u22647nm），蓝移导致的效率损失可能超过10%。建议使用更宽带宽的滤镜。";

        i18n.it.info_filter_bw       = "La larghezza di banda totale è la somma delle FWHM di tutte le bande del filtro. Es: un dual-band 7+7nm ha banda totale 14nm. Più è stretta, più il fondo cielo viene tagliato ma servono pose più lunghe.";
        i18n.en.info_filter_bw       = "Total bandwidth is the sum of FWHM of all filter bands. E.g. a dual-band 7+7nm has 14nm total. Narrower = more sky cut but longer exposures needed.";
        i18n.es.info_filter_bw       = "El ancho de banda total es la suma de los FWHM de todas las bandas del filtro. Ej: un dual-band 7+7nm tiene 14nm total. Más estrecho = más cielo cortado pero poses más largas.";
        i18n.zh.info_filter_bw       = "总带宽是滤镜所有波段FWHM之和。例如双波段7+7nm总带宽为14nm。越窄=背景抑制越强，但需要更长曝光。";

        i18n.it.info_filter_sensor   = "Seleziona il sensore della tua camera OSC. Vengono caricati automaticamente il read noise e la dimensione del pixel per il calcolo della posa minima. I valori si riferiscono al gain unity tipico.";
        i18n.en.info_filter_sensor   = "Select your OSC camera sensor. Read noise and pixel size are loaded automatically for the minimum exposure calculation. Values refer to typical unity gain.";
        i18n.es.info_filter_sensor   = "Selecciona el sensor de tu cámara OSC. El ruido de lectura y el tamaño de píxel se cargan automáticamente para el cálculo de la exposición mínima.";
        i18n.zh.info_filter_sensor   = "选择您的OSC相机传感器。读出噪声和像素尺寸将自动加载用于计算最短曝光时间。数值基于典型统一增益。";

        i18n.it.btn_cancel           = "Annulla";
        i18n.en.btn_cancel           = "Cancel";
        i18n.es.btn_cancel           = "Cancelar";
        i18n.zh.btn_cancel           = "取消";

        i18n.it.btn_apply            = "Applica";
        i18n.en.btn_apply            = "Apply";
        i18n.es.btn_apply            = "Aplicar";
        i18n.zh.btn_apply            = "应用";

        i18n.it.filter_osc_custom    = "Personalizzato";
        i18n.en.filter_osc_custom    = "Custom";
        i18n.es.filter_osc_custom    = "Personalizado";
        i18n.zh.filter_osc_custom    = "自定义";

        i18n.it.info_filter_modal    = "Seleziona il tuo filtro dal database per compilare automaticamente tipo e larghezza di banda. Se modifichi i nm manualmente il filtro passa automaticamente a Personalizzato e dovrai indicare il tipo (dual o quad). Il sensore camera aggiorna anche il campo pixel nel FOV. La posa minima in fondo al modal si aggiorna in tempo reale e indica il tempo minimo necessario per superare il rumore di lettura del sensore con il filtro e le condizioni selezionate.";
        i18n.en.info_filter_modal    = "Select your filter from the database to automatically fill in the type and bandwidth. If you manually change the nm value, the filter switches to Custom and you will need to specify the type (dual or quad). The camera sensor also updates the pixel field in the FOV section. The minimum exposure at the bottom updates in real time and shows the minimum time needed to overcome the sensor read noise with the selected filter and conditions.";
        i18n.es.info_filter_modal    = "Selecciona tu filtro de la base de datos para rellenar automáticamente el tipo y el ancho de banda. Si modificas los nm manualmente, el filtro pasa a Personalizado y deberás indicar el tipo (dual o quad). El sensor de cámara también actualiza el campo de píxeles en el FOV. La exposición mínima se actualiza en tiempo real.";
        i18n.zh.info_filter_modal    = "从数据库选择滤镜可自动填写类型和带宽。手动修改nm值后，滤镜将切换为自定义，需要指定类型（双波段或四波段）。相机传感器选择同步更新FOV像素字段。底部最短曝光时间实时更新。";

        i18n.it.save_cam_title = "Salva Sensore";
        i18n.en.save_cam_title = "Save Sensor";
        i18n.es.save_cam_title = "Guardar Sensor";
        i18n.zh.save_cam_title = "保存传感器";

        i18n.it.del_cam_title  = "Elimina Sensore Salvato";
        i18n.en.del_cam_title  = "Delete Saved Sensor";
        i18n.es.del_cam_title  = "Eliminar Sensor Guardado";
        i18n.zh.del_cam_title  = "删除已保存传感器";

        // ── Changelog v6.3 ──────────────────────────────────────────
        i18n.it.cl_v63_nb_title     = "Filtri Narrowband OSC — Dual/Quad-Band";
        i18n.en.cl_v63_nb_title     = "OSC Narrowband Filters — Dual/Quad-Band";
        i18n.es.cl_v63_nb_title     = "Filtros Narrowband OSC — Dual/Quad-Band";
        i18n.zh.cl_v63_nb_title     = "OSC窄带滤镜 — 双/四波段";

        i18n.it.cl_v63_nb_desc      = "Nuovo modal configurazione filtri narrowband OSC con database filtri commerciali (Optolong, Antlia, IDAS, Altair…). Calcolo fisico della posa minima basato su formula swamping: flusso Bortle × f-ratio × banda filtro × QE sensore × correzione blue-shift. Analisi strategica aggiornata.";
        i18n.en.cl_v63_nb_desc      = "New OSC narrowband filter configuration modal with commercial filter database (Optolong, Antlia, IDAS, Altair…). Physical minimum exposure calculation based on swamping formula: Bortle flux × f-ratio × filter bandwidth × sensor QE × blue-shift correction. Updated strategic analysis.";
        i18n.es.cl_v63_nb_desc      = "Nuevo modal de configuración de filtros narrowband OSC con base de datos de filtros comerciales (Optolong, Antlia, IDAS, Altair…). Cálculo físico de la exposición mínima basado en la fórmula swamping. Análisis estratégico actualizado.";
        i18n.zh.cl_v63_nb_desc      = "全新OSC窄带滤镜配置弹窗，含商业滤镜数据库（Optolong、Antlia、IDAS、Altair等）。基于swamping物理公式计算最短曝光时间：博特尔通量×焦比×滤镜带宽×传感器QE×蓝移修正。战略分析已更新。";

        i18n.it.cl_v63_sensor_title = "Salvataggio sensore + database corretto";
        i18n.en.cl_v63_sensor_title = "Sensor save + corrected database";
        i18n.es.cl_v63_sensor_title = "Guardar sensor + base de datos corregida";
        i18n.zh.cl_v63_sensor_title = "保存传感器 + 数据库修正";

        i18n.it.cl_v63_sensor_desc  = "Pulsanti Salva/Elimina per sensore camera nel FOV. Database PlayerOne completamente corretto (Saturn→IMX533, Poseidon→IMX571, Artemis-C→IMX294/M→IMX492, Zeus→IMX455). Aggiunta QHY miniCAM8 (IMX585). Sensore sincronizzato con modal filtri.";
        i18n.en.cl_v63_sensor_desc  = "Save/Delete buttons for camera sensor in FOV. PlayerOne database fully corrected (Saturn→IMX533, Poseidon→IMX571, Artemis-C→IMX294/M→IMX492, Zeus→IMX455). Added QHY miniCAM8 (IMX585). Sensor synced with filter modal.";
        i18n.es.cl_v63_sensor_desc  = "Botones Guardar/Eliminar para el sensor de cámara en el FOV. Base de datos PlayerOne completamente corregida. Añadida QHY miniCAM8 (IMX585). Sensor sincronizado con el modal de filtros.";
        i18n.zh.cl_v63_sensor_desc  = "FOV中相机传感器的保存/删除按钮。PlayerOne数据库完全修正（Saturn→IMX533，Poseidon→IMX571，Artemis-C→IMX294/M→IMX492，Zeus→IMX455）。新增QHY miniCAM8（IMX585）。传感器与滤镜弹窗同步。";

        i18n.it.cl_v63_vis_title    = "Warning visibilità target + fix finestra sessione";
        i18n.en.cl_v63_vis_title    = "Target visibility warning + session window fix";
        i18n.es.cl_v63_vis_title    = "Aviso visibilidad objetivo + corrección ventana";
        i18n.zh.cl_v63_vis_title    = "目标可见性警告 + 会话窗口修复";

        i18n.it.cl_v63_vis_desc     = "Quando il target non è visibile (mai sopra 30° o già tramontato), Fine Sessione diventa rosso con avviso. Finestra a zero evita il calcolo errato di 24h. Genera Sequenza Ottimale bloccato con messaggio esplicativo.";
        i18n.en.cl_v63_vis_desc     = "When the target is not visible (never above 30° or already set), End Session turns red with a warning. Zero window prevents the erroneous 24h calculation. Generate Optimal Sequence blocked with explanatory message.";
        i18n.es.cl_v63_vis_desc     = "Cuando el objetivo no es visible, Fin de Sesión se vuelve rojo con aviso. Ventana cero evita el cálculo erróneo de 24h. Generar Secuencia Óptima bloqueado con mensaje explicativo.";
        i18n.zh.cl_v63_vis_desc     = "当目标不可见时，结束时间变红并显示警告。零窗口防止错误的24小时计算。生成最优序列被阻止并显示说明信息。";

        i18n.it.cl_v63_coord_title  = "Correzione coordinate DSO database";
        i18n.en.cl_v63_coord_title  = "DSO database coordinate fix";
        i18n.es.cl_v63_coord_title  = "Corrección de coordenadas base de datos DSO";
        i18n.zh.cl_v63_coord_title  = "DSO数据库坐标修正";

        i18n.it.cl_v63_coord_desc   = "Verifica sistematica di 78 oggetti del database: 5 errori significativi corretti. Sh2-240 (Simeis 147): 31 min RA — il più grave. NGC 3628: 22 min. IC 410 (Girini): 5 min. NGC 2174 (Testa di Scimmia): 4 min. NGC 2359 (Thor's Helmet): 1.7 min. Database sensori PlayerOne verificato da siti ufficiali (Saturn→IMX533, Poseidon→IMX571, ecc.).";
        i18n.en.cl_v63_coord_desc   = "Systematic verification of 78 database objects: 5 significant errors corrected. Sh2-240 (Simeis 147): 31 min RA — most severe. NGC 3628: 22 min. IC 410 (Tadpoles): 5 min. NGC 2174 (Monkey Head): 4 min. NGC 2359 (Thor's Helmet): 1.7 min. PlayerOne sensor database verified from official sites.";
        i18n.es.cl_v63_coord_desc   = "Verificación sistemática de 78 objetos: 5 errores significativos corregidos. Sh2-240 (Simeis 147): 31 min AR — el más grave. NGC 3628: 22 min. IC 410 (Renacuajos): 5 min. NGC 2174 (Cabeza de Mono): 4 min. NGC 2359 (Casco de Thor): 1,7 min. Base de datos de sensores PlayerOne verificada.";
        i18n.zh.cl_v63_coord_desc   = "对数据库78个天体进行系统验证，修正5处重大错误。Sh2-240（面条星云）：赤经误差31分钟——最严重。NGC 3628：22分钟。IC 410（蝌蚪星云）：5分钟。NGC 2174（猴头星云）：4分钟。NGC 2359（雷神头盔）：1.7分钟。PlayerOne传感器数据库已根据官方网站核实。";

        i18n.it.cl_v63_db_title     = "M43 nel database + fix ricerca Messier";
        i18n.en.cl_v63_db_title     = "M43 in database + Messier search fix";
        i18n.es.cl_v63_db_title     = "M43 en la base de datos + fix búsqueda Messier";
        i18n.zh.cl_v63_db_title     = "M43加入数据库 + Messier搜索修复";

        i18n.it.cl_v63_db_desc      = "Aggiunta NGC 1982 (Nebulosa De Mairan / M43). Fix ricerca Messier: query Wikidata usa \"Messier N\" invece di \"MN\" — elimina risultati incongrui come autostrade ungheresi. HDR automatico attivato per M42 (Trapezio, 10s).";
        i18n.en.cl_v63_db_desc      = "Added NGC 1982 (De Mairan's Nebula / M43). Messier search fix: Wikidata query now uses \"Messier N\" instead of \"MN\" — eliminates incongruous results like Hungarian motorways. Automatic HDR activated for M42 (Trapezium, 10s).";
        i18n.es.cl_v63_db_desc      = "Añadida NGC 1982 (Nebulosa De Mairan / M43). Fix búsqueda Messier: la consulta Wikidata ahora usa \"Messier N\" — elimina resultados incongruentes como autopistas húngaras. HDR automático activado para M42 (Trapezoide, 10s).";
        i18n.zh.cl_v63_db_desc      = "新增NGC 1982（德·迈兰星云/M43）。Messier搜索修复：Wikidata查询现使用\"Messier N\"而非\"MN\"——消除如匈牙利高速公路等不相关结果。M42（四边形星团，10秒）自动启用HDR。";

        // ── Changelog v6.4 ──
        i18n.it.cl_v64_accessory_title = "Selettore Accessorio Ottico (Barlow / Riduttore)";
        i18n.en.cl_v64_accessory_title = "Optical Accessory Selector (Barlow / Reducer)";
        i18n.es.cl_v64_accessory_title = "Selector de Accesorio Óptico (Barlow / Reductor)";
        i18n.zh.cl_v64_accessory_title = "光学附件选择器（巴罗镜/减焦镜）";

        i18n.it.cl_v64_accessory_desc = "Nuovo pulsante affianco al titolo del Simulatore FOV: seleziona Barlow (1.5×–5×) o Riduttore (0.63×–0.85×) oppure un valore custom. La focale effettiva viene mostrata nel riquadro Campo Inquadrato e propagata a tutti i calcoli: FOV, campionamento, f/ratio, tempi di posa Smart e formula swamping filtri OSC.";
        i18n.en.cl_v64_accessory_desc = "New button next to the FOV Simulator title: select a Barlow (1.5×–5×) or Reducer (0.63×–0.85×) or a custom value. The effective focal length is displayed in the Field of View box and propagated to all calculations: FOV, sampling, f/ratio, Smart exposure times and OSC filter swamping formula.";
        i18n.es.cl_v64_accessory_desc = "Nuevo botón junto al título del Simulador FOV: selecciona una Barlow (1.5×–5×) o un Reductor (0.63×–0.85×) o un valor personalizado. La focal efectiva se muestra en el recuadro de Campo y se propaga a todos los cálculos: FOV, muestreo, f/ratio, tiempos Smart y fórmula swamping de filtros OSC.";
        i18n.zh.cl_v64_accessory_desc = "在FOV模拟器标题旁新增按钮：可选择巴罗镜（1.5×–5×）、减焦镜（0.63×–0.85×）或自定义倍率。有效焦距显示在视场框中，并传递至所有计算：FOV、采样、f值、Smart曝光时间和OSC滤镜swamping公式。";

        i18n.it.cl_v64_overhead_title = "Overhead tecnico per frame (Light, Dark, Bias)";
        i18n.en.cl_v64_overhead_title = "Per-frame technical overhead (Light, Dark, Bias)";
        i18n.es.cl_v64_overhead_title = "Sobrecarga técnica por fotograma (Light, Dark, Bias)";
        i18n.zh.cl_v64_overhead_title = "每帧技术开销（Light、Dark、Bias）";

        i18n.it.cl_v64_overhead_desc = "Readout sensore, download USB e salvataggio FITS sono ora contabilizzati nel budget di sessione. Formula: ~1.2s + 0.08s/MP per Light e Dark (es. ~3s @ 20MP, ~5s @ 45MP FF); ~0.8s + 0.05s/MP per Bias. L'icona ⚙️ sul totale di ogni riga mostra il dettaglio. Risolve i residui negativi nella sequenza ottimale.";
        i18n.en.cl_v64_overhead_desc = "Sensor readout, USB download and FITS save are now accounted for in the session budget. Formula: ~1.2s + 0.08s/MP for Light and Dark (e.g. ~3s @ 20MP, ~5s @ 45MP FF); ~0.8s + 0.05s/MP for Bias. The ⚙️ icon on each row total shows the detail. Fixes negative residuals in the optimal sequence.";
        i18n.es.cl_v64_overhead_desc = "Lectura del sensor, descarga USB y guardado FITS se contabilizan ahora en el presupuesto de sesión. Fórmula: ~1.2s + 0.08s/MP para Light y Dark (p.ej. ~3s @ 20MP, ~5s @ 45MP FF); ~0.8s + 0.05s/MP para Bias. El icono ⚙️ en cada total de fila muestra el detalle. Corrige residuos negativos en la secuencia óptima.";
        i18n.zh.cl_v64_overhead_desc = "传感器读出、USB传输和FITS保存现已计入会话预算。公式：Light和Dark约为1.2秒+0.08秒/百万像素（如20MP约3秒，全画幅45MP约5秒）；Bias约为0.8秒+0.05秒/百万像素。每行总计的⚙️图标显示详情。修复了最优序列中的负余量问题。";

        i18n.it.cl_v64_protot_title = "Colonna Totale nella griglia PRO";
        i18n.en.cl_v64_protot_title = "Total column in the PRO grid";
        i18n.es.cl_v64_protot_title = "Columna Total en la cuadrícula PRO";
        i18n.zh.cl_v64_protot_title = "PRO表格新增总计列";

        i18n.it.cl_v64_protot_desc = "La modalità PRO mostra ora il tempo totale per ogni riga (Light, HDR, Dark, Bias) con overhead incluso — identico alla visualizzazione Smart. Icona ⚙️ con tooltip sul contributo dell'overhead tecnico.";
        i18n.en.cl_v64_protot_desc = "PRO mode now shows the total time for each row (Light, HDR, Dark, Bias) with overhead included — identical to the Smart display. ⚙️ icon with tooltip on the technical overhead contribution.";
        i18n.es.cl_v64_protot_desc = "El modo PRO muestra ahora el tiempo total por fila (Light, HDR, Dark, Bias) con overhead incluido — idéntico a la vista Smart. Icono ⚙️ con tooltip sobre el overhead técnico.";
        i18n.zh.cl_v64_protot_desc = "PRO模式现在显示每行（Light、HDR、Dark、Bias）的总时间（含开销）——与Smart显示相同。⚙️图标带有技术开销的工具提示。";

        i18n.it.cl_v64_fixes_title = "Fix ripristino preset + database filtri Askar";
        i18n.en.cl_v64_fixes_title = "Preset restore fix + Askar filter database";
        i18n.es.cl_v64_fixes_title = "Fix restauración preset + base de datos filtros Askar";
        i18n.zh.cl_v64_fixes_title = "预设恢复修复 + Askar滤镜数据库";

        i18n.it.cl_v64_fixes_desc = "Fix: i select Telescopio e Sensore ora si ripristinano correttamente al ricaricamento. Aggiunti filtri Askar C1/C2 (50nm), D1/D2 (15nm), E1/E2 (8nm dual-band). Corretti Optolong L-eNhance (da 14nm a 34nm) e Svbony SV220 (da 10nm a 14nm).";
        i18n.en.cl_v64_fixes_desc = "Fix: Telescope and Sensor selects now restore correctly on reload. Added Askar filters C1/C2 (50nm), D1/D2 (15nm), E1/E2 (8nm dual-band). Corrected Optolong L-eNhance (from 14nm to 34nm) and Svbony SV220 (from 10nm to 14nm).";
        i18n.es.cl_v64_fixes_desc = "Fix: los selectores Telescopio y Sensor ahora se restauran correctamente al recargar. Añadidos filtros Askar C1/C2 (50nm), D1/D2 (15nm), E1/E2 (8nm dual-band). Corregidos Optolong L-eNhance (de 14nm a 34nm) y Svbony SV220 (de 10nm a 14nm).";
        i18n.zh.cl_v64_fixes_desc = "修复：望远镜和传感器选择框现在在重新加载时能正确恢复。新增Askar滤镜C1/C2（50nm）、D1/D2（15nm）、E1/E2（8nm双波段）。修正Optolong L-eNhance（从14nm改为34nm）和Svbony SV220（从10nm改为14nm）。";

        // ── Changelog v6.4 — sessione 2 ──────────────────────────────────────
        i18n.it.cl_v64_lp_legend_title = "Legenda LP Lorenz 2024 — 9 livelli Bortle";
        i18n.en.cl_v64_lp_legend_title = "LP Lorenz 2024 legend — 9 Bortle levels";
        i18n.es.cl_v64_lp_legend_title = "Leyenda LP Lorenz 2024 — 9 niveles Bortle";
        i18n.zh.cl_v64_lp_legend_title = "LP Lorenz 2024图例 — 9级博特尔";

        i18n.it.cl_v64_lp_legend_desc = "Nuova legenda compatta con 9 chip colorati (Bortle 1–9) campionati dalla colorbar ufficiale Lorenz 2024. I chip B3 e B4 sono bicolori per distinguere le due sotto-zone. Hover/tap mostra tooltip con zona Lorenz, range SQM, Bortle approssimativo e consiglio filtri. Disponibile in 4 lingue.";
        i18n.en.cl_v64_lp_legend_desc = "New compact legend with 9 colour-coded chips (Bortle 1–9) sampled from the official Lorenz 2024 colorbar. B3 and B4 chips are split-colour to distinguish sub-zones. Hover/tap shows a tooltip with Lorenz zone, SQM range, approximate Bortle and filter advice. Available in 4 languages.";
        i18n.es.cl_v64_lp_legend_desc = "Nueva leyenda compacta con 9 chips de colores (Bortle 1–9) muestreados de la colorbar oficial Lorenz 2024. Los chips B3 y B4 son bicolores para distinguir las subzonas. Hover/tap muestra tooltip con zona Lorenz, rango SQM, Bortle aproximado y consejo de filtros. Disponible en 4 idiomas.";
        i18n.zh.cl_v64_lp_legend_desc = "新增紧凑型图例，包含9个色块（博特尔1–9级），颜色来自Lorenz 2024官方色标。B3和B4色块采用双色设计以区分子区域。悬停/点击显示工具提示，含Lorenz区域、SQM范围、近似博特尔值和滤镜建议。支持4种语言。";

        i18n.it.cl_v64_bortle_auto_title = "Autorilevamento Bortle da mappa LP";
        i18n.en.cl_v64_bortle_auto_title = "Automatic Bortle detection from LP map";
        i18n.es.cl_v64_bortle_auto_title = "Detección automática de Bortle desde mapa LP";
        i18n.zh.cl_v64_bortle_auto_title = "从LP地图自动检测博特尔指数";

        i18n.it.cl_v64_bortle_auto_desc = "Il Bortle viene rilevato automaticamente ad ogni selezione della posizione (GPS o ricerca). Il sistema campiona il colore del tile Lorenz 2024 alle coordinate esatte e lo mappa al valore Bortle. Il dropdown si aggiorna con bordo arancione finché non si clicca Conferma — che diventa verde. Se non confermato, un banner avvisa nelle sezioni Smart/PRO.";
        i18n.en.cl_v64_bortle_auto_desc = "Bortle is detected automatically on every location selection (GPS or search). The system samples the Lorenz 2024 tile colour at the exact coordinates and maps it to the Bortle value. The dropdown updates with an orange border until Confirm is clicked — which turns green. If unconfirmed, a banner warns in the Smart/PRO sections.";
        i18n.es.cl_v64_bortle_auto_desc = "El Bortle se detecta automáticamente en cada selección de ubicación (GPS o búsqueda). El sistema muestrea el color del tile Lorenz 2024 en las coordenadas exactas y lo mapea al valor Bortle. El desplegable se actualiza con borde naranja hasta que se pulsa Confirmar — que se vuelve verde. Si no se confirma, un banner avisa en las secciones Smart/PRO.";
        i18n.zh.cl_v64_bortle_auto_desc = "每次选择位置（GPS或搜索）时自动检测博特尔值。系统采样精确坐标处的Lorenz 2024瓦片颜色并映射到博特尔值。下拉框更新并显示橙色边框，直到点击确认按钮后变为绿色。如未确认，Smart/PRO分析页面会显示警告横幅。";

        i18n.it.cl_v64_gps_title = "Geolocalizzazione GPS";
        i18n.en.cl_v64_gps_title = "GPS geolocation";
        i18n.es.cl_v64_gps_title = "Geolocalización GPS";
        i18n.zh.cl_v64_gps_title = "GPS定位";

        i18n.it.cl_v64_gps_desc = "Pulsante «Posizione attuale» affianco alla barra di ricerca per localizzarsi via GPS con reverse geocoding Nominatim. Il pulsante «Comincia» nella landing rileva automaticamente la posizione GPS al primo utilizzo. Se il luogo è già salvato, va direttamente al meteo.";
        i18n.en.cl_v64_gps_desc = "«Current location» button next to the search bar to locate via GPS with Nominatim reverse geocoding. The «Start» button on the landing page automatically detects GPS position on first use. If a location is already saved, it goes directly to the weather.";
        i18n.es.cl_v64_gps_desc = "Botón «Posición actual» junto a la barra de búsqueda para localizarse por GPS con geocodificación inversa de Nominatim. El botón «Comenzar» en la landing detecta automáticamente la posición GPS en el primer uso. Si ya hay una ubicación guardada, va directamente al tiempo.";
        i18n.zh.cl_v64_gps_desc = "搜索栏旁新增『当前位置』按钮，通过GPS和Nominatim逆向地理编码定位。首次使用时，着陆页的『开始』按钮自动检测GPS位置。如果已有保存的位置，则直接进入天气页面。";

        i18n.it.cl_v64_hdr_db_title = "HDR automatico per 15 oggetti DSO";
        i18n.en.cl_v64_hdr_db_title = "Automatic HDR for 15 DSO objects";
        i18n.es.cl_v64_hdr_db_title = "HDR automático para 15 objetos DSO";
        i18n.zh.cl_v64_hdr_db_title = "15个深空天体自动HDR";

        i18n.it.cl_v64_hdr_db_desc = "Campo hdr aggiunto nel database per M8, M13, M15, M20, M27, M31, M42, M45, M57, M81, M104, IC 434, NGC 3372, NGC 5139, NGC 6543. Il valore specifico per oggetto sovrascrive il generico di categoria. Tempi da 3s (NGC 6543) a 30s (M31).";
        i18n.en.cl_v64_hdr_db_desc = "hdr field added to the database for M8, M13, M15, M20, M27, M31, M42, M45, M57, M81, M104, IC 434, NGC 3372, NGC 5139, NGC 6543. The object-specific value overrides the generic category value. Times from 3s (NGC 6543) to 30s (M31).";
        i18n.es.cl_v64_hdr_db_desc = "Campo hdr añadido en la base de datos para M8, M13, M15, M20, M27, M31, M42, M45, M57, M81, M104, IC 434, NGC 3372, NGC 5139, NGC 6543. El valor específico por objeto sobreescribe el genérico de categoría. Tiempos de 3s (NGC 6543) a 30s (M31).";
        i18n.zh.cl_v64_hdr_db_desc = "为M8、M13、M15、M20、M27、M31、M42、M45、M57、M81、M104、IC 434、NGC 3372、NGC 5139、NGC 6543添加了hdr字段。对象专属值覆盖类别通用值。时间从3秒（NGC 6543）到30秒（M31）。";

        // ⚠️ AGGIORNARE VERSIONE QUI quando si rilascia una nuova versione:
        // cl_close_btn = testo del pulsante nel modal changelog (NON è hardcoded in index.html)
        // Aggiornare anche: title tag, badge navbar (>vX.X</button>), landing (>vX.X</span>), modal badge, pulsante "Inizia a usare" in index.html
        // ── Changelog v9.0 (03/11/2026) ─────────────────
        i18n.it.cl_v90_meteo_title = "Meteo più chiaro";
        i18n.it.cl_v90_meteo_desc = "Livelli dentro la mappa in un pannello a scomparsa, Seeing sempre in vista in basso al centro, inquinamento luminoso sotto il Bortle e le prossime 3 notti a colpo d'occhio. Con una data futura la mappa mostra l'avviso \"Previsione futura\".";
        i18n.en.cl_v90_meteo_title = "Clearer weather";
        i18n.en.cl_v90_meteo_desc = "Layers inside the map in a collapsible panel, Seeing always in view at the bottom centre, light pollution below the Bortle and the next 3 nights at a glance. With a future date the map shows a \"Future forecast\" warning.";
        i18n.es.cl_v90_meteo_title = "Tiempo más claro";
        i18n.es.cl_v90_meteo_desc = "Capas dentro del mapa en un panel desplegable, Seeing siempre a la vista abajo en el centro, contaminación lumínica bajo el Bortle y las próximas 3 noches de un vistazo. Con una fecha futura el mapa muestra el aviso \"Previsión futura\".";
        i18n.zh.cl_v90_meteo_title = "更清晰的天气";
        i18n.zh.cl_v90_meteo_desc = "图层收纳在地图内的可折叠面板中，视宁度始终显示在地图底部中央，光污染位于博特尔下方，未来 3 晚一目了然。选择未来日期时，地图会显示“未来预报”提示。";
        i18n.it.cl_v90_nubi_title = "Nubi reali sul territorio";
        i18n.it.cl_v90_nubi_desc = "Niente più cerchi simbolici: la mappa mostra la copertura nuvolosa prevista su 25 km intorno a te. Premi ▶ per vedere la notte scorrere.";
        i18n.en.cl_v90_nubi_title = "Real clouds over your area";
        i18n.en.cl_v90_nubi_desc = "No more symbolic circles: the map shows the forecast cloud cover over 25 km around you. Press ▶ to watch the night play.";
        i18n.es.cl_v90_nubi_title = "Nubes reales sobre el terreno";
        i18n.es.cl_v90_nubi_desc = "Se acabaron los círculos simbólicos: el mapa muestra la nubosidad prevista en 25 km a tu alrededor. Pulsa ▶ para ver avanzar la noche.";
        i18n.zh.cl_v90_nubi_title = "真实的本地云层";
        i18n.zh.cl_v90_nubi_desc = "不再是象征性的圆圈：地图显示您周围 25 公里内的云量预报。按 ▶ 观看夜晚播放。";
        i18n.it.cl_v90_sezioni_title = "Un passo alla volta";
        i18n.it.cl_v90_sezioni_desc = "L'app segue il percorso di una sessione in 5 sezioni (Meteo, DSO, Setup, Sequenza, Download), con la barra in alto e i pulsanti Avanti/Indietro. Il nome dell'oggetto scelto resta sempre visibile.";
        i18n.en.cl_v90_sezioni_title = "One step at a time";
        i18n.en.cl_v90_sezioni_desc = "The app follows the path of a session in 5 sections (Weather, DSO, Setup, Sequence, Download), with the bar at the top and Back/Next buttons. The chosen object's name always stays visible.";
        i18n.es.cl_v90_sezioni_title = "Paso a paso";
        i18n.es.cl_v90_sezioni_desc = "La app sigue el recorrido de una sesión en 5 secciones (Tiempo, DSO, Setup, Secuencia, Descarga), con la barra superior y los botones Atrás/Siguiente. El nombre del objeto elegido siempre queda visible.";
        i18n.zh.cl_v90_sezioni_title = "一步一步来";
        i18n.zh.cl_v90_sezioni_desc = "应用按拍摄流程分为 5 个部分（天气、深空、设置、序列、下载），配有顶部栏和返回/下一步按钮。所选天体的名称始终可见。";
        i18n.it.cl_v90_planetario_title = "Planetario notturno";
        i18n.it.cl_v90_planetario_desc = "Lo slider DSO copre solo le ore in cui gli oggetti sono visibili, con il cielo che si scurisce e le tacche della notte astronomica. Premi ▶ per farlo scorrere: le card cambiano con una dissolvenza.";
        i18n.en.cl_v90_planetario_title = "Night planetarium";
        i18n.en.cl_v90_planetario_desc = "The DSO slider covers only the hours when objects are visible, with the sky getting darker and ticks for astronomical night. Press ▶ to play it: the cards change with a cross-fade.";
        i18n.es.cl_v90_planetario_title = "Planetario nocturno";
        i18n.es.cl_v90_planetario_desc = "La barra DSO cubre solo las horas en que los objetos son visibles, con el cielo oscureciéndose y las marcas de la noche astronómica. Pulsa ▶ para reproducirla: las tarjetas cambian con un fundido.";
        i18n.zh.cl_v90_planetario_title = "夜间星图";
        i18n.zh.cl_v90_planetario_desc = "深空滑块只覆盖天体可见的时段，天空颜色逐渐变暗并标出天文夜。按 ▶ 播放：卡片以淡入淡出方式切换。";
        i18n.it.cl_v90_dossier_title = "Dossier accanto al FOV";
        i18n.it.cl_v90_dossier_desc = "La scheda dell'oggetto, con foto, dati, descrizione e consiglio tattico, ora sta sopra il simulatore FOV.";
        i18n.en.cl_v90_dossier_title = "Dossier next to the FOV";
        i18n.en.cl_v90_dossier_desc = "The object card, with photo, data, description and tactical tip, now sits above the FOV simulator.";
        i18n.es.cl_v90_dossier_title = "Dossier junto al FOV";
        i18n.es.cl_v90_dossier_desc = "La ficha del objeto, con foto, datos, descripción y consejo táctico, ahora está sobre el simulador FOV.";
        i18n.zh.cl_v90_dossier_title = "档案紧邻视场";
        i18n.zh.cl_v90_dossier_desc = "天体卡片（照片、数据、描述和战术建议）现在位于视场模拟器上方。";
        i18n.it.cl_v90_data_title = "Data sempre in vista";
        i18n.it.cl_v90_data_desc = "In Sequenza la data della sessione è in cima e la striscia dell'oggetto dice \"Stanotte\" o \"tra N giorni\", in ambra se la notte è futura. Il grafico dell'altezza è più grande, con le fasce del crepuscolo e della notte astronomica e la linea dell'ora attuale.";
        i18n.en.cl_v90_data_title = "Date always in view";
        i18n.en.cl_v90_data_desc = "In Sequence the session date is at the top and the object strip says \"Tonight\" or \"in N days\", in amber when the night is in the future. The altitude chart is bigger, with twilight and astronomical-night bands and a line for the current time.";
        i18n.es.cl_v90_data_title = "Fecha siempre a la vista";
        i18n.es.cl_v90_data_desc = "En Secuencia la fecha de la sesión está arriba y la franja del objeto indica \"Esta noche\" o \"en N días\", en ámbar si la noche es futura. El gráfico de altura es más grande, con franjas del crepúsculo y de la noche astronómica y una línea con la hora actual.";
        i18n.zh.cl_v90_data_title = "日期始终可见";
        i18n.zh.cl_v90_data_desc = "在序列中，拍摄日期位于顶部，天体条显示“今晚”或“N天后”，未来夜晚以琥珀色显示。高度图更大，带有晨昏蒙影和天文夜色带以及当前时间线。";

        i18n.it.cl_v90_analisi_title = "Analisi notte a colpo d'occhio";
        i18n.it.cl_v90_analisi_desc = "Il pulsante tra Luna e Meteo prende il colore del giudizio della notte (verde, oro, arancio, rosso): un tocco e hai consigli e target migliori.";
        i18n.en.cl_v90_analisi_title = "Night analysis at a glance";
        i18n.en.cl_v90_analisi_desc = "The button between Moon and Weather takes the colour of the night's verdict (green, gold, orange, red): one tap gives you advice and the best targets.";
        i18n.es.cl_v90_analisi_title = "Análisis nocturno de un vistazo";
        i18n.es.cl_v90_analisi_desc = "El botón entre Luna y Tiempo toma el color del veredicto de la noche (verde, oro, naranja, rojo): un toque y tienes consejos y los mejores objetivos.";
        i18n.zh.cl_v90_analisi_title = "夜间分析一目了然";
        i18n.zh.cl_v90_analisi_desc = "月亮与天气之间的按钮会随夜晚评估改变颜色（绿、金、橙、红）：轻点即可查看建议和最佳目标。";
        i18n.it.cl_v90_sensore_title = "Il sensore decide la sequenza";
        i18n.it.cl_v90_sensore_desc = "Scegli una camera a colori o mono e la Sequenza si imposta da sola; le camere disponibili in entrambe le versioni ora sono separate. Il Setup ottico si può impostare anche prima di scegliere un oggetto.";
        i18n.en.cl_v90_sensore_title = "The sensor sets the sequence";
        i18n.en.cl_v90_sensore_desc = "Pick a colour or mono camera and the Sequence sets itself; cameras available in both versions are now listed separately. The optical setup can be configured even before choosing an object.";
        i18n.es.cl_v90_sensore_title = "El sensor decide la secuencia";
        i18n.es.cl_v90_sensore_desc = "Elige una cámara a color o mono y la Secuencia se ajusta sola; las cámaras disponibles en ambas versiones ahora están separadas. El Setup óptico se puede configurar incluso antes de elegir un objeto.";
        i18n.zh.cl_v90_sensore_title = "传感器决定序列";
        i18n.zh.cl_v90_sensore_desc = "选择彩色或黑白相机，序列会自动设置；两种版本的相机现已分开列出。即使尚未选择天体，也可以先设置光学设备。";
        i18n.it.cl_v90_mobile_title = "Smartphone su misura";
        i18n.it.cl_v90_mobile_desc = "Menu a tendina con la grafica dell'app, ricerca e caratteri grandi; menu ☰ per modalità, lingua e manuale; schermate più compatte e grafico che si adatta quando ruoti il telefono.";
        i18n.en.cl_v90_mobile_title = "Made for smartphones";
        i18n.en.cl_v90_mobile_desc = "Drop-down menus in the app's style with search and large text; a ☰ menu for mode, language and manual; more compact screens and a chart that adapts when you rotate the phone.";
        i18n.es.cl_v90_mobile_title = "Hecho para el smartphone";
        i18n.es.cl_v90_mobile_desc = "Menús desplegables con el estilo de la app, búsqueda y letra grande; menú ☰ para modo, idioma y manual; pantallas más compactas y un gráfico que se adapta al girar el teléfono.";
        i18n.zh.cl_v90_mobile_title = "专为手机优化";
        i18n.zh.cl_v90_mobile_desc = "下拉菜单采用应用风格，支持搜索和大字体；☰ 菜单包含模式、语言和手册；界面更紧凑，旋转手机时图表自动适应。";

        // ── Changelog v9.4 (12/12/2026) ─────────────────
        i18n.it.cl_v94_jet_title = "Jet stream che scorre";
        i18n.it.cl_v94_jet_desc = "Il vento a 250 hPa scorre sulla mappa come particelle nella direzione del vento: più è forte, più la vista è coperta. I colori seguono le fasce di disturbo in quota.";
        i18n.en.cl_v94_jet_title = "Flowing jet stream";
        i18n.en.cl_v94_jet_desc = "The wind at 250 hPa flows across the map as particles in the direction of the wind: the stronger it is, the more the view is covered. Colors follow the bands of high-altitude disturbance.";
        i18n.es.cl_v94_jet_title = "Jet stream en movimiento";
        i18n.es.cl_v94_jet_desc = "El viento a 250 hPa fluye por el mapa como partículas en la dirección del viento: cuanto más fuerte, más tapa la vista. Los colores siguen las franjas de perturbación en altura.";
        i18n.zh.cl_v94_jet_title = "流动的急流";
        i18n.zh.cl_v94_jet_desc = "250 hPa 的风以粒子形式沿风向在地图上流动：风越强，视野被遮挡得越多。颜色对应高空扰动的等级。";
        i18n.it.cl_v94_stella_title = "Stella simulata";
        i18n.it.cl_v94_stella_desc = "Sotto la mappa vedi come apparirà una stella con il tuo setup all'ora scelta: istante e posa lunga, a pixel o sfumata, con FWHM e campionamento.";
        i18n.en.cl_v94_stella_title = "Simulated star";
        i18n.en.cl_v94_stella_desc = "Below the map you can see how a star will look with your setup at the chosen hour: instant and long exposure, in pixels or smooth, with FWHM and sampling.";
        i18n.es.cl_v94_stella_title = "Estrella simulada";
        i18n.es.cl_v94_stella_desc = "Bajo el mapa ves cómo se verá una estrella con tu equipo a la hora elegida: instante y exposición larga, en píxeles o suavizada, con FWHM y muestreo.";
        i18n.zh.cl_v94_stella_title = "模拟星点";
        i18n.zh.cl_v94_stella_desc = "地图下方显示在所选时间、以你的设备拍摄时星点的样子：瞬时与长曝光，像素或平滑视图，并给出 FWHM 和采样。";
        i18n.it.cl_v94_previsione_title = "Previsione della notte più precisa";
        i18n.it.cl_v94_previsione_desc = "Il giudizio tiene conto di umidità e nubi sparse, e il seeing pesa secondo il tuo campionamento: niente più \"promettente\" con mezzo cielo coperto.";
        i18n.en.cl_v94_previsione_title = "More accurate night forecast";
        i18n.en.cl_v94_previsione_desc = "The verdict now accounts for humidity and scattered clouds, and seeing weighs according to your image scale: no more \"promising\" with half the sky covered.";
        i18n.es.cl_v94_previsione_title = "Previsión de la noche más precisa";
        i18n.es.cl_v94_previsione_desc = "El veredicto tiene en cuenta la humedad y las nubes dispersas, y el seeing pesa según tu muestreo: se acabó el «prometedora» con medio cielo cubierto.";
        i18n.zh.cl_v94_previsione_title = "更准确的夜间预报";
        i18n.zh.cl_v94_previsione_desc = "评估现在会考虑湿度和零散云，视宁度的权重取决于你的采样：半边天被云遮住时不会再显示“夜况不错”。";
        i18n.it.cl_v94_consigli_title = "Consigli per la notte";
        i18n.it.cl_v94_consigli_desc = "Fino a tre consigli sotto il giudizio: ore migliori, condensa, seeing, tipo di nubi. Si adattano anche agli smart telescope.";
        i18n.en.cl_v94_consigli_title = "Tips for the night";
        i18n.en.cl_v94_consigli_desc = "Up to three tips below the verdict: best hours, dew, seeing, type of clouds. They also adapt to smart telescopes.";
        i18n.es.cl_v94_consigli_title = "Consejos para la noche";
        i18n.es.cl_v94_consigli_desc = "Hasta tres consejos bajo el veredicto: mejores horas, condensación, seeing, tipo de nubes. También se adaptan a los telescopios inteligentes.";
        i18n.zh.cl_v94_consigli_title = "当晚建议";
        i18n.zh.cl_v94_consigli_desc = "评估下方最多三条建议：最佳时段、结露、视宁度、云的类型。也会针对智能望远镜调整。";
        i18n.it.cl_v94_meteo_title = "Si parte dal Meteo";
        i18n.it.cl_v94_meteo_desc = "Dopo il primo accesso l'app si apre direttamente sul Meteo. La pagina iniziale resta a un clic, sul logo.";
        i18n.en.cl_v94_meteo_title = "Start from the Weather";
        i18n.en.cl_v94_meteo_desc = "After the first visit the app opens straight on the Weather section. The home page is one click away, on the logo.";
        i18n.es.cl_v94_meteo_title = "Se empieza por el Tiempo";
        i18n.es.cl_v94_meteo_desc = "Tras el primer acceso, la app se abre directamente en el Tiempo. La página de inicio sigue a un clic, en el logo.";
        i18n.zh.cl_v94_meteo_title = "直接从天气开始";
        i18n.zh.cl_v94_meteo_desc = "首次使用后，应用会直接打开天气页面。点击标志即可返回首页。";

        // ── Changelog v9.3 (02/12/2026) ─────────────────
        i18n.it.cl_v93_ordine_title = "Ordine di acquisizione dei filtri";
        i18n.it.cl_v93_ordine_desc = "Con una camera mono puoi scegliere l’ordine dei filtri trascinando le righe dalla maniglia ⠿, per esempio iniziare dallo zolfo. L’ordine vale per Smart, PRO e multinotte, per gli export N.I.N.A. e ASIAIR e per il report. Il pulsante ↺ ripristina l’ordine predefinito.";
        i18n.en.cl_v93_ordine_title = "Filter acquisition order";
        i18n.en.cl_v93_ordine_desc = "With a mono camera you can choose the filter order by dragging the rows by their ⠿ handle, for example starting with sulfur. The order applies to Smart, PRO and multi-night, to the N.I.N.A. and ASIAIR exports and to the report. The ↺ button restores the default order.";
        i18n.es.cl_v93_ordine_title = "Orden de adquisición de los filtros";
        i18n.es.cl_v93_ordine_desc = "Con una cámara mono puedes elegir el orden de los filtros arrastrando las filas por el asa ⠿, por ejemplo empezar por el azufre. El orden vale para Smart, PRO y multinoche, para las exportaciones N.I.N.A. y ASIAIR y para el informe. El botón ↺ restablece el orden predeterminado.";
        i18n.zh.cl_v93_ordine_title = "滤镜拍摄顺序";
        i18n.zh.cl_v93_ordine_desc = "使用黑白相机时，可拖动行左侧的 ⠿ 手柄来选择滤镜顺序，例如先拍硫（SII）。该顺序适用于 Smart、PRO 和多夜计划、N.I.N.A. 与 ASIAIR 导出以及报告。↺ 按钮可恢复默认顺序。";
        i18n.it.cl_v93_nomifile_title = "Nomi dei file più chiari";
        i18n.it.cl_v93_nomifile_desc = "I file esportati riportano oggetto, data della sessione, sensore con i filtri usati e modalità, per esempio ADP_M42_2026-12-05_MONO-LRGB_Smart.json. Vale per gli export N.I.N.A. e per i report.";
        i18n.en.cl_v93_nomifile_title = "Clearer file names";
        i18n.en.cl_v93_nomifile_desc = "Exported files now show the object, session date, sensor with the filters used and mode, for example ADP_M42_2026-12-05_MONO-LRGB_Smart.json. This applies to the N.I.N.A. exports and to the reports.";
        i18n.es.cl_v93_nomifile_title = "Nombres de archivo más claros";
        i18n.es.cl_v93_nomifile_desc = "Los archivos exportados indican objeto, fecha de la sesión, sensor con los filtros usados y modo, por ejemplo ADP_M42_2026-12-05_MONO-LRGB_Smart.json. Vale para las exportaciones N.I.N.A. y para los informes.";
        i18n.zh.cl_v93_nomifile_title = "更清晰的文件名";
        i18n.zh.cl_v93_nomifile_desc = "导出的文件名包含目标、拍摄日期、相机类型与所用滤镜以及模式，例如 ADP_M42_2026-12-05_MONO-LRGB_Smart.json。适用于 N.I.N.A. 导出和报告。";
        i18n.it.cl_v93_fix_title = "Correzioni";
        i18n.it.cl_v93_fix_desc = "Il gain impostato dalla camera resta valido quando selezioni un DSO. Nel riepilogo ASIAIR compaiono i nomi dei filtri. Cambiando profilo non si ripetono più la scelta della lingua e della modalità: la lingua resta quella scelta, la modalità (Base o Avanzato) segue il profilo, e i telescopi e le camere personalizzati non spariscono.";
        i18n.en.cl_v93_fix_title = "Fixes";
        i18n.en.cl_v93_fix_desc = "The gain set from the camera is kept when you select a DSO. The ASIAIR summary now shows the filter names. Switching profile no longer asks again for language and mode: the language stays as chosen, Base or Advanced mode follows the profile, and custom telescopes and cameras are no longer lost.";
        i18n.es.cl_v93_fix_title = "Correcciones";
        i18n.es.cl_v93_fix_desc = "La ganancia fijada por la cámara se mantiene al seleccionar un DSO. El resumen ASIAIR muestra los nombres de los filtros. Al cambiar de perfil ya no se vuelve a pedir el idioma ni el modo: el idioma se mantiene, el modo (Base o Avanzado) sigue al perfil, y los telescopios y cámaras personalizados ya no desaparecen.";
        i18n.zh.cl_v93_fix_title = "问题修复";
        i18n.zh.cl_v93_fix_desc = "选择深空天体后，根据相机设置的增益会保持不变。ASIAIR 摘要现在显示滤镜名称。切换配置文件时不再重新询问语言和模式：语言保持不变，基础或高级模式跟随配置文件，自定义望远镜和相机也不会再丢失。";

        i18n.it.cl_v93_carddso_title = "Card DSO più utili";
        i18n.it.cl_v93_carddso_desc = "Ogni card ha una barra della notte, dal tramonto all'alba, con le ore utili per la tua località e il tuo orizzonte. Il punto cardinale diventa verde, arancio o rosso se in quel momento l'oggetto è libero, al limite o nascosto dal tuo orizzonte personalizzato. Con il profilo d'orizzonte le card sono ordinate per ore utili.";
        i18n.en.cl_v93_carddso_title = "More useful DSO cards";
        i18n.en.cl_v93_carddso_desc = "Each card has a night bar, from sunset to sunrise, with the usable hours for your location and horizon. The compass point turns green, orange or red if at that moment the object is clear, borderline or hidden by your custom horizon. With a horizon profile the cards are sorted by usable hours.";
        i18n.es.cl_v93_carddso_title = "Tarjetas DSO más útiles";
        i18n.es.cl_v93_carddso_desc = "Cada tarjeta tiene una franja de visibilidad, del atardecer al amanecer, con las horas útiles para tu ubicación y tu horizonte. El punto cardinal se vuelve verde, naranja o rojo si en ese momento el objeto está libre, al límite u oculto por tu horizonte personalizado. Con el perfil de horizonte las tarjetas se ordenan por horas útiles.";
        i18n.zh.cl_v93_carddso_title = "更实用的深空天体卡片";
        i18n.zh.cl_v93_carddso_desc = "每张卡片都有一条从日落到日出的夜间条形图，显示在你的地点和地平线条件下的可用时长。方位标签会变为绿色、橙色或红色，表示此刻天体无遮挡、接近边缘或被自定义地平线遮挡。有地平线轮廓时，卡片按可用时长排序。";

        // ── Legenda delle card DSO (planetarium.js, _aggiornaLegendaDso) ─
        i18n.it.dso_leg_dir     = "Punto cardinale:";
        i18n.it.dso_leg_ok      = "libero (oltre 3° sopra l'orizzonte)";
        i18n.it.dso_leg_edge    = "entro 3° dall'orizzonte";
        i18n.it.dso_leg_hid     = "nascosto";
        i18n.it.dso_leg_none    = "nessun profilo d'orizzonte";
        i18n.it.dso_leg_bar     = "Barra (tramonto → alba):";
        i18n.it.dso_leg_bar_ok  = "utile (sopra 30° e sopra l'orizzonte)";
        i18n.it.dso_leg_bar_low = "sotto 30°";
        i18n.it.dso_leg_bar_hid = "non visibile";
        i18n.it.dso_leg_bar_dim = "parte attenuata: crepuscolo, non conteggiato";
        i18n.en.dso_leg_dir     = "Compass point:";
        i18n.en.dso_leg_ok      = "clear (more than 3° above the horizon)";
        i18n.en.dso_leg_edge    = "within 3° of the horizon";
        i18n.en.dso_leg_hid     = "hidden";
        i18n.en.dso_leg_none    = "no horizon profile";
        i18n.en.dso_leg_bar     = "Bar (sunset → sunrise):";
        i18n.en.dso_leg_bar_ok  = "usable (above 30° and above the horizon)";
        i18n.en.dso_leg_bar_low = "below 30°";
        i18n.en.dso_leg_bar_hid = "not visible";
        i18n.en.dso_leg_bar_dim = "dimmed part: twilight, not counted";
        i18n.es.dso_leg_dir     = "Punto cardinal:";
        i18n.es.dso_leg_ok      = "libre (más de 3° sobre el horizonte)";
        i18n.es.dso_leg_edge    = "a menos de 3° del horizonte";
        i18n.es.dso_leg_hid     = "oculto";
        i18n.es.dso_leg_none    = "sin perfil de horizonte";
        i18n.es.dso_leg_bar     = "Franja (atardecer → amanecer):";
        i18n.es.dso_leg_bar_ok  = "útil (por encima de 30° y del horizonte)";
        i18n.es.dso_leg_bar_low = "por debajo de 30°";
        i18n.es.dso_leg_bar_hid = "no visible";
        i18n.es.dso_leg_bar_dim = "parte atenuada: crepúsculo, no contado";
        i18n.zh.dso_leg_dir     = "方位标签：";
        i18n.zh.dso_leg_ok      = "无遮挡（高于地平线3°以上）";
        i18n.zh.dso_leg_edge    = "距地平线3°以内";
        i18n.zh.dso_leg_hid     = "被遮挡";
        i18n.zh.dso_leg_none    = "无地平线轮廓";
        i18n.zh.dso_leg_bar     = "条形图（日落 → 日出）：";
        i18n.zh.dso_leg_bar_ok  = "可用（高于30°且高于地平线）";
        i18n.zh.dso_leg_bar_low = "低于30°";
        i18n.zh.dso_leg_bar_hid = "不可见";
        i18n.zh.dso_leg_bar_dim = "变暗部分：晨昏蒙影，不计入";

        // ── Changelog v9.2 (30/11/2026) ─────────────────
        i18n.it.cl_v92_smarttel_title = "Smart telescope";
        i18n.it.cl_v92_smarttel_desc = "Nel Setup trovi un nuovo gruppo con 17 smart telescope (ZWO Seestar, DWARFLAB, Vaonis, Unistellar, Celestron Origin). Scegliendone uno, l’app imposta il sensore integrato e blocca i valori, così FOV e Analisi Strategica usano sempre i dati corretti. Per valori diversi: «Crea personalizzato da questo modello».";
        i18n.en.cl_v92_smarttel_title = "Smart telescopes";
        i18n.en.cl_v92_smarttel_desc = "Setup now has a new group with 17 smart telescopes (ZWO Seestar, DWARFLAB, Vaonis, Unistellar, Celestron Origin). When you pick one, the app sets its built-in sensor and locks the values, so the FOV and Strategic Analysis always use the correct data. For different values: ‘Create custom from this model’.";
        i18n.es.cl_v92_smarttel_title = "Telescopios inteligentes";
        i18n.es.cl_v92_smarttel_desc = "En el Setup hay un nuevo grupo con 17 telescopios inteligentes (ZWO Seestar, DWARFLAB, Vaonis, Unistellar, Celestron Origin). Al elegir uno, la app configura su sensor integrado y bloquea los valores, así el FOV y el Análisis Estratégico usan siempre los datos correctos. Para valores distintos: «Crear personalizado a partir de este modelo».";
        i18n.zh.cl_v92_smarttel_title = "智能望远镜";
        i18n.zh.cl_v92_smarttel_desc = "设置中新增智能望远镜分组，共 17 款（ZWO Seestar、DWARFLAB、Vaonis、Unistellar、Celestron Origin）。选择其中一款后，应用会自动设置其内置传感器并锁定参数，确保视场和策略分析始终使用正确的数据。如需不同数值：「基于此型号创建自定义」。";
        i18n.it.cl_v92_stseq_title = "Sequenza per smart telescope";
        i18n.it.cl_v92_stseq_desc = "Con uno smart telescope la Sequenza propone solo le pose che il telescopio permette (es. Seestar 10/20/30 s, 60 s in EQ), con montatura altazimutale o EQ e filtro integrato ON/OFF. Le impostazioni che lo smart telescope gestisce da solo vengono nascoste e il Report HTML contiene il piano della serata.";
        i18n.en.cl_v92_stseq_title = "Sequence for smart telescopes";
        i18n.en.cl_v92_stseq_desc = "With a smart telescope the Sequence offers only the exposures the telescope allows (e.g. Seestar 10/20/30 s, 60 s in EQ), with alt-az or EQ mount and built-in filter ON/OFF. Settings the smart telescope handles by itself are hidden, and the HTML Report contains the night plan.";
        i18n.es.cl_v92_stseq_title = "Secuencia para telescopios inteligentes";
        i18n.es.cl_v92_stseq_desc = "Con un telescopio inteligente la Secuencia ofrece solo las exposiciones que permite el telescopio (p. ej. Seestar 10/20/30 s, 60 s en EQ), con montura altacimutal o EQ y filtro integrado ON/OFF. Los ajustes que el telescopio gestiona por sí mismo se ocultan y el Informe HTML contiene el plan de la noche.";
        i18n.zh.cl_v92_stseq_title = "智能望远镜拍摄序列";
        i18n.zh.cl_v92_stseq_desc = "使用智能望远镜时，序列只提供望远镜支持的曝光时间（例如 Seestar 10/20/30 秒，赤道模式下 60 秒），可选地平式或赤道式及内置滤镜开/关。智能望远镜自行处理的设置会被隐藏，HTML 报告包含当晚计划。";
        i18n.it.cl_v92_nomi_title = "Nomi dei filtri in N.I.N.A.";
        i18n.it.cl_v92_nomi_desc = "Report ed export N.I.N.A. (Smart, PRO, multinotte) usano il nome che hai dato a ogni filtro. Se un nome manca, l’app usa quello standard e te lo segnala. Corretto anche il cambio filtro dei blocchi HDR.";
        i18n.en.cl_v92_nomi_title = "Filter names in N.I.N.A.";
        i18n.en.cl_v92_nomi_desc = "The report and the N.I.N.A. exports (Smart, PRO, multi-night) use the name you gave each filter. If a name is missing, the app uses the standard one and tells you. The filter change of HDR blocks has also been fixed.";
        i18n.es.cl_v92_nomi_title = "Nombres de los filtros en N.I.N.A.";
        i18n.es.cl_v92_nomi_desc = "El informe y las exportaciones N.I.N.A. (Smart, PRO, multinoche) usan el nombre que diste a cada filtro. Si falta un nombre, la app usa el estándar y te lo indica. También se ha corregido el cambio de filtro de los bloques HDR.";
        i18n.zh.cl_v92_nomi_title = "N.I.N.A. 中的滤镜名称";
        i18n.zh.cl_v92_nomi_desc = "报告和 N.I.N.A. 导出（Smart、PRO、多夜）使用你为每个滤镜设置的名称。若缺少名称，应用会使用标准名称并提醒你。同时修正了 HDR 区块的换滤镜问题。";
        i18n.it.cl_v92_report_title = "Analisi Strategica nel report";
        i18n.it.cl_v92_report_desc = "Il Report HTML riporta anche l’Analisi Strategica dell’app: ore di integrazione stimate, note su Bortle e filtri, consigli.";
        i18n.en.cl_v92_report_title = "Strategic Analysis in the report";
        i18n.en.cl_v92_report_desc = "The HTML Report now also includes the app’s Strategic Analysis: estimated integration hours, notes on Bortle and filters, tips.";
        i18n.es.cl_v92_report_title = "Análisis Estratégico en el informe";
        i18n.es.cl_v92_report_desc = "El Informe HTML incluye también el Análisis Estratégico de la app: horas de integración estimadas, notas sobre Bortle y filtros, consejos.";
        i18n.zh.cl_v92_report_title = "报告中的策略分析";
        i18n.zh.cl_v92_report_desc = "HTML 报告现在也包含应用的策略分析：预计积分时长、关于 Bortle 和滤镜的说明及建议。";
        // Storico delle versioni precedenti (in fondo al changelog, chiuso di default)
        i18n.it.cl_history = "Versioni precedenti";
        i18n.en.cl_history = "Previous versions";
        i18n.es.cl_history = "Versiones anteriores";
        i18n.zh.cl_history = "历史版本";

        // ── Changelog v9.1 (10/11/2026) ─────────────────
        i18n.it.cl_v91_gain_title = "Gain ottimale per la tua camera";
        i18n.it.cl_v91_gain_desc = "Quando scegli la camera nel Setup, la Sequenza imposta il gain dove si attiva la modalità a basso rumore (HCG), oppure l'unity gain per le camere senza HCG. Dark e bias usano lo stesso gain dei light. Per le camere non in elenco resta \"Auto\", cioè il valore impostato in N.I.N.A.";
        i18n.en.cl_v91_gain_title = "Optimal gain for your camera";
        i18n.en.cl_v91_gain_desc = "When you choose the camera in Setup, the Sequence sets the gain where the low-noise mode (HCG) kicks in, or unity gain for cameras without HCG. Darks and bias use the same gain as the lights. For cameras not in the list it stays \"Auto\", i.e. the value set in N.I.N.A.";
        i18n.es.cl_v91_gain_title = "Gain óptimo para tu cámara";
        i18n.es.cl_v91_gain_desc = "Al elegir la cámara en el Setup, la Secuencia ajusta el gain donde se activa el modo de bajo ruido (HCG), o el unity gain para las cámaras sin HCG. Darks y bias usan el mismo gain que los lights. Para las cámaras que no están en la lista queda en \"Auto\", es decir, el valor configurado en N.I.N.A.";
        i18n.zh.cl_v91_gain_title = "为您的相机设置最佳增益";
        i18n.zh.cl_v91_gain_desc = "在设置中选择相机后，序列会将增益设为低噪声模式（HCG）启动的值；没有 HCG 的相机则设为单位增益。暗场和偏置场使用与亮场相同的增益。不在列表中的相机保持“自动”，即使用 N.I.N.A. 中设置的值。";
        i18n.it.cl_v91_filtri_title = "Filtri con banda infrarossa";
        i18n.it.cl_v91_filtri_desc = "Per i filtri che lasciano passare anche l'infrarosso (es. Antlia Quad Band) l'app chiede se la tua camera lo vede: la risposta cambia la banda utile, la posa minima e i consigli. Nuova categoria per i filtri antinquinamento a banda larga (L-QEF, L-Pro, IDAS…), che non vengono più trattati come narrowband.";
        i18n.en.cl_v91_filtri_title = "Filters with an infrared band";
        i18n.en.cl_v91_filtri_desc = "For filters that also pass infrared (e.g. Antlia Quad Band) the app asks whether your camera sees it: the answer changes the useful bandwidth, the minimum exposure and the tips. New category for broadband light-pollution filters (L-QEF, L-Pro, IDAS…), which are no longer treated as narrowband.";
        i18n.es.cl_v91_filtri_title = "Filtros con banda infrarroja";
        i18n.es.cl_v91_filtri_desc = "Para los filtros que también dejan pasar el infrarrojo (p. ej. Antlia Quad Band) la app pregunta si tu cámara lo ve: la respuesta cambia la banda útil, la exposición mínima y los consejos. Nueva categoría para los filtros anticontaminación de banda ancha (L-QEF, L-Pro, IDAS…), que ya no se tratan como narrowband.";
        i18n.zh.cl_v91_filtri_title = "带红外波段的滤镜";
        i18n.zh.cl_v91_filtri_desc = "对于同时透过红外的滤镜（如 Antlia Quad Band），应用会询问您的相机能否看到红外：答案会改变有效带宽、最短曝光和建议。新增宽带抗光害滤镜类别（L-QEF、L-Pro、IDAS 等），不再按窄带处理。";
        i18n.it.cl_v91_lp_title = "Mappa dell'inquinamento luminoso 2025";
        i18n.it.cl_v91_lp_desc = "La mappa e il rilevamento automatico del Bortle usano l'atlante di D. Lorenz aggiornato con i dati satellitari VIIRS del 2025 (prima era il 2024).";
        i18n.en.cl_v91_lp_title = "2025 light pollution map";
        i18n.en.cl_v91_lp_desc = "The map and the automatic Bortle detection use D. Lorenz's atlas updated with 2025 VIIRS satellite data (previously 2024).";
        i18n.es.cl_v91_lp_title = "Mapa de contaminación lumínica 2025";
        i18n.es.cl_v91_lp_desc = "El mapa y la detección automática del Bortle usan el atlas de D. Lorenz actualizado con los datos satelitales VIIRS de 2025 (antes era 2024).";
        i18n.zh.cl_v91_lp_title = "2025 年光污染地图";
        i18n.zh.cl_v91_lp_desc = "地图和博特尔自动检测现采用 D. Lorenz 基于 2025 年 VIIRS 卫星数据更新的地图集（此前为 2024 年）。";

        // ── Changelog v8.2 (01/11/2026) ─────────────────
        i18n.it.cl_v82_search_title = "Ricerca sempre disponibile";
        i18n.en.cl_v82_search_title = "Search always available";
        i18n.es.cl_v82_search_title = "Búsqueda siempre disponible";
        i18n.zh.cl_v82_search_title = "搜索始终可用";
        i18n.it.cl_v82_search_desc = "Se i server SIMBAD di Strasburgo non rispondono, la ricerca usa un catalogo interno di oltre 14.000 oggetti (NGC, IC, Messier, Caldwell, Sharpless, Barnard, LDN, LBN, vdB…), disponibile anche offline. Niente più lunghe attese. Corrette anche ricerche come \"Sh2-240\".";
        i18n.en.cl_v82_search_desc = "If the SIMBAD servers in Strasbourg do not respond, search uses a built-in catalogue of over 14,000 objects (NGC, IC, Messier, Caldwell, Sharpless, Barnard, LDN, LBN, vdB…), also available offline. No more long waits. Searches such as \"Sh2-240\" have also been fixed.";
        i18n.es.cl_v82_search_desc = "Si los servidores de SIMBAD en Estrasburgo no responden, la búsqueda usa un catálogo interno de más de 14.000 objetos (NGC, IC, Messier, Caldwell, Sharpless, Barnard, LDN, LBN, vdB…), disponible también sin conexión. Se acabaron las largas esperas. También se han corregido búsquedas como \"Sh2-240\".";
        i18n.zh.cl_v82_search_desc = "当斯特拉斯堡的 SIMBAD 服务器无响应时，搜索将使用内置的 14,000 多个天体目录（NGC、IC、梅西耶、科德韦尔、沙普利斯、巴纳德、LDN、LBN、vdB…），离线也可使用，不再长时间等待。同时修复了“Sh2-240”等名称的搜索。";

        i18n.it.cl_v82_fov_title = "Simulatore FOV più robusto";
        i18n.en.cl_v82_fov_title = "More robust FOV simulator";
        i18n.es.cl_v82_fov_title = "Simulador FOV más robusto";
        i18n.zh.cl_v82_fov_title = "视场模拟器更稳定";
        i18n.it.cl_v82_fov_desc = "Quando il CDS non è raggiungibile, le immagini del cielo arrivano da fonti di riserva (ESA, MAST) e un'etichetta indica la fonte in uso. Se nessuna fonte risponde, un avviso offre il pulsante \"Riprova\".";
        i18n.en.cl_v82_fov_desc = "When CDS is unreachable, sky images come from backup sources (ESA, MAST) and a label shows the source in use. If no source responds, a notice offers a \"Retry\" button.";
        i18n.es.cl_v82_fov_desc = "Cuando el CDS no está disponible, las imágenes del cielo llegan de fuentes de respaldo (ESA, MAST) y una etiqueta indica la fuente en uso. Si ninguna fuente responde, un aviso ofrece el botón \"Reintentar\".";
        i18n.zh.cl_v82_fov_desc = "当 CDS 无法访问时，星空图像将来自备用来源（ESA、MAST），并有标签显示当前来源。若所有来源均无响应，将提示并提供“重试”按钮。";

        i18n.it.cl_v82_exposure_title = "Posa minima calcolata scientificamente";
        i18n.en.cl_v82_exposure_title = "Scientifically calculated minimum exposure";
        i18n.es.cl_v82_exposure_title = "Exposición mínima calculada científicamente";
        i18n.zh.cl_v82_exposure_title = "科学计算的最短曝光";
        i18n.it.cl_v82_exposure_desc = "Nella configurazione del filtro OSC, la posa minima consigliata nasce ora da un calcolo fisico (criterio di Robin Glover): luminosità del cielo per il tuo Bortle, rapporto focale, pixel, banda del filtro e rumore di lettura del sensore.";
        i18n.en.cl_v82_exposure_desc = "In the OSC filter settings, the recommended minimum exposure now comes from a physical calculation (Robin Glover's criterion): sky brightness for your Bortle class, focal ratio, pixel size, filter bandwidth and sensor read noise.";
        i18n.es.cl_v82_exposure_desc = "En la configuración del filtro OSC, la exposición mínima recomendada procede ahora de un cálculo físico (criterio de Robin Glover): brillo del cielo según tu Bortle, relación focal, píxel, ancho de banda del filtro y ruido de lectura del sensor.";
        i18n.zh.cl_v82_exposure_desc = "在 OSC 滤镜设置中，推荐的最短曝光现在基于物理计算（Robin Glover 准则）：根据您的 Bortle 等级的天空亮度、焦比、像素、滤镜带宽和传感器读出噪声。";

        i18n.it.cl_v82_custom_title = "Telescopio e sensore personalizzati";
        i18n.en.cl_v82_custom_title = "Custom telescope and sensor";
        i18n.es.cl_v82_custom_title = "Telescopio y sensor personalizados";
        i18n.zh.cl_v82_custom_title = "自定义望远镜和传感器";
        i18n.it.cl_v82_custom_desc = "Se modifichi a mano focale, diametro o i dati del sensore, il menu mostra \"Personalizzato\" e un avviso ti ricorda il modello di partenza, invitandoti a salvarlo.";
        i18n.en.cl_v82_custom_desc = "If you manually change the focal length, aperture or sensor data, the menu shows \"Custom\" and a notice reminds you of the original model, inviting you to save it.";
        i18n.es.cl_v82_custom_desc = "Si modificas a mano la focal, el diámetro o los datos del sensor, el menú muestra \"Personalizado\" y un aviso te recuerda el modelo de partida y te invita a guardarlo.";
        i18n.zh.cl_v82_custom_desc = "如果手动修改焦距、口径或传感器参数，菜单将显示“自定义”，并提示原始型号，建议您保存。";

        i18n.it.cl_v82_reload_title = "Avvio più rapido e ricarica precisa";
        i18n.en.cl_v82_reload_title = "Faster startup and accurate reload";
        i18n.es.cl_v82_reload_title = "Inicio más rápido y recarga precisa";
        i18n.zh.cl_v82_reload_title = "启动更快，刷新更准确";
        i18n.it.cl_v82_reload_desc = "L'app non resta più \"in caricamento\" quando un servizio esterno è lento. Ricaricando la pagina ritrovi la sezione in cui eri: Localizzazione, DSO, Setup ottico, Sequenza o Esportazione.";
        i18n.en.cl_v82_reload_desc = "The app no longer stays \"loading\" when an external service is slow. When you reload the page you return to the section you were in: Location, DSO, Optical setup, Sequence or Export.";
        i18n.es.cl_v82_reload_desc = "La app ya no se queda \"cargando\" cuando un servicio externo es lento. Al recargar la página vuelves a la sección en la que estabas: Localización, DSO, Setup óptico, Secuencia o Exportación.";
        i18n.zh.cl_v82_reload_desc = "外部服务响应缓慢时，应用不再一直显示“加载中”。刷新页面后将回到您所在的部分：定位、深空天体、光学设置、序列或导出。";

        i18n.it.cl_v82_credits_title = "Fonti dei dati e crediti";
        i18n.en.cl_v82_credits_title = "Data sources and credits";
        i18n.es.cl_v82_credits_title = "Fuentes de datos y créditos";
        i18n.zh.cl_v82_credits_title = "数据来源与致谢";
        i18n.it.cl_v82_credits_desc = "Nuovo capitolo del manuale con tutte le fonti e i servizi usati dall'app e le relative licenze. La scheda dell'oggetto indica sempre da dove provengono i dati.";
        i18n.en.cl_v82_credits_desc = "New manual chapter listing all the data sources and services used by the app, with their licences. The object card always shows where the data comes from.";
        i18n.es.cl_v82_credits_desc = "Nuevo capítulo del manual con todas las fuentes y servicios que usa la app y sus licencias. La ficha del objeto indica siempre de dónde proceden los datos.";
        i18n.zh.cl_v82_credits_desc = "手册新增章节，列出应用使用的所有数据来源、服务及其许可证。天体卡片始终注明数据来源。";

        // ── Changelog v8.1 (25/10/2026) ─────────────────
        i18n.it.cl_v81_popup_title = "Analisi Notturna più personale";
        i18n.en.cl_v81_popup_title = "More personal Night Analysis";
        i18n.es.cl_v81_popup_title = "Análisis Nocturno más personal";
        i18n.zh.cl_v81_popup_title = "更个性化的夜间分析";
        i18n.it.cl_v81_popup_desc = "Il popup di apertura ora tiene conto del tuo setup e del tuo orizzonte: esclude gli oggetti troppo grandi o troppo piccoli per il campo inquadrato e ordina i target per ore utili sopra i 30°, dando più peso a quando sono alti. Una nuova riga sotto il titolo indica su quali dati si basano i consigli. Toccando un oggetto si apre la dashboard alla sua ora migliore, con la card evidenziata.";
        i18n.en.cl_v81_popup_desc = "The opening popup now takes your setup and horizon into account. It excludes objects too large or too small for your field of view and ranks targets by usable hours above 30°, giving more weight to when they are high. A new line under the title shows which data the suggestions are based on. Tap an object to open the dashboard at its best time, with its card highlighted.";
        i18n.es.cl_v81_popup_desc = "La ventana de inicio ahora tiene en cuenta tu equipo y tu horizonte. Excluye los objetos demasiado grandes o pequeños para tu campo y ordena los objetivos por horas útiles por encima de 30°, dando más peso a cuando están altos. Una nueva línea bajo el título indica en qué datos se basan las sugerencias. Al tocar un objeto se abre el panel en su mejor hora, con su tarjeta resaltada.";
        i18n.zh.cl_v81_popup_desc = "开机弹窗现在会考虑你的设备和地平线：排除对视场来说过大或过小的天体，并按30°以上的可用时长对目标排序，天体越高的时段权重越大。标题下方新增一行，说明推荐所依据的数据。点击天体即可打开定位到其最佳时间的仪表盘，并高亮显示该卡片。";

        i18n.it.cl_v81_mobile_title = "Smartphone più comodo";
        i18n.en.cl_v81_mobile_title = "Better on smartphones";
        i18n.es.cl_v81_mobile_title = "Más cómodo en el smartphone";
        i18n.zh.cl_v81_mobile_title = "手机使用更便捷";
        i18n.it.cl_v81_mobile_desc = "Sui dispositivi touch i campi numerici della griglia Smart e PRO usano un tastierino dedicato: la tastiera del telefono non copre più la sequenza. Ruotando lo smartphone la pagina resta sulla sezione che stavi guardando.";
        i18n.en.cl_v81_mobile_desc = "On touch devices the numeric fields of the Smart and PRO grids use a dedicated keypad, so the phone keyboard no longer covers the sequence. When you rotate the phone, the page stays on the section you were viewing.";
        i18n.es.cl_v81_mobile_desc = "En dispositivos táctiles los campos numéricos de las cuadrículas Smart y PRO usan un teclado propio, así que el teclado del teléfono ya no tapa la secuencia. Al girar el teléfono, la página se queda en la sección que estabas viendo.";
        i18n.zh.cl_v81_mobile_desc = "在触屏设备上，Smart 和 PRO 网格的数字字段使用专用数字键盘，手机键盘不再遮挡序列。旋转手机时，页面会停留在你正在查看的部分。";

        i18n.it.cl_v81_report_title = "Report e Modalità PRO corretti";
        i18n.en.cl_v81_report_title = "Reports and PRO Mode fixed";
        i18n.es.cl_v81_report_title = "Informes y Modo PRO corregidos";
        i18n.zh.cl_v81_report_title = "报告与 PRO 模式修复";
        i18n.it.cl_v81_report_desc = "Il report della notte generato da PRO mostra i dati PRO. Il report Smart non include più i filtri disattivati. I valori della griglia PRO sono indipendenti da Smart e vengono conservati cambiando modalità e ricaricando la pagina. \"Attiva HDR\" agisce solo sulla griglia PRO.";
        i18n.en.cl_v81_report_desc = "The night report generated from PRO shows PRO data. The Smart report no longer includes disabled filters. PRO grid values are independent of Smart and are kept when switching modes and reloading the page. \"Enable HDR\" acts only on the PRO grid.";
        i18n.es.cl_v81_report_desc = "El informe de la noche generado desde PRO muestra los datos PRO. El informe Smart ya no incluye filtros desactivados. Los valores de la cuadrícula PRO son independientes de Smart y se conservan al cambiar de modo y al recargar la página. \"Activar HDR\" actúa solo sobre la cuadrícula PRO.";
        i18n.zh.cl_v81_report_desc = "从 PRO 生成的夜间报告显示 PRO 数据；Smart 报告不再包含已停用的滤镜；PRO 网格的数值独立于 Smart，切换模式和重新加载页面后都会保留；“启用 HDR”仅作用于 PRO 网格。";

        i18n.it.cl_v81_i18n_title = "Traduzioni complete";
        i18n.en.cl_v81_i18n_title = "Complete translations";
        i18n.es.cl_v81_i18n_title = "Traducciones completas";
        i18n.zh.cl_v81_i18n_title = "翻译完善";
        i18n.it.cl_v81_i18n_desc = "Tradotti i testi rimasti in italiano fisso. Corrette nelle 4 lingue le etichette che mostravano il nome tecnico al posto del testo.";
        i18n.en.cl_v81_i18n_desc = "Texts left in fixed Italian are now translated. Labels that showed a technical name instead of text are fixed in all 4 languages.";
        i18n.es.cl_v81_i18n_desc = "Se han traducido los textos que seguían fijos en italiano. Se han corregido en los 4 idiomas las etiquetas que mostraban un nombre técnico en lugar del texto.";
        i18n.zh.cl_v81_i18n_desc = "翻译了仍固定为意大利语的文本；修正了4种语言中显示技术名称而非文字的标签。";

        i18n.it.cl_v81_fix_title = "Correzioni varie";
        i18n.en.cl_v81_fix_title = "Various fixes";
        i18n.es.cl_v81_fix_title = "Correcciones varias";
        i18n.zh.cl_v81_fix_title = "其他修复";
        i18n.it.cl_v81_fix_desc = "Il pulsante per scegliere riduttori e Barlow è ora nel setup ottico, accanto alle lenti; nel simulatore FOV un'etichetta mostra l'accessorio attivo. La stellina del miglior DSO non viene più tagliata nel carosello.";
        i18n.en.cl_v81_fix_desc = "The button for choosing reducers and Barlows is now in the optical setup, next to the lenses; in the FOV simulator, a label shows the active accessory. The best DSO's star is no longer cut off in the carousel.";
        i18n.es.cl_v81_fix_desc = "El botón para elegir reductores y Barlow está ahora en la configuración óptica, junto a las lentes; en el simulador FOV una etiqueta muestra el accesorio activo. La estrella del mejor DSO ya no aparece cortada en el carrusel.";
        i18n.zh.cl_v81_fix_desc = "选择减焦镜和巴洛镜的按钮现位于光学设置中，紧邻镜头选项；FOV 模拟器中有标签显示当前配件。轮播中最佳深空天体的星标不再被截断。";

        i18n.it.cl_v81_manual_title = "Manuale aggiornato";
        i18n.en.cl_v81_manual_title = "Updated manual";
        i18n.es.cl_v81_manual_title = "Manual actualizado";
        i18n.zh.cl_v81_manual_title = "手册更新";
        i18n.it.cl_v81_manual_desc = "Nuovo capitolo \"Analisi Notturna\" nelle 4 lingue: criteri del giudizio, significato degli indicatori e funzionamento dei consigli.";
        i18n.en.cl_v81_manual_desc = "New \"Night Analysis\" chapter in all 4 languages: how the verdict works, what the indicators mean and how suggestions are chosen.";
        i18n.es.cl_v81_manual_desc = "Nuevo capítulo \"Análisis Nocturno\" en los 4 idiomas: cómo funciona el veredicto, qué significan los indicadores y cómo se eligen las sugerencias.";
        i18n.zh.cl_v81_manual_desc = "4种语言新增“夜间分析”章节：介绍评估方式、各指标含义以及推荐的选择方法。";

        // ── Changelog v8.0 ──────────────────────────────────────────────────
        i18n.it.cl_v80_lite_title = "Modalità Base";
        i18n.en.cl_v80_lite_title = "Basic Mode";
        i18n.es.cl_v80_lite_title = "Modo Básico";
        i18n.zh.cl_v80_lite_title = "基础模式";
        i18n.it.cl_v80_lite_desc = "Nuovo livello di utilizzo guidato per neofiti: calcolo automatico delle pose ottimali in base al setup e alla notte disponibile, meteo semplificato con nuvole unificate e Jet Stream, Dark e Bias facoltativi con impatto diretto sul budget temporale, export N.I.N.A. pronto in un click senza configurazioni complesse.";
        i18n.en.cl_v80_lite_desc = "New guided usage level for beginners: automatic calculation of optimal frames based on setup and available night, simplified weather with unified clouds and Jet Stream, optional Dark and Bias frames with direct impact on the time budget, N.I.N.A. export ready in one click without complex settings.";
        i18n.es.cl_v80_lite_desc = "Nuevo nivel de uso guiado para principiantes: cálculo automático de poses óptimas según el setup y la noche disponible, meteorología simplificada con nubes unificadas y Jet Stream, Darks y Bias opcionales con impacto directo en el presupuesto de tiempo, exportación N.I.N.A. lista en un click sin configuraciones complejas.";
        i18n.zh.cl_v80_lite_desc = "面向初学者的全新引导使用级别：根据设备配置和可用夜间自动计算最佳曝光帧数，简化天气显示（统一云层和急流），可选暗场和偏置场并直接影响时间预算，一键生成 N.I.N.A. 序列，无需复杂设置。";

        i18n.it.cl_v80_onboarding_title = "Onboarding al primo accesso";
        i18n.en.cl_v80_onboarding_title = "First-access onboarding";
        i18n.es.cl_v80_onboarding_title = "Incorporación en el primer acceso";
        i18n.zh.cl_v80_onboarding_title = "首次访问引导流程";
        i18n.it.cl_v80_onboarding_desc = "Al primo accesso l'app guida l'utente in tre step: scelta della lingua (con bandiere SVG universali), scelta della modalità Base o Avanzata, popup istruzioni con highlight del pulsante di cambio. Il night-popup appare solo dopo che la posizione è stata impostata.";
        i18n.en.cl_v80_onboarding_desc = "On first access, the app guides the user through three steps: language selection (with universal SVG flags), choice of Basic or Advanced mode, instruction popup highlighting the mode-switch button. The night popup only appears after the location has been set.";
        i18n.es.cl_v80_onboarding_desc = "En el primer acceso, la app guía al usuario en tres pasos: selección de idioma (con banderas SVG universales), elección del modo Básico o Avanzado, popup de instrucciones con resaltado del botón de cambio. El popup nocturno solo aparece tras configurar la ubicación.";
        i18n.zh.cl_v80_onboarding_desc = "首次访问时，应用通过三个步骤引导用户：语言选择（使用通用 SVG 国旗）、选择基础或高级模式、带有模式切换按钮高亮的说明弹窗。夜间弹窗仅在设置位置后出现。";

        i18n.it.cl_v80_bar_title = "Barra temporale sessione";
        i18n.en.cl_v80_bar_title = "Session timeline bar";
        i18n.es.cl_v80_bar_title = "Barra temporal de sesión";
        i18n.zh.cl_v80_bar_title = "会话时间轴条";
        i18n.it.cl_v80_bar_desc = "Nella Modalità Base la finestra sessione è visualizzata come barra grafica: gli estremi della notte astronomica agli estremi, gli input orario di inizio e fine sessione al centro, e un riempimento verde (acquisizione nei tempi) o rosso (sforamento) che si aggiorna in tempo reale al variare delle pose, dei Dark e dei Bias.";
        i18n.en.cl_v80_bar_desc = "In Basic Mode the session window is shown as a graphic bar: astronomical night times at the edges, session start and end time inputs in the center, and a green (on time) or red (overtime) fill that updates in real time as frames, Dark and Bias values change.";
        i18n.es.cl_v80_bar_desc = "En Modo Básico la ventana de sesión se muestra como una barra gráfica: los extremos de la noche astronómica en los bordes, los campos de inicio y fin de sesión en el centro, y un relleno verde (en tiempo) o rojo (excedido) que se actualiza en tiempo real al variar las poses, los Darks y los Bias.";
        i18n.zh.cl_v80_bar_desc = "在基础模式中，会话窗口以图形条形显示：天文夜时间在两端，会话开始和结束时间输入在中间，绿色（按时）或红色（超时）填充随帧数、暗场和偏置场值实时更新。";

        i18n.it.cl_v80_btn_title = "Pulsante modalità nel navbar";
        i18n.en.cl_v80_btn_title = "Mode button in navbar";
        i18n.es.cl_v80_btn_title = "Botón de modo en la barra de navegación";
        i18n.zh.cl_v80_btn_title = "导航栏中的模式按钮";
        i18n.it.cl_v80_btn_desc = "Nuovo pulsante prominente nel menu in alto che cambia icona e colore in base alla modalità attiva: aereo di carta blu per la Modalità Base, razzo dorato per la Avanzata. Un dropdown permette di cambiare modalità in qualsiasi momento.";
        i18n.en.cl_v80_btn_desc = "New prominent button in the top menu that changes icon and color based on the active mode: blue paper plane for Basic Mode, golden rocket for Advanced. A dropdown allows switching modes at any time.";
        i18n.es.cl_v80_btn_desc = "Nuevo botón destacado en el menú superior que cambia icono y color según el modo activo: avión de papel azul para el Modo Básico, cohete dorado para el Avanzado. Un menú desplegable permite cambiar de modo en cualquier momento.";
        i18n.zh.cl_v80_btn_desc = "顶部菜单中的新突出按钮，根据当前模式更改图标和颜色：基础模式为蓝色纸飞机，高级模式为金色火箭。下拉菜单可随时切换模式。";

        i18n.it.cl_v80_landing_title = "Landing page rinnovata";
        i18n.en.cl_v80_landing_title = "Renewed landing page";
        i18n.es.cl_v80_landing_title = "Página de inicio renovada";
        i18n.zh.cl_v80_landing_title = "全新首页";
        i18n.it.cl_v80_landing_desc = "La card Modalità Base appare in evidenza a piena larghezza sopra la griglia delle funzioni, con testo descrittivo delle due modalità e animazione blink sul pulsante navbar al click. Nuova icona cometa per il pulsante Comincia.";
        i18n.en.cl_v80_landing_desc = "The Basic Mode card appears prominently at full width above the feature grid, with descriptive text of both modes and a blink animation on the navbar button on click. New comet icon for the Start button.";
        i18n.es.cl_v80_landing_desc = "La tarjeta Modo Básico aparece en primer plano a ancho completo sobre la cuadrícula de funciones, con texto descriptivo de ambos modos y animación de parpadeo en el botón de la barra de navegación al hacer click. Nuevo icono de cometa para el botón Comenzar.";
        i18n.zh.cl_v80_landing_desc = "基础模式卡片以全宽显示在功能网格上方，包含两种模式的描述文字，点击时导航栏按钮会闪烁动画。开始按钮采用全新彗星图标。";

        i18n.it.cl_v80_manual_title = "Manuale aggiornato";
        i18n.en.cl_v80_manual_title = "Updated manual";
        i18n.es.cl_v80_manual_title = "Manual actualizado";
        i18n.zh.cl_v80_manual_title = "手册更新";
        i18n.it.cl_v80_manual_desc = "Nuova sezione 0 'Modalità Base e Avanzata' aggiunta in tutte e 4 le lingue nel manuale integrato. Spiega le differenze tra i due livelli e come passare da uno all'altro.";
        i18n.en.cl_v80_manual_desc = "New section 0 'Basic and Advanced Mode' added in all 4 languages in the integrated manual. Explains the differences between the two levels and how to switch between them.";
        i18n.es.cl_v80_manual_desc = "Nueva sección 0 'Modo Básico y Avanzado' añadida en los 4 idiomas del manual integrado. Explica las diferencias entre los dos niveles y cómo cambiar entre ellos.";
        i18n.zh.cl_v80_manual_desc = "在集成手册的全部 4 种语言中新增第 0 节「基础模式与高级模式」，说明两个级别的区别以及如何在它们之间切换。";

        i18n.it.cl_close_btn = "Inizia a usare v9.4 🚀";
        i18n.en.cl_close_btn = "Start using v9.4 🚀";
        i18n.es.cl_close_btn = "Empezar a usar v9.4 🚀";
        i18n.zh.cl_close_btn = "开始使用 v9.4 🚀";

        i18n.it.cl1_title           = "Database telescopi e sensori ampliato";
        i18n.en.cl1_title           = "Expanded telescope and sensor database";
        i18n.es.cl1_title           = "Base de datos de telescopios y sensores ampliada";
        i18n.zh.cl1_title           = "望远镜与传感器数据库扩展";

        i18n.it.cl1_desc            = "60+ nuovi sensori ZWO, QHY, PlayerOne, Atik, Canon, Nikon, Sony — chip IMX generici inclusi.";
        i18n.en.cl1_desc            = "60+ new sensors from ZWO, QHY, PlayerOne, Atik, Canon, Nikon, Sony — generic IMX chips included.";
        i18n.es.cl1_desc            = "60+ nuevos sensores de ZWO, QHY, PlayerOne, Atik, Canon, Nikon, Sony — chips IMX genéricos incluidos.";
        i18n.zh.cl1_desc            = "新增60+款传感器，涵盖ZWO、QHY、PlayerOne、Atik、Canon、Nikon、Sony及通用IMX芯片。";

        i18n.it.cl2_title           = "Stima ore integrazione per categoria";
        i18n.en.cl2_title           = "Integration time estimate by category";
        i18n.es.cl2_title           = "Estimación de horas de integración por categoría";
        i18n.zh.cl2_title           = "按类别估算积分时间";

        i18n.it.cl2_desc            = "Sh2=12h, SNR=10h, LBN=8h, galassie=4h… calibrati sui consigli tattici reali. Unica fonte di verità per tutta l'app.";
        i18n.en.cl2_desc            = "Sh2=12h, SNR=10h, LBN=8h, galaxies=4h… calibrated on real tactical advice. Single source of truth across the whole app.";
        i18n.es.cl2_desc            = "Sh2=12h, SNR=10h, LBN=8h, galaxias=4h… calibrados según consejos tácticos reales. Fuente única de verdad para toda la app.";
        i18n.zh.cl2_desc            = "Sh2=12h、SNR=10h、LBN=8h、星系=4h……根据实际战术建议校准，为整个应用提供唯一数据来源。";

        i18n.it.cl3_title           = "Colonna HDR nelle griglie Smart e PRO";
        i18n.en.cl3_title           = "HDR column in Smart and PRO grids";
        i18n.es.cl3_title           = "Columna HDR en las cuadrículas Smart y PRO";
        i18n.zh.cl3_title           = "Smart和PRO网格中的HDR列";

        i18n.it.cl3_desc            = "Esposizione breve affiancata per nebulose planetarie e ammassi globulari. Export NINA e Report inclusi.";
        i18n.en.cl3_desc            = "Short exposure alongside for planetary nebulae and globular clusters. NINA export and Report included.";
        i18n.es.cl3_desc            = "Exposición corta paralela para nebulosas planetarias y cúmulos globulares. Exportación NINA e Informe incluidos.";
        i18n.zh.cl3_desc            = "为行星状星云和球状星团提供并排短曝光。包含NINA导出和报告功能。";

        i18n.it.cl4_title           = "Pesi filtri corretti";
        i18n.en.cl4_title           = "Corrected filter weights";
        i18n.es.cl4_title           = "Pesos de filtros corregidos";
        i18n.zh.cl4_title           = "滤镜权重修正";

        i18n.it.cl4_desc            = "L=1, ogni RGB selezionato=1/3 — indipendentemente da quanti RGB sono attivi. Warning solo per mix broadband+narrowband reale.";
        i18n.en.cl4_desc            = "L=1, each selected RGB=1/3 — regardless of how many RGBs are active. Warning only for real broadband+narrowband mix.";
        i18n.es.cl4_desc            = "L=1, cada RGB seleccionado=1/3 — independientemente de cuántos RGB estén activos. Aviso solo para mix real broadband+narrowband.";
        i18n.zh.cl4_desc            = "L=1，每个选定的RGB=1/3——无论激活多少个RGB。仅在真正的宽带+窄带混合时显示警告。";

        i18n.it.cl5_title           = "Stima f-ratio aggiornata in tempo reale";
        i18n.en.cl5_title           = "Real-time f-ratio estimate update";
        i18n.es.cl5_title           = "Estimación de f-ratio actualizada en tiempo real";
        i18n.zh.cl5_title           = "实时更新焦比估算";

        i18n.it.cl5_desc            = "Il pannello assistente ricalcola immediatamente le ore stimate al cambio di telescopio o sensore.";
        i18n.en.cl5_desc            = "The advisor panel immediately recalculates estimated hours when the telescope or sensor changes.";
        i18n.es.cl5_desc            = "El panel asistente recalcula inmediatamente las horas estimadas al cambiar telescopio o sensor.";
        i18n.zh.cl5_desc            = "更换望远镜或传感器时，助手面板立即重新计算估计小时数。";

        i18n.it.cl6_title           = "Fix penalità lunare";
        i18n.en.cl6_title           = "Lunar penalty fix";
        i18n.es.cl6_title           = "Corrección de penalización lunar";
        i18n.zh.cl6_title           = "月光惩罚修正";

        i18n.it.cl6_desc            = "Il calcolo dell'inquinamento lunare ora azzera correttamente la penalità quando la Luna è sotto l'orizzonte — niente più sovrastime nelle notti con Luna bassa.";
        i18n.en.cl6_desc            = "Moon pollution calculation now correctly zeroes the penalty when the Moon is below the horizon — no more overestimates on nights with a low Moon.";
        i18n.es.cl6_desc            = "El cálculo de contaminación lunar ahora anula correctamente la penalización cuando la Luna está bajo el horizonte — sin más sobreestimaciones en noches con Luna baja.";
        i18n.zh.cl6_desc            = "月光污染计算现在在月亮低于地平线时正确归零惩罚——不再因月亮较低的夜晚产生高估。";

        i18n.it.cl7_title           = "Layer Inquinamento Luminoso con scala Bortle";
        i18n.en.cl7_title           = "Light Pollution layer with Bortle scale";
        i18n.es.cl7_title           = "Capa de Contaminación Lumínica con escala Bortle";
        i18n.zh.cl7_title           = "含博特尔等级的光污染图层";

        i18n.it.cl7_desc            = "Nuovo layer mappa (Lorenz 2024 / VIIRS) con colori Bortle 1→9 (blu pristino → bianco urbano). Legenda interattiva e tooltip sul selettore Bortle.";
        i18n.en.cl7_desc            = "New map layer (Lorenz 2024 / VIIRS) with Bortle 1→9 colors (pristine blue → urban white). Interactive legend and tooltip on Bortle selector.";
        i18n.es.cl7_desc            = "Nueva capa de mapa (Lorenz 2024 / VIIRS) con colores Bortle 1→9 (azul prístino → blanco urbano). Leyenda interactiva y tooltip en el selector Bortle.";
        i18n.zh.cl7_desc            = "新地图图层（Lorenz 2024 / VIIRS），显示博特尔1→9色阶（原始蓝→城市白）。交互式图例和博特尔选择器工具提示。";

        i18n.it.cl8_title           = "Bortle integrato nell'algoritmo predittivo";
        i18n.en.cl8_title           = "Bortle integrated in the predictive algorithm";
        i18n.es.cl8_title           = "Bortle integrado en el algoritmo predictivo";
        i18n.zh.cl8_title           = "博特尔指数集成至预测算法";

        i18n.it.cl8_desc            = "Il selettore Bortle ora influenza direttamente la stima delle ore. Cieli bui (1–4) riducono il tempo; cieli urbani (6–9) lo aumentano. Sistema avvisa se la combinazione di fattori è irragionevole.";
        i18n.en.cl8_desc            = "The Bortle selector now directly affects the hour estimate. Dark skies (1–4) reduce time; urban skies (6–9) increase it. System warns when the factor combination is unreasonable.";
        i18n.es.cl8_desc            = "El selector Bortle ahora afecta directamente la estimación de horas. Cielos oscuros (1–4) reducen el tiempo; cielos urbanos (6–9) lo aumentan. El sistema avisa si la combinación de factores es irrazonable.";
        i18n.zh.cl8_desc            = "博特尔选择器现在直接影响小时估算。暗天空（1–4）减少时间；城市天空（6–9）增加时间。当因素组合不合理时系统发出警告。";

        i18n.it.cl9_title           = "Barra meteo: alba viola, tramonto arancione";
        i18n.en.cl9_title           = "Weather bar: purple dawn, orange dusk";
        i18n.es.cl9_title           = "Barra meteorológica: amanecer violeta, atardecer naranja";
        i18n.zh.cl9_title           = "气象条：紫色黎明，橙色黄昏";

        i18n.it.cl9_desc            = "La timeline meteo distingue ora le due fasi crepuscolari: tramonto (arancione) e alba (viola), calcolati da SunCalc per la tua posizione.";
        i18n.en.cl9_desc            = "The weather timeline now distinguishes the two twilight phases: dusk (orange) and dawn (purple), calculated by SunCalc for your location.";
        i18n.es.cl9_desc            = "La línea de tiempo meteorológica distingue ahora las dos fases crepusculares: atardecer (naranja) y amanecer (violeta), calculados por SunCalc para tu ubicación.";
        i18n.zh.cl9_desc            = "气象时间线现在区分两个暮光阶段：黄昏（橙色）和黎明（紫色），由SunCalc根据您的位置计算。";

        function t(key) { return i18n[lang][key] || key; }

        i18n.it.info_mn_nina = "<b>Orari predefiniti per la notte</b><br><br>L'orario di <b>inizio</b> viene impostato automaticamente sull'inizio della notte astronomica (quando il Sole scende a –18°) oppure sul momento in cui il soggetto supera i 30° sull'orizzonte — viene usato il valore più tardivo tra i due.<br><br>L'orario di <b>fine</b> coincide con l'alba astronomica del mattino successivo.<br><br>Puoi modificare liberamente questi orari per adattarli alle tue esigenze reali.";
        i18n.en.info_mn_nina = "<b>Default night times</b><br><br>The <b>start</b> time is automatically set to astronomical dusk (Sun at –18°) or the moment the target rises above 30° — whichever comes later.<br><br>The <b>end</b> time coincides with the following morning's astronomical dawn.<br><br>You can freely adjust these times to match your actual needs.";
        i18n.es.info_mn_nina = "<b>Horarios predeterminados de la noche</b><br><br>El horario de <b>inicio</b> se establece automáticamente al anochecer astronómico (Sol a –18°) o cuando el objetivo supera los 30° sobre el horizonte — se usa el valor más tardío.<br><br>El horario de <b>fin</b> coincide con el amanecer astronómico de la mañana siguiente.<br><br>Puedes modificar estos horarios libremente para adaptarlos a tus necesidades.";
        i18n.zh.info_mn_nina = "<b>默认夜间时间</b><br><br><b>开始</b>时间自动设置为天文薄暮（太阳位于–18°）或目标升至地平线30°以上的时刻——取两者中较晚的一个。<br><br><b>结束</b>时间与次日清晨的天文晨光一致。<br><br>您可以根据实际需要自由调整这些时间。";

        // ── Landing page ──
        i18n.it.stepper_pos        = "Localizzazione";
        i18n.en.stepper_pos        = "Location";
        i18n.es.stepper_pos        = "Localización";
        i18n.zh.stepper_pos        = "定位";

        i18n.it.stepper_dso        = "DSO";
        i18n.en.stepper_dso        = "DSO";
        i18n.es.stepper_dso        = "DSO";
        i18n.zh.stepper_dso        = "深空天体";

        i18n.it.stepper_fov        = "Setup ottico";
        i18n.en.stepper_fov        = "Optical setup";
        i18n.es.stepper_fov        = "Setup óptico";
        i18n.zh.stepper_fov        = "光学设置";

        i18n.it.stepper_seq        = "Sequenza";
        i18n.en.stepper_seq        = "Sequence";
        i18n.es.stepper_seq        = "Secuencia";
        i18n.zh.stepper_seq        = "序列";

        i18n.it.stepper_exp        = "Esportazione";
        i18n.en.stepper_exp        = "Export";
        i18n.es.stepper_exp        = "Exportación";
        i18n.zh.stepper_exp        = "导出";

        i18n.it.land_badge         = "Suite completa per astrofotografi";
        i18n.en.land_badge         = "Complete astrophotography suite";
        i18n.es.land_badge         = "Suite completa para astrofotógrafos";
        i18n.zh.land_badge         = "天文摄影一体化套件";

        i18n.it.land_title1        = "Pianifica la notte";
        i18n.en.land_title1        = "Plan the perfect";
        i18n.es.land_title1        = "Planifica la noche";
        i18n.zh.land_title1        = "规划完美";

        i18n.it.land_title2        = "perfetta";
        i18n.en.land_title2        = "night";
        i18n.es.land_title2        = "perfecta";
        i18n.zh.land_title2        = "拍摄之夜";

        i18n.it.land_sub           = "Meteo predittivo, analisi della tua location, guida e consigli tattici per le pose, orizzonte personalizzato e sequenze N.I.N.A. pronte all'uso — tutto in un'unica app.";
        i18n.en.land_sub           = "Tactical weather, predictive planetarium, optical calculator and automatic sequence generation for N.I.N.A. — all in one app.";
        i18n.es.land_sub           = "Meteorología táctica, planetario predictivo, cálculo óptico y generación automática de secuencias para N.I.N.A. — todo en una sola app.";
        i18n.zh.land_sub           = "战术天气、预测星历、光学计算和自动生成 N.I.N.A. 序列 — 一体化应用。";

        i18n.it.land_cta_open      = "Apri Dashboard";
        i18n.en.land_cta_open      = "Open Dashboard";
        i18n.es.land_cta_open      = "Abrir Dashboard";
        i18n.zh.land_cta_open      = "打开仪表板";

        i18n.it.land_cta_weather   = "Meteo tattico";
        i18n.en.land_cta_weather   = "Tactical weather";
        i18n.es.land_cta_weather   = "Meteorología";
        i18n.zh.land_cta_weather   = "战术天气";

        i18n.it.land_cta_smart     = "Calcolatore Smart";
        i18n.en.land_cta_smart     = "Smart calculator";
        i18n.es.land_cta_smart     = "Calculadora Smart";
        i18n.zh.land_cta_smart     = "智能计算器";

        i18n.it.land_cta_pro       = "Calcolatore PRO";
        i18n.en.land_cta_pro       = "PRO calculator";
        i18n.es.land_cta_pro       = "Calculadora PRO";
        i18n.zh.land_cta_pro       = "PRO 计算器";

        i18n.it.land_cta_start     = "Comincia";
        i18n.en.land_cta_start     = "Get Started";
        i18n.es.land_cta_start     = "Comenzar";
        i18n.zh.land_cta_start     = "开始使用";

        i18n.it.land_preview_night = "Finestra notturna";
        i18n.en.land_preview_night = "Night window";
        i18n.es.land_preview_night = "Ventana nocturna";
        i18n.zh.land_preview_night = "夜间窗口";

        i18n.it.land_preview_seq   = "Sequenza ottimale";
        i18n.en.land_preview_seq   = "Optimal sequence";
        i18n.es.land_preview_seq   = "Secuencia óptima";
        i18n.zh.land_preview_seq   = "最优序列";

        i18n.it.land_preview_tl    = "Timeline meteo — prossime 24h";
        i18n.en.land_preview_tl    = "Weather timeline — next 24h";
        i18n.es.land_preview_tl    = "Línea de tiempo — próximas 24h";
        i18n.zh.land_preview_tl    = "天气时间轴 — 未来24小时";

        i18n.it.land_stat_dso      = "oggetti DSO";
        i18n.en.land_stat_dso      = "DSO objects";
        i18n.es.land_stat_dso      = "objetos DSO";
        i18n.zh.land_stat_dso      = "深空天体";

        i18n.it.land_stat_lang     = "lingue";
        i18n.en.land_stat_lang     = "languages";
        i18n.es.land_stat_lang     = "idiomas";
        i18n.zh.land_stat_lang     = "语言";

        i18n.it.land_stat_export   = "export nativo";
        i18n.en.land_stat_export   = "native export";
        i18n.es.land_stat_export   = "exportación nativa";
        i18n.zh.land_stat_export   = "原生导出";

        i18n.it.land_stat_pwa      = "installabile su mobile";
        i18n.en.land_stat_pwa      = "installable on mobile";
        i18n.es.land_stat_pwa      = "instalable en móvil";
        i18n.zh.land_stat_pwa      = "可安装到手机";

        i18n.it.land_feat_sup      = "sezioni disponibili";
        i18n.en.land_feat_sup      = "available sections";
        i18n.es.land_feat_sup      = "secciones disponibles";
        i18n.zh.land_feat_sup      = "可用功能";

        i18n.it.land_feat_title    = "Tutto quello che ti serve, in un'unica app";
        i18n.en.land_feat_title    = "Everything you need, in one app";
        i18n.es.land_feat_title    = "Todo lo que necesitas, en una sola app";
        i18n.zh.land_feat_title    = "一切所需，尽在一处";

        i18n.it.land_f1_step       = "Passo 1";
        i18n.en.land_f1_step       = "Step 1";
        i18n.es.land_f1_step       = "Paso 1";
        i18n.zh.land_f1_step       = "第1步";

        i18n.it.land_f1_name       = "Meteo Tattico";
        i18n.en.land_f1_name       = "Tactical Weather";
        i18n.es.land_f1_name       = "Meteorología Táctica";
        i18n.zh.land_f1_name       = "战术天气";

        i18n.it.land_f1_desc       = "Nuvole, jet stream, umidità e mappa LP con Bortle autorilevato";
        i18n.en.land_f1_desc       = "Clouds, jet stream, humidity and light pollution map with auto-detected Bortle";
        i18n.es.land_f1_desc       = "Nubes, corriente en chorro, humedad y mapa LP con Bortle autodetectado";
        i18n.zh.land_f1_desc       = "云量、急流、湿度和光污染地图，自动检测博特尔指数";

        i18n.it.land_f2_step       = "Passo 2";
        i18n.en.land_f2_step       = "Step 2";
        i18n.es.land_f2_step       = "Paso 2";
        i18n.zh.land_f2_step       = "第2步";

        i18n.it.land_f2_name       = "Planetario Ibrido";
        i18n.en.land_f2_name       = "Hybrid Planetarium";
        i18n.es.land_f2_name       = "Planetario Híbrido";
        i18n.zh.land_f2_name       = "混合星历";

        i18n.it.land_f2_desc       = "90 DSO interni + ricerca SIMBAD su qualsiasi oggetto del cielo";
        i18n.en.land_f2_desc       = "90 built-in DSOs + SIMBAD search for any sky object";
        i18n.es.land_f2_desc       = "90 DSO integrados + búsqueda SIMBAD para cualquier objeto del cielo";
        i18n.zh.land_f2_desc       = "90个内置深空天体 + SIMBAD搜索任意天体";

        i18n.it.land_f3_step       = "Passi 3–4";
        i18n.en.land_f3_step       = "Steps 3–4";
        i18n.es.land_f3_step       = "Pasos 3–4";
        i18n.zh.land_f3_step       = "第3–4步";

        i18n.it.land_f3_name       = "Simulatore FOV";
        i18n.en.land_f3_name       = "FOV Simulator";
        i18n.es.land_f3_name       = "Simulador FOV";
        i18n.zh.land_f3_name       = "视场模拟器";

        i18n.it.land_f3_desc       = "Inquadra su DSS reale, imposta il setup e verifica il campionamento";
        i18n.en.land_f3_desc       = "Frame on real DSS imagery, configure your setup and check sampling";
        i18n.es.land_f3_desc       = "Encuadra en imágenes DSS reales, configura el setup y verifica el muestreo";
        i18n.zh.land_f3_desc       = "在真实DSS图像上构图，配置设备并检查采样";

        i18n.it.land_fhz_name      = "Creazione Orizzonte";
        i18n.en.land_fhz_name      = "Horizon Creator";
        i18n.es.land_fhz_name      = "Creación de Horizonte";
        i18n.zh.land_fhz_name      = "地平线创建";

        i18n.it.land_fhz_desc      = "Plugin interno di generazione del tuo orizzonte da una foto panoramica. Il file è pronto per N.I.N.A. (.hrz) e Stellarium — e si integra direttamente nel grafico FOV dell'app.";
        i18n.en.land_fhz_desc      = "Built-in plugin to generate your horizon from a panoramic photo. The file is ready for N.I.N.A. (.hrz) and Stellarium — and integrates directly into the app FOV chart.";
        i18n.es.land_fhz_desc      = "Plugin interno para generar tu horizonte desde una foto panorámica. El archivo está listo para N.I.N.A. (.hrz) y Stellarium — y se integra directamente en el gráfico FOV de la app.";
        i18n.zh.land_fhz_desc      = "内置插件，从全景照片生成地平线。文件可直接用于 N.I.N.A.（.hrz）和 Stellarium，并集成到应用的 FOV 图表中。";

        i18n.it.land_f4_step       = "Passo 5";
        i18n.en.land_f4_step       = "Step 5";
        i18n.es.land_f4_step       = "Paso 5";
        i18n.zh.land_f4_step       = "第5步";

        i18n.it.land_f4_name       = "Pianificazione";
        i18n.en.land_f4_name       = "Planning";
        i18n.es.land_f4_name       = "Planificación";
        i18n.zh.land_f4_name       = "规划";

        i18n.it.land_f4_desc       = "Modalità Smart con guida automatica su pose e filtri in base al soggetto e al seeing, o modalità PRO per il controllo totale su ogni canale, HDR e tempi.";
        i18n.en.land_f4_desc       = "Smart mode with automatic guidance on exposures and filters based on target and seeing, or PRO mode for full control over each channel, HDR and times.";
        i18n.es.land_f4_desc       = "Modo Smart con guía automática sobre poses y filtros según el objetivo y el seeing, o modo PRO para control total sobre cada canal, HDR y tiempos.";
        i18n.zh.land_f4_desc       = "Smart 模式根据目标和视宁度自动指导曝光和滤镜选择，或 PRO 模式完全控制每个通道、HDR 和曝光时间。";

        i18n.it.land_f5_step       = "Passo 5 PRO";
        i18n.en.land_f5_step       = "Step 5 PRO";
        i18n.es.land_f5_step       = "Paso 5 PRO";
        i18n.zh.land_f5_step       = "第5步 PRO";

        i18n.it.land_f5_name       = "Pianificazione PRO";
        i18n.en.land_f5_name       = "PRO Planning";
        i18n.es.land_f5_name       = "Planificación PRO";
        i18n.zh.land_f5_name       = "PRO规划";

        i18n.it.land_f5_desc       = "Controllo totale su pose, filtri, HDR e tempi per ogni canale";
        i18n.en.land_f5_desc       = "Full control over frames, filters, HDR and times for each channel";
        i18n.es.land_f5_desc       = "Control total sobre poses, filtros, HDR y tiempos por cada canal";
        i18n.zh.land_f5_desc       = "完全控制每个通道的帧数、滤镜、HDR和曝光时间";

        i18n.it.land_f6_step       = "Passo 6";
        i18n.en.land_f6_step       = "Step 6";
        i18n.es.land_f6_step       = "Paso 6";
        i18n.zh.land_f6_step       = "第6步";

        i18n.it.land_f6_name       = "Esportazione";
        i18n.en.land_f6_name       = "Export";
        i18n.es.land_f6_name       = "Exportación";
        i18n.zh.land_f6_name       = "导出";

        i18n.it.land_f6_desc       = "Sequenza N.I.N.A., report HTML e coordinate AsiAir";
        i18n.en.land_f6_desc       = "N.I.N.A. sequence, HTML report and AsiAir coordinates";
        i18n.es.land_f6_desc       = "Secuencia N.I.N.A., informe HTML y coordenadas AsiAir";
        i18n.zh.land_f6_desc       = "N.I.N.A.序列、HTML报告和AsiAir坐标";

        i18n.it.land_privacy       = "Nessun cookie. Conteggio visite anonimo. I tuoi dati restano salvati localmente sul tuo dispositivo.";
        i18n.en.land_privacy       = "No cookies. Anonymous visit counting. Your data stays saved locally on your device.";
        i18n.es.land_privacy       = "Sin cookies. Recuento de visitas anónimo. Tus datos se guardan localmente en tu dispositivo.";
        i18n.zh.land_privacy       = "无 Cookie。匿名访问计数。您的数据仅保存在您的设备本地。";

        i18n.it.land_contact       = "Contattaci";
        i18n.en.land_contact       = "Contact us";
        i18n.es.land_contact       = "Contáctanos";
        i18n.zh.land_contact       = "联系我们";

        // ── Form contatti ─────────────────────────────────────────────────────
        i18n.it.contact_email_label  = "La tua email";
        i18n.en.contact_email_label  = "Your email";
        i18n.es.contact_email_label  = "Tu email";
        i18n.zh.contact_email_label  = "您的邮箱";

        i18n.it.contact_subject_label = "Oggetto";
        i18n.en.contact_subject_label = "Subject";
        i18n.es.contact_subject_label = "Asunto";
        i18n.zh.contact_subject_label = "主题";

        i18n.it.contact_subject_ph   = "Oggetto del messaggio";
        i18n.en.contact_subject_ph   = "Message subject";
        i18n.es.contact_subject_ph   = "Asunto del mensaje";
        i18n.zh.contact_subject_ph   = "消息主题";

        i18n.it.contact_message_label = "Messaggio";
        i18n.en.contact_message_label = "Message";
        i18n.es.contact_message_label = "Mensaje";
        i18n.zh.contact_message_label = "消息";

        i18n.it.contact_message_ph   = "Scrivi qui il tuo messaggio...";
        i18n.en.contact_message_ph   = "Write your message here...";
        i18n.es.contact_message_ph   = "Escribe tu mensaje aquí...";
        i18n.zh.contact_message_ph   = "在此输入您的消息...";

        i18n.it.contact_info         = "Cliccando <b>Invia</b> si aprirà il tuo client email con il messaggio precompilato.";
        i18n.en.contact_info         = "Clicking <b>Send</b> will open your email client with the pre-filled message.";
        i18n.es.contact_info         = "Al hacer clic en <b>Enviar</b> se abrirá tu cliente de email con el mensaje prellenado.";
        i18n.zh.contact_info         = "点击<b>发送</b>将打开您的邮件客户端并预填消息。";

        i18n.it.contact_privacy      = "Non vengono inviati dati a server esterni.";
        i18n.en.contact_privacy      = "No data is sent to external servers.";
        i18n.es.contact_privacy      = "No se envían datos a servidores externos.";
        i18n.zh.contact_privacy      = "不向外部服务器发送任何数据。";

        i18n.it.contact_cancel       = "Annulla";
        i18n.en.contact_cancel       = "Cancel";
        i18n.es.contact_cancel       = "Cancelar";
        i18n.zh.contact_cancel       = "取消";

        i18n.it.contact_send         = "Invia";
        i18n.en.contact_send         = "Send";
        i18n.es.contact_send         = "Enviar";
        i18n.zh.contact_send         = "发送";

        i18n.it.land_visits = "Visite totali:";
        i18n.en.land_visits = "Total visits:";
        i18n.es.land_visits = "Visitas totales:";
        i18n.zh.land_visits = "总访问量:";

        // ── Modalità Base (Lite) — dropdown navbar ────────────────────────
        i18n.it.mode_base     = "Base";     i18n.en.mode_base     = "Base";     i18n.es.mode_base     = "Base";     i18n.zh.mode_base     = "基础";
        i18n.it.mode_advanced = "Avanzato"; i18n.en.mode_advanced = "Advanced"; i18n.es.mode_advanced = "Avanzado"; i18n.zh.mode_advanced = "高级";

        i18n.it.onboarding_here = "qui puoi cambiare";
        i18n.en.onboarding_here = "change here";
        i18n.es.onboarding_here = "cambia aquí";
        i18n.zh.onboarding_here = "在此切换";
        i18n.it.onboarding_confirm_text = "Puoi cambiare modalità in qualsiasi momento usando il pulsante qui sopra.";
        i18n.en.onboarding_confirm_text = "You can switch mode at any time using the button above.";
        i18n.es.onboarding_confirm_text = "Puedes cambiar el modo en cualquier momento usando el botón de arriba.";
        i18n.zh.onboarding_confirm_text = "您可以随时使用上方按钮切换模式。";

        // ── Modal onboarding modalità ─────────────────────────────────────────
        i18n.it.onboarding_how        = "Come vuoi usare AstroDashboard PRO?";
        i18n.en.onboarding_how        = "How do you want to use AstroDashboard PRO?";
        i18n.es.onboarding_how        = "¿Cómo quieres usar AstroDashboard PRO?";
        i18n.zh.onboarding_how        = "您想如何使用 AstroDashboard PRO？";

        i18n.it.onboarding_choose     = "Scegli la modalità — potrai cambiarla in qualsiasi momento.";
        i18n.en.onboarding_choose     = "Choose your mode — you can change it at any time.";
        i18n.es.onboarding_choose     = "Elige el modo — puedes cambiarlo en cualquier momento.";
        i18n.zh.onboarding_choose     = "选择模式——您可以随时更改。";

        i18n.it.onboarding_recommended = "CONSIGLIATA";
        i18n.en.onboarding_recommended = "RECOMMENDED";
        i18n.es.onboarding_recommended = "RECOMENDADA";
        i18n.zh.onboarding_recommended = "推荐";

        i18n.it.onboarding_base_desc  = "Calcolo automatico delle pose, solo camera a colori. Sequenza N.I.N.A. pronta in un click — senza configurazioni complesse.";
        i18n.en.onboarding_base_desc  = "Automatic exposure calculation, color camera only. Ready-to-use N.I.N.A. sequence in one click — no complex settings.";
        i18n.es.onboarding_base_desc  = "Cálculo automático de poses, solo cámara color. Secuencia N.I.N.A. lista en un click — sin configuraciones complejas.";
        i18n.zh.onboarding_base_desc  = "自动曝光计算，仅限彩色相机。一键生成 N.I.N.A. 序列——无需复杂设置。";

        i18n.it.onboarding_adv_desc   = "Controllo completo su filtri, autofocus, dither, HDR e sequenze multi-notte. Per chi conosce già il workflow.";
        i18n.en.onboarding_adv_desc   = "Full control over filters, autofocus, dither, HDR and multi-night sequences. For experienced users.";
        i18n.es.onboarding_adv_desc   = "Control total sobre filtros, autofocus, dither, HDR y secuencias multi-noche. Para usuarios con experiencia.";
        i18n.zh.onboarding_adv_desc   = "全面控制滤镜、自动对焦、抖动、HDR 和多夜序列。适合有经验的用户。";

        i18n.it.onboarding_start      = "Inizia →";
        i18n.en.onboarding_start      = "Start →";
        i18n.es.onboarding_start      = "Empezar →";
        i18n.zh.onboarding_start      = "开始 →";

        i18n.it.onboarding_continue   = "Continua →";
        i18n.en.onboarding_continue   = "Continue →";
        i18n.es.onboarding_continue   = "Continuar →";
        i18n.zh.onboarding_continue   = "继续 →";

        i18n.it.onboarding_activated  = "attivata";
        i18n.en.onboarding_activated  = "activated";
        i18n.es.onboarding_activated  = "activado";
        i18n.zh.onboarding_activated  = "已启用";

        i18n.it.onboarding_got_it     = "Ho capito";
        i18n.en.onboarding_got_it     = "Got it";
        i18n.es.onboarding_got_it     = "Entendido";
        i18n.zh.onboarding_got_it     = "明白了";

        // ── Pulsante supporto PayPal ──────────────────────────────────────────
        i18n.it.support_btn           = "Supporta il progetto";
        i18n.en.support_btn           = "Support the project";
        i18n.es.support_btn           = "Apoya el proyecto";
        i18n.zh.support_btn           = "支持项目";

        // ── Testi modal onboarding ────────────────────────────────────
        i18n.it.onboarding_how        = "Come vuoi usare AstroDashboard PRO?";
        i18n.en.onboarding_how        = "How do you want to use AstroDashboard PRO?";
        i18n.es.onboarding_how        = "¿Cómo quieres usar AstroDashboard PRO?";
        i18n.zh.onboarding_how        = "您想如何使用 AstroDashboard PRO？";

        i18n.it.onboarding_choose     = "Scegli la modalità — potrai cambiarla in qualsiasi momento.";
        i18n.en.onboarding_choose     = "Choose your mode — you can change it at any time.";
        i18n.es.onboarding_choose     = "Elige el modo — podrás cambiarlo en cualquier momento.";
        i18n.zh.onboarding_choose     = "选择模式 — 您可以随时更改。";

        i18n.it.onboarding_recommended = "CONSIGLIATA";
        i18n.en.onboarding_recommended = "RECOMMENDED";
        i18n.es.onboarding_recommended = "RECOMENDADA";
        i18n.zh.onboarding_recommended = "推荐";

        i18n.it.onboarding_base_desc  = "Calcolo automatico delle pose, solo camera a colori. Sequenza N.I.N.A. pronta in un click — senza configurazioni complesse.";
        i18n.en.onboarding_base_desc  = "Automatic exposure calculation, color camera only. Ready-to-use N.I.N.A. sequence in one click — no complex settings.";
        i18n.es.onboarding_base_desc  = "Cálculo automático de poses, solo cámara en color. Secuencia N.I.N.A. lista en un clic — sin configuraciones complejas.";
        i18n.zh.onboarding_base_desc  = "自动曝光计算，仅支持彩色相机。一键生成 N.I.N.A. 序列——无需复杂设置。";

        i18n.it.onboarding_adv_desc   = "Controllo completo su filtri, autofocus, dither, HDR e sequenze multi-notte. Per chi conosce già il workflow.";
        i18n.en.onboarding_adv_desc   = "Full control over filters, autofocus, dither, HDR and multi-night sequences. For experienced users.";
        i18n.es.onboarding_adv_desc   = "Control total sobre filtros, autofocus, dither, HDR y secuencias multinoche. Para usuarios con experiencia.";
        i18n.zh.onboarding_adv_desc   = "完全控制滤镜、自动对焦、抖动、HDR 和多夜序列。适合有经验的用户。";

        i18n.it.onboarding_start      = "Inizia →";
        i18n.en.onboarding_start      = "Start →";
        i18n.es.onboarding_start      = "Empezar →";
        i18n.zh.onboarding_start      = "开始 →";

        i18n.it.onboarding_continue   = "Continua →";
        i18n.en.onboarding_continue   = "Continue →";
        i18n.es.onboarding_continue   = "Continuar →";
        i18n.zh.onboarding_continue   = "继续 →";

        i18n.it.onboarding_activated  = "Modalità {mode} attivata";
        i18n.en.onboarding_activated  = "{mode} Mode activated";
        i18n.es.onboarding_activated  = "Modo {mode} activado";
        i18n.zh.onboarding_activated  = "{mode} 模式已激活";

        i18n.it.onboarding_got_it     = "Ho capito";
        i18n.en.onboarding_got_it     = "Got it";
        i18n.es.onboarding_got_it     = "Entendido";
        i18n.zh.onboarding_got_it     = "明白了";

        // ── Pulsante supporto ─────────────────────────────────────────
        i18n.it.support_btn           = "Supporta il progetto";
        i18n.en.support_btn           = "Support the project";
        i18n.es.support_btn           = "Apoya el proyecto";
        i18n.zh.support_btn           = "支持项目";

        // ── Card Lite nella landing page ──────────────────────────────────
        i18n.it.land_flit_step = "Per i neofiti";
        i18n.en.land_flit_step = "For beginners";
        i18n.es.land_flit_step = "Para principiantes";
        i18n.zh.land_flit_step = "适合初学者";

        i18n.it.land_flit_name = "Modalità Base";
        i18n.en.land_flit_name = "Base Mode";
        i18n.es.land_flit_name = "Modo Base";
        i18n.zh.land_flit_name = "基础模式";

        i18n.it.land_flit_desc = "Setup guidato per chi inizia: meteo semplificato, calcolo automatico delle pose e sequenza N.I.N.A. pronta all'uso — senza configurazioni complesse.";
        i18n.en.land_flit_desc = "Guided setup for beginners: simplified weather, automatic exposure calculation and a ready-to-use N.I.N.A. sequence — no complex settings.";
        i18n.es.land_flit_desc = "Configuracion guiada para principiantes: meteorologia simplificada, calculo automatico de poses y secuencia N.I.N.A. lista para usar.";
        i18n.zh.land_flit_desc = "面向初学者的引导设置：简化天气、自动曝光计算和即用型 N.I.N.A. 序列——无需复杂配置。";

        // ── Card Base landing — testo descrittivo ─────────────────────────────
        i18n.it.land_flit_body = "Modalità base/avanzata: scegli il tuo livello di utilizzo in base alla tua esperienza. Puoi modificare in qualsiasi momento la modalità. Se è la prima volta per te inizia con la versione base.";
        i18n.en.land_flit_body = "Basic/advanced mode: choose your level of use based on your experience. You can change mode at any time. If it's your first time, start with the basic version.";
        i18n.es.land_flit_body = "Modo básico/avanzado: elige tu nivel de uso según tu experiencia. Puedes cambiar el modo en cualquier momento. Si es tu primera vez, empieza con la versión básica.";
        i18n.zh.land_flit_body = "基础/高级模式：根据您的经验选择使用级别。您可以随时更改模式。如果是第一次使用，请从基础版本开始。";

        // ── Tooltip barra temporale Lite ──────────────────────────────────────
        i18n.it.lite_window   = "Finestra";    i18n.en.lite_window   = "Window";      i18n.es.lite_window   = "Ventana";      i18n.zh.lite_window   = "时间窗口";
        i18n.it.clouds_unified = "Nuvole";     i18n.en.clouds_unified = "Clouds";     i18n.es.clouds_unified = "Nubes";       i18n.zh.clouds_unified = "云";
        i18n.it.lite_acq      = "Acquisizione"; i18n.en.lite_acq      = "Acquisition"; i18n.es.lite_acq      = "Adquisición";  i18n.zh.lite_acq      = "采集";
        i18n.it.lite_residual = "Residuo";     i18n.en.lite_residual = "Remaining";   i18n.es.lite_residual = "Restante";     i18n.zh.lite_residual = "剩余";
        i18n.it.lite_overflow = "Sforamento";  i18n.en.lite_overflow = "Overflow";    i18n.es.lite_overflow = "Excedido";     i18n.zh.lite_overflow = "超时";

        i18n.it.nav_home    = "Home";    i18n.en.nav_home    = "Home";    i18n.es.nav_home    = "Inicio";   i18n.zh.nav_home    = "首页";
        i18n.it.nav_weather = "Meteo";   i18n.en.nav_weather = "Weather"; i18n.es.nav_weather = "Meteo";    i18n.zh.nav_weather = "天气";
        i18n.it.nav_smart   = "Smart";   i18n.en.nav_smart   = "Smart";   i18n.es.nav_smart   = "Smart";    i18n.zh.nav_smart   = "智能";
        i18n.it.nav_pro     = "PRO";     i18n.en.nav_pro     = "PRO";     i18n.es.nav_pro     = "PRO";      i18n.zh.nav_pro     = "PRO";

        // ── Changelog v6.0 ──
        i18n.it.cl1_title = "Nuova landing page";
        i18n.en.cl1_title = "New landing page";
        i18n.es.cl1_title = "Nueva página de inicio";
        i18n.zh.cl1_title = "全新主页";

        i18n.it.cl1_desc = "Pagina di benvenuto con anteprima live della finestra notturna e della sequenza ottimale. Navigazione diretta a Meteo, Smart e PRO.";
        i18n.en.cl1_desc = "Welcome page with live preview of the night window and optimal sequence. Direct navigation to Weather, Smart and PRO.";
        i18n.es.cl1_desc = "Página de bienvenida con vista previa en vivo de la ventana nocturna y la secuencia óptima. Navegación directa a Meteo, Smart y PRO.";
        i18n.zh.cl1_desc = "欢迎页面，实时预览夜间窗口和最优序列，直接导航至天气、Smart和PRO。";

        i18n.it.cl2_title = "Calcolatori Smart e PRO unificati";
        i18n.en.cl2_title = "Unified Smart and PRO calculators";
        i18n.es.cl2_title = "Calculadoras Smart y PRO unificadas";
        i18n.zh.cl2_title = "Smart与PRO计算器统一";

        i18n.it.cl2_desc = "Toggle Smart/PRO in un'unica vista: nessuna sincronizzazione manuale, tutti i parametri condivisi in tempo reale.";
        i18n.en.cl2_desc = "Smart/PRO toggle in a single view: no manual sync, all parameters shared in real time.";
        i18n.es.cl2_desc = "Toggle Smart/PRO en una sola vista: sin sincronización manual, todos los parámetros compartidos en tiempo real.";
        i18n.zh.cl2_desc = "Smart/PRO切换在单一视图中：无需手动同步，所有参数实时共享。";

        i18n.it.cl3_title = "Navbar responsive per mobile";
        i18n.en.cl3_title = "Responsive navbar for mobile";
        i18n.es.cl3_title = "Barra de navegación responsive para móvil";
        i18n.zh.cl3_title = "移动端响应式导航栏";

        i18n.it.cl3_desc = "Logo e bandiere lingua su prima riga, link di navigazione su seconda riga. Nessuno scroll orizzontale su smartphone.";
        i18n.en.cl3_desc = "Logo and language flags on first row, navigation links on second row. No horizontal scroll on smartphones.";
        i18n.es.cl3_desc = "Logo y banderas de idioma en primera fila, enlaces de navegación en segunda. Sin scroll horizontal en smartphones.";
        i18n.zh.cl3_desc = "徽标和语言旗帜在第一行，导航链接在第二行。智能手机上无横向滚动。";

        i18n.it.cl4_title = "Toast notification al posto dei popup Chrome";
        i18n.en.cl4_title = "Toast notifications instead of Chrome popups";
        i18n.es.cl4_title = "Notificaciones toast en lugar de popups de Chrome";
        i18n.zh.cl4_title = "Toast通知替代Chrome弹窗";

        i18n.it.cl4_desc = "Tutti i warning e avvisi appaiono come toast in-app (gold/rosso/verde) coerenti con il dark theme, senza interruzioni.";
        i18n.en.cl4_desc = "All warnings and alerts appear as in-app toasts (gold/red/green) consistent with the dark theme, without interruptions.";
        i18n.es.cl4_desc = "Todos los avisos aparecen como toasts en la app (oro/rojo/verde) coherentes con el tema oscuro, sin interrupciones.";
        i18n.zh.cl4_desc = "所有警告和提示以应用内toast形式显示（金/红/绿），与暗色主题一致，不打断操作。";

        i18n.it.cl5_title = "Ripristino automatico sezione al reload";
        i18n.en.cl5_title = "Automatic section restore on reload";
        i18n.es.cl5_title = "Restauración automática de sección al recargar";
        i18n.zh.cl5_title = "重新加载时自动恢复当前页面";

        i18n.it.cl5_desc = "Aggiornando la pagina si ritorna alla sezione dove si stava lavorando (Meteo, Smart o PRO), non alla home.";
        i18n.en.cl5_desc = "Refreshing the page returns you to the section you were working in (Weather, Smart or PRO), not the home.";
        i18n.es.cl5_desc = "Al recargar la página, vuelves a la sección donde estabas trabajando (Meteo, Smart o PRO), no al inicio.";
        i18n.zh.cl5_desc = "刷新页面后，返回到您正在工作的部分（天气、Smart或PRO），而不是首页。";

        i18n.it.cl6_title = "Auto Smart per multinotte";
        i18n.en.cl6_title = "Auto Smart for multi-night";
        i18n.es.cl6_title = "Auto Smart para multinoche";
        i18n.zh.cl6_title = "多夜拍摄自动Smart";

        i18n.it.cl6_desc = "Pulsante ✨ Auto Smart in ogni notte della pianificazione multinotte: calcola le pose ottimali per quella specifica finestra oraria.";
        i18n.en.cl6_desc = "✨ Auto Smart button in each multi-night session: calculates optimal exposures for that specific time window.";
        i18n.es.cl6_desc = "Botón ✨ Auto Smart en cada noche de la planificación multinoche: calcula las poses óptimas para esa ventana horaria.";
        i18n.zh.cl6_desc = "每个多夜计划中的✨Auto Smart按钮：针对该特定时间窗口计算最优曝光。";

        i18n.it.cl7_title = "Privacy by design";
        i18n.en.cl7_title = "Privacy by design";
        i18n.es.cl7_title = "Privacidad por diseño";
        i18n.zh.cl7_title = "隐私设计";

        i18n.it.cl7_desc = "Nessun dato inviato a terzi. Tutto salvato localmente. Info visibili nel footer della home.";
        i18n.en.cl7_desc = "No data sent to third parties. Everything saved locally. Info visible in the home footer.";
        i18n.es.cl7_desc = "Ningún dato enviado a terceros. Todo guardado localmente. Información visible en el pie de página.";
        i18n.zh.cl7_desc = "不向第三方发送任何数据。所有内容本地保存。信息在主页页脚可见。";

        i18n.it.cl0_title = "Nuova veste grafica — redesign completo";
        i18n.en.cl0_title = "New visual design — full redesign";
        i18n.es.cl0_title = "Nuevo diseño visual — rediseño completo";
        i18n.zh.cl0_title = "全新视觉设计";

        i18n.it.cl0_desc = "Dark theme raffinato, icone coerenti, navbar sticky con bandiere lingua, layout ottimizzato per desktop e mobile. L'app ora inizia con una landing page.";
        i18n.en.cl0_desc = "Refined dark theme, consistent icons, sticky navbar with language flags, optimized layout for desktop and mobile. The app now starts with a landing page.";
        i18n.es.cl0_desc = "Tema oscuro refinado, iconos coherentes, barra de navegación sticky con banderas de idioma, diseño optimizado para escritorio y móvil. La app ahora inicia con una landing page.";
        i18n.zh.cl0_desc = "精致暗色主题、统一图标、带语言旗帜的固定导航栏、桌面与移动端优化布局。应用现在以欢迎页开始。";

        // ── Changelog v6.1 ───────────────────────────────────────────────
        i18n.it.cl_v61_af_title = "Autofocus NINA \u2014 struttura corretta";
        i18n.en.cl_v61_af_title = "NINA Autofocus \u2014 correct structure";
        i18n.es.cl_v61_af_title = "Autofocus NINA \u2014 estructura correcta";
        i18n.zh.cl_v61_af_title = "NINA\u81ea\u52a8\u5bf9\u7126 \u2014 \u6b63\u786e\u7ed3\u6784";

        i18n.it.cl_v61_af_desc = "JSON per N.I.N.A. ora genera autofocus corretto in tutte e tre le modalit\u00e0: RunAutofocus prima dell'autoguida, trigger AfterFilterChange/Time/Temp sul container imaging.";
        i18n.en.cl_v61_af_desc = "JSON export for N.I.N.A. now generates correct autofocus in all three modes: RunAutofocus before guiding, AfterFilterChange/Time/Temp triggers on the imaging container.";
        i18n.es.cl_v61_af_desc = "JSON para N.I.N.A. ahora genera autofocus correcto en los tres modos: RunAutofocus antes del guiado, triggers AfterFilterChange/Time/Temp en el contenedor de imaging.";
        i18n.zh.cl_v61_af_desc = "N.I.N.A.\u7684JSON\u5bfc\u51fa\u73b0\u5728\u5728\u6240\u6709\u4e09\u79cd\u6a21\u5f0f\u4e0b\u751f\u6210\u6b63\u786e\u7684\u81ea\u52a8\u5bf9\u7126\u5e8f\u5217\u3002";

        i18n.it.cl_v61_loop_title = "LoopCondition nel JSON NINA (Smart)";
        i18n.en.cl_v61_loop_title = "LoopCondition in NINA JSON (Smart)";
        i18n.es.cl_v61_loop_title = "LoopCondition en JSON NINA (Smart)";
        i18n.zh.cl_v61_loop_title = "NINA JSON\u4e2d\u7684LoopCondition\uff08Smart\u6a21\u5f0f\uff09";

        i18n.it.cl_v61_loop_desc = "Smart non aggiungeva LoopCondition nel container filtro \u2014 NINA non ripeteva le pose. Ora allineata a PRO e Multinotte.";
        i18n.en.cl_v61_loop_desc = "Smart was missing LoopCondition in the filter container \u2014 NINA did not repeat frames. Now aligned with PRO and Multi-night.";
        i18n.es.cl_v61_loop_desc = "Smart no a\u00f1ad\u00eda LoopCondition \u2014 NINA no repet\u00eda las poses. Ahora alineado con PRO y Multinoche.";
        i18n.zh.cl_v61_loop_desc = "Smart\u6a21\u5f0f\u7f3a\u5c11LoopCondition\uff0cNINA\u672a\u80fd\u91cd\u590d\u62cd\u6444\u3002\u73b0\u5df2\u4e0ePRO\u548c\u591a\u591c\u6a21\u5f0f\u4fdd\u6301\u4e00\u81f4\u3002";

        i18n.it.cl_v61_sensor_title = "Selettore sensore spostato in Smart";
        i18n.en.cl_v61_sensor_title = "Sensor selector moved to Smart";
        i18n.es.cl_v61_sensor_title = "Selector de sensor movido a Smart";
        i18n.zh.cl_v61_sensor_title = "\u4f20\u611f\u5668\u9009\u62e9\u5668\u79fb\u81f3Smart\u6a21\u5f0f";

        i18n.it.cl_v61_sensor_desc = "Color/Mono non compariva in PRO. In Smart \u00e8 ora nell'header Impostazione Sequenza, a sinistra di Reset Filtri.";
        i18n.en.cl_v61_sensor_desc = "Color/Mono was not visible in PRO mode. In Smart it is now in the Sequence Setup header, left of Reset Filters.";
        i18n.es.cl_v61_sensor_desc = "Color/Mono no aparec\u00eda en PRO. En Smart ahora est\u00e1 en el encabezado Configuraci\u00f3n de Secuencia, a la izquierda de Restablecer Filtros.";
        i18n.zh.cl_v61_sensor_desc = "Color/Mono\u5728PRO\u6a21\u5f0f\u4e0b\u4e0d\u53ef\u89c1\u3002\u5728Smart\u6a21\u5f0f\u4e2d\uff0c\u5b83\u73b0\u5728\u4f4d\u4e8e\u5e8f\u5217\u8bbe\u7f6e\u6807\u9898\u680f\uff0c\u5728\u91cd\u7f6e\u6ee4\u955c\u6309\u9215\u7684\u5de6\u4fa7\u3002";

        i18n.it.cl_v61_gain_title = "Sync gain/offset per gruppo filtri";
        i18n.en.cl_v61_gain_title = "Gain/offset sync per filter group";
        i18n.es.cl_v61_gain_title = "Sincronizaci\u00f3n gain/offset por grupo";
        i18n.zh.cl_v61_gain_title = "\u6309\u6ee4\u955c\u7ec4\u540c\u6b65\u589e\u76ca/\u504f\u7f6e";

        i18n.it.cl_v61_gain_desc = "Modificare gain o offset su un filtro LRGB aggiorna tutto il gruppo. Stessa logica per HOS. Smart e PRO indipendenti.";
        i18n.en.cl_v61_gain_desc = "Changing gain or offset on one LRGB filter updates the whole group. Same for HOS. Smart and PRO remain independent.";
        i18n.es.cl_v61_gain_desc = "Cambiar gain u offset en un filtro LRGB actualiza todo el grupo. Lo mismo para HOS. Smart y PRO permanecen independientes.";
        i18n.zh.cl_v61_gain_desc = "\u66f4\u6539LRGB\u7ec4\u4e2d\u4efb\u4e00\u6ee4\u955c\u7684\u589e\u76ca\u6216\u504f\u7f6e\u5c06\u66f4\u65b0\u6574\u7ec4\u3002HOS\u540c\u7406\u3002Smart\u548cPRO\u4fdd\u6301\u72ec\u7acb\u3002";

        i18n.it.cl_v61_time_title = "Ora di inizio sessione adattiva";
        i18n.en.cl_v61_time_title = "Adaptive session start time";
        i18n.es.cl_v61_time_title = "Hora de inicio adaptativa";
        i18n.zh.cl_v61_time_title = "\u81ea\u9002\u5e94\u4f1a\u8bdd\u5f00\u59cb\u65f6\u95f4";

        i18n.it.cl_v61_time_desc = "Se l'ora calcolata \u00e8 gi\u00e0 passata, l'inizio sessione diventa l'ora attuale. Nel multinotte vale solo per la notte corrente.";
        i18n.en.cl_v61_time_desc = "If the calculated start time has already passed, the session start is set to the current time. In multi-night, this applies only to tonight.";
        i18n.es.cl_v61_time_desc = "Si la hora de inicio calculada ya pas\u00f3, el inicio se establece en la hora actual. En multinoche, solo aplica a la noche actual.";
        i18n.zh.cl_v61_time_desc = "\u5982\u679c\u8ba1\u7b97\u7684\u5f00\u59cb\u65f6\u95f4\u5df2\u8fc7\uff0c\u5c06\u4f7f\u7528\u5f53\u524d\u65f6\u95f4\u3002\u591a\u591c\u6a21\u5f0f\u4e0b\u4ec5\u9002\u7528\u4e8e\u5f53\u665a\u3002";

        i18n.it.cl_v61_reset_title = "Pulsanti Reset tradotti";
        i18n.en.cl_v61_reset_title = "Reset buttons translated";
        i18n.es.cl_v61_reset_title = "Botones Reset traducidos";
        i18n.zh.cl_v61_reset_title = "\u91cd\u7f6e\u6309\u9215\u5df2\u7ffb\u8bd1";

        i18n.it.cl_v61_reset_desc = "Reset Generale e Reset Filtri mostravano la chiave i18n grezza. Aggiunte traduzioni IT, EN, ES, ZH per etichette, modal e tooltip.";
        i18n.en.cl_v61_reset_desc = "Reset General and Reset Filters showed raw i18n keys. Added translations in IT, EN, ES, ZH for labels, modals, and tooltips.";
        i18n.es.cl_v61_reset_desc = "Reset General y Reset Filtros mostraban claves i18n sin traducir. A\u00f1adidas traducciones IT, EN, ES, ZH para etiquetas, modales y tooltips.";
        i18n.zh.cl_v61_reset_desc = "\u91cd\u7f6e\u6309\u9215\u663e\u793a\u4e86\u539f\u59cbi18n\u952e\u3002\u5df2\u6dfb\u52a0IT\u3001EN\u3001ES\u3001ZH\u7684\u6807\u7b7e\u3001\u6a21\u6001\u6846\u548c\u5de5\u5177\u63d0\u793a\u7ffb\u8bd1\u3002";

        // Reset button labels
        i18n.it.reset_general_btn = "Reset";
        i18n.en.reset_general_btn = "Reset";
        i18n.es.reset_general_btn = "Reset";
        i18n.zh.reset_general_btn = "\u91cd\u7f6e";

        i18n.it.reset_filters_btn = "Reset Filtri";
        i18n.en.reset_filters_btn = "Reset Filters";
        i18n.es.reset_filters_btn = "Reset Filtros";
        i18n.zh.reset_filters_btn = "\u91cd\u7f6e\u6ee4\u955c";

        // Reset modal titles & bodies
        i18n.it.reset_general_modal_title = "Reset Generale";
        i18n.en.reset_general_modal_title = "General Reset";
        i18n.es.reset_general_modal_title = "Reset General";
        i18n.zh.reset_general_modal_title = "\u5168\u9762\u91cd\u7f6e";

        i18n.it.reset_general_modal_body = "Questa operazione cancellerà tutte le preferenze salvate: setup ottico, sensore, pose dei filtri, trigger PRO e posizione GPS. La pagina verrà ricaricata con i valori di fabbrica.";
        i18n.en.reset_general_modal_body = "This will erase all saved preferences: optics, sensor, filter frames, PRO triggers and GPS location. The page will reload with factory defaults.";
        i18n.es.reset_general_modal_body = "Esta operación borrará todas las preferencias guardadas: óptica, sensor, poses de filtros, triggers PRO y posición GPS. La página se recargará con los valores de fábrica.";
        i18n.zh.reset_general_modal_body = "\u6b64\u64cd\u4f5c\u5c06\u6e05\u9664\u6240\u6709\u5df2\u4fdd\u5b58\u7684\u8bbe\u7f6e\uff1a\u5149\u5b66\u8bbe\u7f6e\u3001\u4f20\u611f\u5668\u3001\u6ee4\u955c\u5e27\u3001PRO\u89e6\u53d1\u5668\u548cGPS\u4f4d\u7f6e\u3002\u9875\u9762\u5c06\u6062\u590d\u51fa\u5382\u9ed8\u8ba4\u5c40\u3002";

        i18n.it.reset_filters_modal_title = "Reset Filtri";
        i18n.en.reset_filters_modal_title = "Reset Filters";
        i18n.es.reset_filters_modal_title = "Reset Filtros";
        i18n.zh.reset_filters_modal_title = "\u91cd\u7f6e\u6ee4\u955c";

        i18n.it.reset_filters_modal_body = "Azzera BIN (\u2192 1\u00d71), conteggio pose, esposizione, gain, offset e nomi filtri NINA per tutti i filtri in modalità Smart e PRO. Le impostazioni ottiche e GPS non vengono toccate.";
        i18n.en.reset_filters_modal_body = "Resets BIN (\u2192 1\u00d71), frame count, exposure, gain, offset and NINA filter names for all filters in Smart and PRO mode. Optics and GPS settings are not affected.";
        i18n.es.reset_filters_modal_body = "Restablece BIN (\u2192 1\u00d71), conteo de poses, exposición, gain, offset y nombres de filtros NINA para todos los filtros en modo Smart y PRO. Los ajustes de óptica y GPS no se ven afectados.";
        i18n.zh.reset_filters_modal_body = "\u91cd\u7f6e\u6240\u6709Smart\u548cPRO\u6a21\u5f0f\u4e0b\u6ee4\u955c\u7684BIN(\u21921\u00d71)\u3001\u5e27\u6570\u3001\u66dd\u5149\u3001\u589e\u76ca\u3001\u504f\u7f6e\u548cNINA\u6ee4\u955c\u540d\u79f0\u3002\u5149\u5b66\u548cGPS\u8bbe\u7f6e\u4e0d\u53d7\u5f71\u54cd\u3002";

        // Reset confirm buttons
        i18n.it.reset_general_confirm_btn = "Cancella tutto e ricarica";
        i18n.en.reset_general_confirm_btn = "Clear all and reload";
        i18n.es.reset_general_confirm_btn = "Borrar todo y recargar";
        i18n.zh.reset_general_confirm_btn = "\u5168\u90e8\u6e05\u9664\u5e76\u91cd\u8f7d";

        i18n.it.reset_filters_confirm_btn = "Azzera filtri";
        i18n.en.reset_filters_confirm_btn = "Reset filters";
        i18n.es.reset_filters_confirm_btn = "Restablecer filtros";
        i18n.zh.reset_filters_confirm_btn = "\u91cd\u7f6e\u6ee4\u955c";

        // Reset tooltips
        i18n.it.reset_general_tooltip = "Ripristina tutti i valori di fabbrica";
        i18n.en.reset_general_tooltip = "Restore all factory defaults";
        i18n.es.reset_general_tooltip = "Restaurar todos los valores de fábrica";
        i18n.zh.reset_general_tooltip = "\u6062\u590d\u6240\u6709\u51fa\u5382\u9ed8\u8ba4\u5c40";

        i18n.it.reset_filters_tooltip = "Azzera pose e impostazioni di tutti i filtri";
        i18n.en.reset_filters_tooltip = "Reset frames and settings for all filters";
        i18n.es.reset_filters_tooltip = "Restablecer poses e ajustes de todos los filtros";
        i18n.zh.reset_filters_tooltip = "\u91cd\u7f6e\u6240\u6709\u6ee4\u955c\u7684\u5e27\u6570\u548c\u8bbe\u7f6e";

        // Reset filters done toast
        i18n.it.reset_filters_done = "Reset filtri effettuato";
        i18n.en.reset_filters_done = "Filters reset successfully";
        i18n.es.reset_filters_done = "Filtros restablecidos";
        i18n.zh.reset_filters_done = "\u6ee4\u955c\u5df2\u91cd\u7f6e";

        // Changelog v6.1b items
        i18n.it.cl_v61b_af_title = "Autofocus semplificato — 3 modalità";
        i18n.en.cl_v61b_af_title = "Simplified Autofocus — 3 modes";
        i18n.es.cl_v61b_af_title = "Autofocus simplificado — 3 modos";
        i18n.zh.cl_v61b_af_title = "自动对焦简化 — 3种模式";

        i18n.it.cl_v61b_af_desc = "Rimossi AF ogni N minuti e AF a variazione °C. Le tre modalità attive sono: avvio sequenza, cambio filtro e variazione HFR — N.I.N.A. misura il deterioramento del fuoco in tempo reale e interviene solo quando necessario.";
        i18n.en.cl_v61b_af_desc = "Removed AF every N minutes and AF on °C change. The three active modes are: sequence start, filter change and HFR increase — N.I.N.A. measures focus degradation in real time and triggers only when needed.";
        i18n.es.cl_v61b_af_desc = "Eliminados AF cada N minutos y AF por variación °C. Los tres modos activos son: inicio de secuencia, cambio de filtro e incremento de HFR — N.I.N.A. mide el deterioro del enfoque en tiempo real e interviene solo cuando es necesario.";
        i18n.zh.cl_v61b_af_desc = "移除了每N分钟AF和温度变化AF。三种有效模式为：序列开始、切换滤镜和HFR增大 — N.I.N.A.实时检测对焦恶化并仅在必要时触发。";

        i18n.it.cl_v61b_nina_title = "JSON N.I.N.A. arricchito — struttura completa";
        i18n.en.cl_v61b_nina_title = "Enriched N.I.N.A. JSON — full structure";
        i18n.es.cl_v61b_nina_title = "JSON N.I.N.A. enriquecido — estructura completa";
        i18n.zh.cl_v61b_nina_title = "增强的N.I.N.A. JSON — 完整结构";

        i18n.it.cl_v61b_nina_desc = "Tutti gli export ora includono: UnparkScope, WaitForTime, AboveHorizonCondition (stop sotto 30°), TimeCondition (stop a fine sessione), FilterInfo completo con FlatWizardSettings.";
        i18n.en.cl_v61b_nina_desc = "All exports now include: UnparkScope, WaitForTime, AboveHorizonCondition (stop below 30°), TimeCondition (stop at session end), full FilterInfo with FlatWizardSettings.";
        i18n.es.cl_v61b_nina_desc = "Todas las exportaciones ahora incluyen: UnparkScope, WaitForTime, AboveHorizonCondition (parada bajo 30°), TimeCondition (parada al final de sesión), FilterInfo completo con FlatWizardSettings.";
        i18n.zh.cl_v61b_nina_desc = "所有导出现包含：UnparkScope、WaitForTime、AboveHorizonCondition（低于30°停止）、TimeCondition（会话结束停止）、含FlatWizardSettings的完整FilterInfo。";

        i18n.it.cl_v61b_ui_title = "Interfaccia Smart e PRO unificata";
        i18n.en.cl_v61b_ui_title = "Unified Smart and PRO interface";
        i18n.es.cl_v61b_ui_title = "Interfaz Smart y PRO unificada";
        i18n.zh.cl_v61b_ui_title = "Smart与PRO界面统一";

        i18n.it.cl_v61b_ui_desc = "Stessa intestazione N.I.N.A. in entrambe le modalità. Sezioni rinominate uniformemente: Autofocus, Pre-Flight, Post-Flight. Colori titoli allineati. Manuale aggiornato.";
        i18n.en.cl_v61b_ui_desc = "Same N.I.N.A. header in both modes. Sections uniformly renamed: Autofocus, Pre-Flight, Post-Flight. Title colors aligned. Manual updated.";
        i18n.es.cl_v61b_ui_desc = "Mismo encabezado N.I.N.A. en ambos modos. Secciones renombradas uniformemente: Autofocus, Pre-Flight, Post-Flight. Colores de títulos alineados. Manual actualizado.";
        i18n.zh.cl_v61b_ui_desc = "两种模式使用相同的N.I.N.A.标题。章节统一重命名：Autofocus、Pre-Flight、Post-Flight。标题颜色统一。手册已更新。";

        // Changelog v6.2
        i18n.it.cl_v62_nina_title = "Fix export N.I.N.A. — sequenza funzionante";
        i18n.en.cl_v62_nina_title = "N.I.N.A. export fix — working sequence";
        i18n.es.cl_v62_nina_title = "Fix exportación N.I.N.A. — secuencia funcional";
        i18n.zh.cl_v62_nina_title = "N.I.N.A.导出修复 — 序列正常工作";

        i18n.it.cl_v62_nina_desc = "Riscrittura completa del motore di esportazione JSON per N.I.N.A. Advanced Sequencer. Il file generato ora funziona correttamente: struttura verificata su file reali, ordine degli \$id conforme al deserializzatore .NET, ExposureCount e LoopCondition allineati.";
        i18n.en.cl_v62_nina_desc = "Complete rewrite of the JSON export engine for N.I.N.A. Advanced Sequencer. The generated file now works correctly: structure verified against real files, \$id order compliant with the .NET deserializer, ExposureCount and LoopCondition aligned.";
        i18n.es.cl_v62_nina_desc = "Reescritura completa del motor de exportación JSON para N.I.N.A. Advanced Sequencer. El archivo generado ahora funciona correctamente: estructura verificada con archivos reales, orden de \$id conforme al deserializador .NET, ExposureCount y LoopCondition alineados.";
        i18n.zh.cl_v62_nina_desc = "完全重写N.I.N.A. Advanced Sequencer的JSON导出引擎。生成的文件现在可以正常工作：结构经过真实文件验证，\$id顺序符合.NET反序列化器要求，ExposureCount和LoopCondition已对齐。";

        // ─── Modulo Orizzonte ───────────────────────────────────────────────
        i18n.it.hz_btn_fov        = "Crea Orizzonte personalizzato";
        i18n.en.hz_btn_fov        = "Create custom Horizon";
        i18n.es.hz_btn_fov        = "Crear horizonte personalizado";
        i18n.zh.hz_btn_fov        = "创建自定义地平线";

        i18n.it.hz_title          = "Orizzonte panoramico";
        i18n.en.hz_title          = "Panoramic Horizon";
        i18n.es.hz_title          = "Horizonte panorámico";
        i18n.zh.hz_title          = "全景地平线";

        i18n.it.hz_subtitle       = "Genera il profilo d'orizzonte da una foto · Export NINA, Stellarium, CSV";
        i18n.en.hz_subtitle       = "Generate horizon profile from a photo · Export NINA, Stellarium, CSV";
        i18n.es.hz_subtitle       = "Genera el perfil de horizonte desde una foto · Exportar NINA, Stellarium, CSV";
        i18n.zh.hz_subtitle       = "从照片生成地平线轮廓 · 导出 NINA、Stellarium、CSV";

        i18n.it.hz_upload_title   = "Carica foto panoramica";
        i18n.en.hz_upload_title   = "Load panoramic photo";
        i18n.es.hz_upload_title   = "Cargar foto panorámica";
        i18n.zh.hz_upload_title   = "加载全景照片";

        i18n.it.hz_upload_sub     = "Trascina o clicca — JPG/PNG equirettangolare 360° o parziale";
        i18n.en.hz_upload_sub     = "Drag or click — equirectangular JPG/PNG, 360° or partial";
        i18n.es.hz_upload_sub     = "Arrastra o haz clic — JPG/PNG equirectangular, 360° o parcial";
        i18n.zh.hz_upload_sub     = "拖放或点击 — 等距矩形 JPG/PNG，360° 或局部";

        i18n.it.hz_coords_title   = "Coordinate postazione";
        i18n.en.hz_coords_title   = "Site coordinates";
        i18n.es.hz_coords_title   = "Coordenadas del sitio";
        i18n.zh.hz_coords_title   = "观测站坐标";

        i18n.it.hz_gps_btn        = "📍 GPS";
        i18n.en.hz_gps_btn        = "📍 GPS";
        i18n.es.hz_gps_btn        = "📍 GPS";
        i18n.zh.hz_gps_btn        = "📍 GPS定位";

        i18n.it.hz_lat_label      = "Latitudine (°N)";
        i18n.en.hz_lat_label      = "Latitude (°N)";
        i18n.es.hz_lat_label      = "Latitud (°N)";
        i18n.zh.hz_lat_label      = "纬度 (°N)";

        i18n.it.hz_lon_label      = "Longitudine (°E)";
        i18n.en.hz_lon_label      = "Longitude (°E)";
        i18n.es.hz_lon_label      = "Longitud (°E)";
        i18n.zh.hz_lon_label      = "经度 (°E)";

        i18n.it.hz_alt_label      = "Altitudine (m slm)";
        i18n.en.hz_alt_label      = "Altitude (m asl)";
        i18n.es.hz_alt_label      = "Altitud (m snm)";
        i18n.zh.hz_alt_label      = "海拔高度 (m)";

        i18n.it.hz_name_label     = "Nome postazione";
        i18n.en.hz_name_label     = "Site name";
        i18n.es.hz_name_label     = "Nombre del sitio";
        i18n.zh.hz_name_label     = "站点名称";

        i18n.it.hz_params_title   = "Parametri rilevamento";
        i18n.en.hz_params_title   = "Detection parameters";
        i18n.es.hz_params_title   = "Parámetros de detección";
        i18n.zh.hz_params_title   = "检测参数";

        i18n.it.hz_method_sobel   = "Sobel (consigliato)";
        i18n.en.hz_method_sobel   = "Sobel (recommended)";
        i18n.es.hz_method_sobel   = "Sobel (recomendado)";
        i18n.zh.hz_method_sobel   = "Sobel（推荐）";

        i18n.it.hz_method_grad    = "Gradiente";
        i18n.en.hz_method_grad    = "Gradient";
        i18n.es.hz_method_grad    = "Gradiente";
        i18n.zh.hz_method_grad    = "梯度";

        i18n.it.hz_method_thr     = "Soglia luminosità";
        i18n.en.hz_method_thr     = "Brightness threshold";
        i18n.es.hz_method_thr     = "Umbral de brillo";
        i18n.zh.hz_method_thr     = "亮度阈值";

        i18n.it.hz_method_dark    = "Prima zona scura";
        i18n.en.hz_method_dark    = "First dark band";
        i18n.es.hz_method_dark    = "Primera zona oscura";
        i18n.zh.hz_method_dark    = "首个暗带";

        i18n.it.hz_detect_btn     = "Rileva orizzonte";
        i18n.en.hz_detect_btn     = "Detect horizon";
        i18n.es.hz_detect_btn     = "Detectar horizonte";
        i18n.zh.hz_detect_btn     = "检测地平线";

        i18n.it.hz_detect_hint    = "Clicca sull'anteprima per correggere manualmente";
        i18n.en.hz_detect_hint    = "Click on the preview to correct manually";
        i18n.es.hz_detect_hint    = "Haz clic en la vista previa para corregir manualmente";
        i18n.zh.hz_detect_hint    = "点击预览图手动修正";

        i18n.it.hz_preview_title  = "Anteprima";
        i18n.en.hz_preview_title  = "Preview";
        i18n.es.hz_preview_title  = "Vista previa";
        i18n.zh.hz_preview_title  = "预览";

        i18n.it.hz_chart_title    = "Profilo Az/Alt";
        i18n.en.hz_chart_title    = "Az/Alt Profile";
        i18n.es.hz_chart_title    = "Perfil Az/Alt";
        i18n.zh.hz_chart_title    = "方位角/高度角轮廓";

        i18n.it.hz_export_title   = "Esporta orizzonte";
        i18n.en.hz_export_title   = "Export horizon";
        i18n.es.hz_export_title   = "Exportar horizonte";
        i18n.zh.hz_export_title   = "导出地平线";

        i18n.it.hz_filename_label = "Nome file (senza estensione)";
        i18n.en.hz_filename_label = "File name (without extension)";
        i18n.es.hz_filename_label = "Nombre de archivo (sin extensión)";
        i18n.zh.hz_filename_label = "文件名（不含扩展名）";

        i18n.it.hz_export_note    = "Az 0°=Nord, crescente verso Est · Alt in gradi sopra l'orizzonte · Stellarium: estrai lo zip in Stellarium/landscapes/";
        i18n.en.hz_export_note    = "Az 0°=North, increasing East · Alt in degrees above horizon · Stellarium: extract zip into Stellarium/landscapes/";
        i18n.es.hz_export_note    = "Az 0°=Norte, creciente hacia el Este · Alt en grados sobre el horizonte · Stellarium: extrae el zip en Stellarium/landscapes/";
        i18n.zh.hz_export_note    = "方位角 0°=北，向东增加 · 高度角单位为度 · Stellarium：将zip解压至 Stellarium/landscapes/";

        i18n.it.hz_reset_btn      = "↺ Reset";
        i18n.en.hz_reset_btn      = "↺ Reset";
        i18n.es.hz_reset_btn      = "↺ Restablecer";
        i18n.zh.hz_reset_btn      = "↺ 重置";

        i18n.it.hz_sphere_detected = "· 📐 Foto sferica 360° rilevata";
        i18n.en.hz_sphere_detected = "· 📐 360° spherical photo detected";
        i18n.es.hz_sphere_detected = "· 📐 Foto esférica 360° detectada";
        i18n.zh.hz_sphere_detected = "· 📐 已检测到360°球形照片";


        i18n.it.hz_param_vfov     = "FOV verticale";
        i18n.en.hz_param_vfov     = "Vertical FOV";
        i18n.es.hz_param_vfov     = "FOV vertical";
        i18n.zh.hz_param_vfov     = "垂直视场角";

        i18n.it.hz_param_calt     = "Altitudine centro";
        i18n.en.hz_param_calt     = "Center altitude";
        i18n.es.hz_param_calt     = "Altitud del centro";
        i18n.zh.hz_param_calt     = "中心高度角";

        i18n.it.hz_param_saz      = "Az. partenza Nord";
        i18n.en.hz_param_saz      = "North start azimuth";
        i18n.es.hz_param_saz      = "Az. inicio Norte";
        i18n.zh.hz_param_saz      = "北方起始方位角";

        i18n.it.hz_param_hsp      = "Span orizzontale";
        i18n.en.hz_param_hsp      = "Horizontal span";
        i18n.es.hz_param_hsp      = "Amplitud horizontal";
        i18n.zh.hz_param_hsp      = "水平跨度";

        i18n.it.hz_param_thr      = "Soglia luminosità";
        i18n.en.hz_param_thr      = "Brightness threshold";
        i18n.es.hz_param_thr      = "Umbral de brillo";
        i18n.zh.hz_param_thr      = "亮度阈值";

        i18n.it.hz_param_sm       = "Smoothing";
        i18n.en.hz_param_sm       = "Smoothing";
        i18n.es.hz_param_sm       = "Suavizado";
        i18n.zh.hz_param_sm       = "平滑度";

        i18n.it.hz_param_stop     = "Ricerca da (% alto)";
        i18n.en.hz_param_stop     = "Search from (% top)";
        i18n.es.hz_param_stop     = "Buscar desde (% arriba)";
        i18n.zh.hz_param_stop     = "搜索起点 (% 顶部)";

        i18n.it.hz_param_sbot     = "Ricerca fino a (% alto)";
        i18n.en.hz_param_sbot     = "Search to (% top)";
        i18n.es.hz_param_sbot     = "Buscar hasta (% arriba)";
        i18n.zh.hz_param_sbot     = "搜索终点 (% 顶部)";

        i18n.it.hz_apply_fov      = "Applica a FOV";
        i18n.en.hz_apply_fov      = "Apply to FOV";
        i18n.es.hz_apply_fov      = "Aplicar al FOV";
        i18n.zh.hz_apply_fov      = "应用到FOV";

        i18n.it.hz_legend_hz      = "Orizzonte";
        i18n.en.hz_legend_hz      = "Horizon";
        i18n.es.hz_legend_hz      = "Horizonte";
        i18n.zh.hz_legend_hz      = "地平线";

        i18n.it.hz_legend_search  = "Ricerca";
        i18n.en.hz_legend_search  = "Search";
        i18n.es.hz_legend_search  = "Búsqueda";
        i18n.zh.hz_legend_search  = "搜索区";

        i18n.it.hz_change_photo   = "cambia foto";
        i18n.en.hz_change_photo   = "change photo";
        i18n.es.hz_change_photo   = "cambiar foto";
        i18n.zh.hz_change_photo   = "更换照片";

        i18n.it.hz_param_vfov     = "FOV verticale";
        i18n.en.hz_param_vfov     = "Vertical FOV";
        i18n.es.hz_param_vfov     = "FOV vertical";
        i18n.zh.hz_param_vfov     = "垂直视场角";

        i18n.it.hz_param_calt     = "Altitudine centro";
        i18n.en.hz_param_calt     = "Center altitude";
        i18n.es.hz_param_calt     = "Altitud centro";
        i18n.zh.hz_param_calt     = "中心高度角";

        i18n.it.hz_param_saz      = "Az. partenza Nord";
        i18n.en.hz_param_saz      = "North start Az.";
        i18n.es.hz_param_saz      = "Az. inicio Norte";
        i18n.zh.hz_param_saz      = "北向起始方位角";

        i18n.it.hz_param_hsp      = "Span orizzontale";
        i18n.en.hz_param_hsp      = "Horizontal span";
        i18n.es.hz_param_hsp      = "Span horizontal";
        i18n.zh.hz_param_hsp      = "水平跨度";

        i18n.it.hz_param_thr      = "Soglia luminosità";
        i18n.en.hz_param_thr      = "Brightness threshold";
        i18n.es.hz_param_thr      = "Umbral de brillo";
        i18n.zh.hz_param_thr      = "亮度阈值";

        i18n.it.hz_param_sm       = "Smoothing";
        i18n.en.hz_param_sm       = "Smoothing";
        i18n.es.hz_param_sm       = "Suavizado";
        i18n.zh.hz_param_sm       = "平滑度";

        i18n.it.hz_param_stop     = "Ricerca da (% alto)";
        i18n.en.hz_param_stop     = "Search from (% top)";
        i18n.es.hz_param_stop     = "Buscar desde (% sup)";
        i18n.zh.hz_param_stop     = "从顶部搜索 (%)";

        i18n.it.hz_param_sbot     = "Ricerca fino a (% alto)";
        i18n.en.hz_param_sbot     = "Search to (% top)";
        i18n.es.hz_param_sbot     = "Buscar hasta (% sup)";
        i18n.zh.hz_param_sbot     = "搜索至 (% 顶)";

        i18n.it.hz_restore_btn    = "File orizzonte";
        i18n.en.hz_restore_btn    = "Horizon file";
        i18n.es.hz_restore_btn    = "Archivo horizonte";
        i18n.zh.hz_restore_btn    = "地平线文件";

        i18n.it.hz_remove_fov_btn = "Reset orizzonte";
        i18n.en.hz_remove_fov_btn = "Reset horizon";
        i18n.es.hz_remove_fov_btn = "Reset horizonte";
        i18n.zh.hz_remove_fov_btn = "重置地平线";

        // ─── Changelog v6.5 ─────────────────────────────────────────────────

        i18n.it.cl_v66_date_title   = "Pianificazione su data futura";
        i18n.en.cl_v66_date_title   = "Future date planning";
        i18n.es.cl_v66_date_title   = "Planificación en fecha futura";
        i18n.zh.cl_v66_date_title   = "未来日期规划";

        i18n.it.cl_v66_date_desc    = "Nuovo selettore data sessione nel Planetario e nelle sezioni Smart/PRO. Finestra notte astronomica, altitudine DSO, fase lunare e orari di sessione vengono ricalcolati per la data scelta. Lo slider astro resta attivo e mostra i DSO visibili ora per ora. Warning automatico se il meteo non è disponibile. Campo data con sfondo blu per date future.";
        i18n.en.cl_v66_date_desc    = "New session date picker in the Planetarium and Smart/PRO sections. Astronomical night window, DSO altitude, moon phase and session times are recalculated for the selected date. The astro slider stays active and shows visible DSOs hour by hour. Automatic warning when weather is unavailable. Date field turns blue for future dates.";
        i18n.es.cl_v66_date_desc    = "Nuevo selector de fecha de sesión en el Planetario y en las secciones Smart/PRO. La ventana nocturna astronómica, altitud DSO, fase lunar y horarios de sesión se recalculan para la fecha elegida. El slider astro permanece activo. Aviso automático si el tiempo no está disponible. Campo de fecha azul para fechas futuras.";
        i18n.zh.cl_v66_date_desc    = "行星仪和Smart/PRO部分新增会话日期选择器。天文夜窗口、DSO高度、月相和会话时间均按所选日期重新计算。天文滑块保持激活状态，逐小时显示可见天体。天气不可用时自动警告。未来日期显示蓝色背景。";

        i18n.it.cl_v66_sensor_title = "Algoritmo correttivo sensore mono/colore";
        i18n.en.cl_v66_sensor_title = "Mono/colour sensor correction algorithm";
        i18n.es.cl_v66_sensor_title = "Algoritmo de corrección sensor mono/color";
        i18n.zh.cl_v66_sensor_title = "单色/彩色传感器校正算法";

        i18n.it.cl_v66_sensor_desc  = "La stima delle ore di integrazione ora considera il tipo di sensore. Mono LRGB: −25% vs OSC. Mono solo RGB: −15%. OSC con filtro dual/quad-band: +15%. Correzione QE aggiuntiva dalla lookup table del sensore. Il fattore correttivo è mostrato nel pannello stima in 4 lingue.";
        i18n.en.cl_v66_sensor_desc  = "Integration time estimates now account for sensor type. Mono LRGB: −25% vs OSC. Mono RGB only: −15%. OSC with dual/quad-band filter: +15%. Additional QE correction from the sensor lookup table. The correction factor is shown in the estimate panel in 4 languages.";
        i18n.es.cl_v66_sensor_desc  = "La estimación de horas de integración ahora considera el tipo de sensor. Mono LRGB: −25% vs OSC. Mono solo RGB: −15%. OSC con filtro dual/quad-band: +15%. Corrección QE adicional desde la tabla del sensor. El factor se muestra en el panel en 4 idiomas.";
        i18n.zh.cl_v66_sensor_desc  = "积分时间估算现已考虑传感器类型。单色LRGB：比OSC减少25%。单色仅RGB：减少15%。OSC+双/四波段滤镜：增加15%。额外QE校正来自传感器查找表。校正系数以4种语言显示在估算面板中。";

        i18n.it.cl_v65_horizon_title      = "Modulo Orizzonte personalizzato";
        i18n.en.cl_v65_horizon_title      = "Custom Horizon module";
        i18n.es.cl_v65_horizon_title      = "Módulo de horizonte personalizado";
        i18n.zh.cl_v65_horizon_title      = "自定义地平线模块";

        i18n.it.cl_v65_horizon_desc       = "Nuovo modulo completo per generare il profilo di orizzonte da foto panoramica equirettangolare o sferica 360°. Algoritmo Sobel con rilevamento automatico, correzione manuale cliccando sull'anteprima, calibrazione parametri con tooltip contestuali. Export per NINA (.hrz), Stellarium (.zip con foto e ini), CSV, JSON. Salvataggio automatico in localStorage con backup/ripristino da file.";
        i18n.en.cl_v65_horizon_desc       = "New complete module to generate the horizon profile from an equirectangular or 360° spherical panoramic photo. Sobel algorithm with automatic detection, manual correction by clicking the preview, parameter calibration with contextual tooltips. Export for NINA (.hrz), Stellarium (.zip with photo and ini), CSV, JSON. Auto-save to localStorage with file backup/restore.";
        i18n.es.cl_v65_horizon_desc       = "Nuevo módulo completo para generar el perfil de horizonte desde una foto panorámica equirectangular o esférica 360°. Algoritmo Sobel con detección automática, corrección manual haciendo clic en la vista previa, calibración de parámetros con tooltips contextuales. Exportación para NINA (.hrz), Stellarium (.zip con foto e ini), CSV, JSON. Guardado automático en localStorage con copia de seguridad/restauración desde archivo.";
        i18n.zh.cl_v65_horizon_desc       = "全新完整模块，可从等距矩形或360°球形全景照片生成地平线轮廓。Sobel算法自动检测，点击预览图手动修正，参数校准含上下文工具提示。支持导出至NINA（.hrz）、Stellarium（含照片和ini的.zip）、CSV、JSON。自动保存至localStorage，支持文件备份/恢复。";

        i18n.it.cl_v65_fov_horizon_title  = "Orizzonte nel grafico altitudine FOV";
        i18n.en.cl_v65_fov_horizon_title  = "Horizon in FOV altitude chart";
        i18n.es.cl_v65_fov_horizon_title  = "Horizonte en el gráfico de altitud FOV";
        i18n.zh.cl_v65_fov_horizon_title  = "FOV高度图中的地平线";

        i18n.it.cl_v65_fov_horizon_desc   = "Il profilo di orizzonte personalizzato appare nel grafico altitudine del simulatore FOV come zona rossa tratteggiata — esattamente come NINA. La soglia varia nel tempo seguendo l'azimut del DSO: quando il target entra in zona di ostruzione, il grafico lo mostra chiaramente.";
        i18n.en.cl_v65_fov_horizon_desc   = "The custom horizon profile appears in the FOV simulator altitude chart as a dashed red zone — exactly like NINA. The threshold varies over time following the DSO's azimuth: when the target enters an obstruction zone, the chart shows it clearly.";
        i18n.es.cl_v65_fov_horizon_desc   = "El perfil de horizonte personalizado aparece en el gráfico de altitud del simulador FOV como una zona roja discontinua, exactamente como NINA. El umbral varía con el tiempo siguiendo el azimut del DSO: cuando el objetivo entra en una zona de obstrucción, el gráfico lo muestra claramente.";
        i18n.zh.cl_v65_fov_horizon_desc   = "自定义地平线轮廓以红色虚线区域显示在FOV模拟器的高度图中——与NINA完全一致。阈值随时间随DSO方位角变化：当目标进入遮挡区域时，图表会清晰显示。";

        i18n.it.chart_legend_horizon      = "Orizzonte";
        i18n.en.chart_legend_horizon      = "Horizon";
        i18n.es.chart_legend_horizon      = "Horizonte";
        i18n.zh.chart_legend_horizon      = "地平线";

        i18n.it.chart_legend_dso          = "DSO";
        i18n.en.chart_legend_dso          = "DSO";
        i18n.es.chart_legend_dso          = "DSO";
        i18n.zh.chart_legend_dso          = "深空天体";

        i18n.it.cl_v65_stellarium_title   = "Export Stellarium corretto (foto sferica + alfa)";
        i18n.en.cl_v65_stellarium_title   = "Corrected Stellarium export (spherical photo + alpha)";
        i18n.es.cl_v65_stellarium_title   = "Exportación Stellarium corregida (foto esférica + alfa)";
        i18n.zh.cl_v65_stellarium_title   = "修正的Stellarium导出（球形照片+透明通道）";

        i18n.it.cl_v65_stellarium_desc    = "Lo zip Stellarium include la foto panoramica originale in PNG (con canale alfa per il cielo rimosso), landscape.ini con tipo spherical, coordinate postazione e rotazione corretta per l'allineamento Nord. Per foto sferiche 2:1 i parametri maptex_top/bottom vengono impostati automaticamente a ±90°.";
        i18n.en.cl_v65_stellarium_desc    = "The Stellarium zip includes the original panoramic photo as PNG (with alpha channel for the removed sky), landscape.ini with spherical type, site coordinates and correct rotation for North alignment. For 2:1 spherical photos, maptex_top/bottom parameters are automatically set to ±90°.";
        i18n.es.cl_v65_stellarium_desc    = "El zip de Stellarium incluye la foto panorámica original en PNG (con canal alfa para el cielo eliminado), landscape.ini de tipo spherical, coordenadas del sitio y rotación correcta para la alineación Norte. Para fotos esféricas 2:1, los parámetros maptex_top/bottom se configuran automáticamente a ±90°.";
        i18n.zh.cl_v65_stellarium_desc    = "Stellarium压缩包包含PNG格式原始全景照片（带已移除天空的透明通道）、spherical类型的landscape.ini、站点坐标及正确的北向旋转。对于2:1球形照片，maptex_top/bottom参数自动设置为±90°。";

        i18n.it.cl_v65_guide_title        = "Guida interattiva integrata";
        i18n.en.cl_v65_guide_title        = "Integrated interactive guide";
        i18n.es.cl_v65_guide_title        = "Guía interactiva integrada";
        i18n.zh.cl_v65_guide_title        = "集成交互式指南";

        i18n.it.cl_v65_guide_desc         = "Pannello guida a 5 slide con illustrazioni SVG, accessibile dal pulsante ? nel titolo della sezione. Spiega il flusso completo: dalla foto panoramica al profilo finale. Tooltip contestuali sui parametri di rilevamento in 4 lingue. Guida caricata come iframe separato per non appesantire il file principale.";
        i18n.en.cl_v65_guide_desc         = "5-slide guide panel with SVG illustrations, accessible from the ? button in the section title. Explains the complete workflow: from panoramic photo to final profile. Contextual tooltips on detection parameters in 4 languages. Guide loaded as a separate iframe to keep the main file lightweight.";
        i18n.es.cl_v65_guide_desc         = "Panel guía de 5 diapositivas con ilustraciones SVG, accesible desde el botón ? en el título de la sección. Explica el flujo completo: de la foto panorámica al perfil final. Tooltips contextuales en los parámetros de detección en 4 idiomas. Guía cargada como iframe separado para no sobrecargar el archivo principal.";
        i18n.zh.cl_v65_guide_desc         = "5张幻灯片指南面板，带SVG插图，可通过章节标题中的?按钮访问。解释完整流程：从全景照片到最终轮廓。检测参数上的上下文工具提示，支持4种语言。指南作为独立iframe加载，不增加主文件负担。";

        i18n.it.seeing_1_label = "Pessimo";
        i18n.it.seeing_2_label = "Turbolento";
        i18n.it.seeing_3_label = "Moderato";
        i18n.it.seeing_4_label = "Leggermente ondulato";
        i18n.it.seeing_5_label = "Perfetto";
        i18n.it.seeing_1_desc  = "Blob enorme e turbolento, inutilizzabile";
        i18n.it.seeing_2_desc  = "Blob diffuso irregolare, nessun anello";
        i18n.it.seeing_3_desc  = "Disco e anelli fusi, alone più ampio";
        i18n.it.seeing_4_desc  = "Anelli parzialmente mossi, brevi momenti di calma";
        i18n.it.seeing_5_desc  = "Disco di Airy e anelli stabili";
        i18n.it.seeing_scale_title = "Scala Seeing — Antoniadi";

        i18n.en.seeing_1_label = "Very bad";
        i18n.en.seeing_2_label = "Turbulent";
        i18n.en.seeing_3_label = "Moderate";
        i18n.en.seeing_4_label = "Slight undulations";
        i18n.en.seeing_5_label = "Perfect";
        i18n.en.seeing_1_desc  = "Huge turbulent blob, unusable";
        i18n.en.seeing_2_desc  = "Irregular diffuse blob, no rings";
        i18n.en.seeing_3_desc  = "Disk and rings merged, wider halo";
        i18n.en.seeing_4_desc  = "Rings partially blurred, brief moments of calm";
        i18n.en.seeing_5_desc  = "Airy disk and rings stable";
        i18n.en.seeing_scale_title = "Seeing Scale — Antoniadi";

        i18n.es.seeing_1_label = "Pésimo";
        i18n.es.seeing_2_label = "Turbulento";
        i18n.es.seeing_3_label = "Moderado";
        i18n.es.seeing_4_label = "Ligeramente ondulado";
        i18n.es.seeing_5_label = "Perfecto";
        i18n.es.seeing_1_desc  = "Blob enorme y turbulento, inutilizable";
        i18n.es.seeing_2_desc  = "Blob difuso irregular, sin anillos";
        i18n.es.seeing_3_desc  = "Disco y anillos fusionados, halo más amplio";
        i18n.es.seeing_4_desc  = "Anillos parcialmente borrosos, momentos de calma";
        i18n.es.seeing_5_desc  = "Disco de Airy y anillos estables";
        i18n.es.seeing_scale_title = "Escala Seeing — Antoniadi";

        i18n.zh.seeing_1_label = "极差";
        i18n.zh.seeing_2_label = "湍流";
        i18n.zh.seeing_3_label = "中等";
        i18n.zh.seeing_4_label = "轻微波动";
        i18n.zh.seeing_5_label = "完美";
        i18n.zh.seeing_1_desc  = "巨大湍流斑，无法使用";
        i18n.zh.seeing_2_desc  = "不规则弥散斑，无衍射环";
        i18n.zh.seeing_3_desc  = "艾里斑与衍射环融合，弥散晕更大";
        i18n.zh.seeing_4_desc  = "衍射环部分模糊，偶有平静时刻";
        i18n.zh.seeing_5_desc  = "艾里斑和衍射环稳定清晰";
        i18n.zh.seeing_scale_title = "视宁度标尺 — Antoniadi";

        // ── Night Popup ──────────────────────────────────────────────────
        i18n.it.np_title            = "🔭 Analisi Notturna";
        i18n.it.np_sky_label        = "☁️ Cielo libero";
        i18n.it.np_seeing_label     = "👁 Seeing medio";
        i18n.it.np_moon_label       = "🌙 Luna";
        i18n.it.np_close            = "Chiudi";
        i18n.it.np_perfetta         = "Condizioni Perfette";
        i18n.it.np_perfetta_tag     = "Cielo eccezionale stanotte. Tira fuori il telescopio!";
        i18n.it.np_promettente      = "Nottata Promettente";
        i18n.it.np_promettente_tag  = "Buona parte della notte sarà serena. Vale la pena uscire.";
        i18n.it.np_incerta          = "Nottata Incerta";
        i18n.it.np_incerta_tag      = "Cielo variabile. Tieniti pronto ma senza certezze.";
        i18n.it.np_non_vale         = "Non Ne Vale la Pena";
        i18n.it.np_non_vale_tag     = "Condizioni difficili. Esci solo se hai un obiettivo specifico.";
        i18n.it.np_lascia_perdere   = "Lascia Perdere";
        i18n.it.np_lascia_perdere_tag = "Notte compromessa. Riposati e pianifica per un'altra sera.";
        i18n.it.np_no_dso           = "Nessun oggetto sopra 30° stanotte.";
        i18n.it.np_fov_ok           = "FOV ottimale";
        i18n.it.np_fov_large        = "grande, valuta mosaico";
        i18n.it.np_fov_small        = "piccolo, alta focale";
        i18n.it.np_max              = "max";
        i18n.it.np_warning          = "⚠️ Stima approssimativa. Verifica sempre i dati meteo aggiornati.";
        i18n.it.np_targets          = "Target consigliati";

        i18n.en.np_title            = "🔭 Night Analysis";
        i18n.en.np_sky_label        = "☁️ Clear Sky";
        i18n.en.np_seeing_label     = "👁 Avg Seeing";
        i18n.en.np_moon_label       = "🌙 Moon";
        i18n.en.np_close            = "Close";
        i18n.en.np_perfetta         = "Perfect Conditions";
        i18n.en.np_perfetta_tag     = "Exceptional sky tonight. Get the telescope out!";
        i18n.en.np_promettente      = "Promising Night";
        i18n.en.np_promettente_tag  = "Most of the night should be clear. Worth going out.";
        i18n.en.np_incerta          = "Uncertain Night";
        i18n.en.np_incerta_tag      = "Variable sky. Stay ready but don't count on it.";
        i18n.en.np_non_vale         = "Not Worth It";
        i18n.en.np_non_vale_tag     = "Tough conditions. Go out only if you have a specific target in mind.";
        i18n.en.np_lascia_perdere   = "Skip It";
        i18n.en.np_lascia_perdere_tag = "Night is a write-off. Rest up and plan for another evening.";
        i18n.en.np_no_dso           = "No objects above 30° tonight.";
        i18n.en.np_fov_ok           = "optimal FOV";
        i18n.en.np_fov_large        = "large, consider mosaic";
        i18n.en.np_fov_small        = "small, high focal length";
        i18n.en.np_max              = "max";
        i18n.en.np_warning          = "⚠️ Approximate estimate. Always check updated weather data.";
        i18n.en.np_targets          = "Suggested Targets";

        i18n.es.np_title            = "🔭 Análisis Nocturno";
        i18n.es.np_sky_label        = "☁️ Cielo despejado";
        i18n.es.np_seeing_label     = "👁 Seeing medio";
        i18n.es.np_moon_label       = "🌙 Luna";
        i18n.es.np_close            = "Cerrar";
        i18n.es.np_perfetta         = "Condiciones Perfectas";
        i18n.es.np_perfetta_tag     = "¡Cielo excepcional esta noche. Saca el telescopio!";
        i18n.es.np_promettente      = "Noche Prometedora";
        i18n.es.np_promettente_tag  = "Gran parte de la noche estará despejada. Vale la pena salir.";
        i18n.es.np_incerta          = "Noche Incierta";
        i18n.es.np_incerta_tag      = "Cielo variable. Mantente listo pero sin certezas.";
        i18n.es.np_non_vale         = "No Vale la Pena";
        i18n.es.np_non_vale_tag     = "Condiciones difíciles. Sal solo si tienes un objetivo específico.";
        i18n.es.np_lascia_perdere   = "Olvídalo";
        i18n.es.np_lascia_perdere_tag = "Noche comprometida. Descansa y planifica para otra noche.";
        i18n.es.np_no_dso           = "Ningún objeto sobre 30° esta noche.";
        i18n.es.np_fov_ok           = "FOV óptimo";
        i18n.es.np_fov_large        = "grande, considera mosaico";
        i18n.es.np_fov_small        = "pequeño, focal larga";
        i18n.es.np_max              = "máx";
        i18n.es.np_warning          = "⚠️ Estimación aproximada. Verifica siempre los datos meteorológicos actualizados.";
        i18n.es.np_targets          = "Objetivos sugeridos";

        i18n.zh.np_title            = "🔭 夜间分析";
        i18n.zh.np_sky_label        = "☁️ 晴空率";
        i18n.zh.np_seeing_label     = "👁 平均视宁度";
        i18n.zh.np_moon_label       = "🌙 月光";
        i18n.zh.np_close            = "关闭";
        i18n.zh.np_perfetta         = "绝佳条件";
        i18n.zh.np_perfetta_tag     = "今晚天空极佳，赶快架起望远镜！";
        i18n.zh.np_promettente      = "夜况不错";
        i18n.zh.np_promettente_tag  = "今晚大部分时间晴朗，值得出门观测。";
        i18n.zh.np_incerta          = "夜况不稳";
        i18n.zh.np_incerta_tag      = "天空多变，做好准备但别太确定。";
        i18n.zh.np_non_vale         = "不太值得";
        i18n.zh.np_non_vale_tag     = "条件较差，仅在有特定目标时考虑出门。";
        i18n.zh.np_lascia_perdere   = "放弃吧";
        i18n.zh.np_lascia_perdere_tag = "今晚条件太差，好好休息，计划下一次吧。";
        i18n.zh.np_no_dso           = "今晚无目标高于30°。";
        i18n.zh.np_fov_ok           = "视场匹配";
        i18n.zh.np_fov_large        = "目标偏大，考虑拼接";
        i18n.zh.np_fov_small        = "目标偏小，需长焦";
        i18n.zh.np_max              = "最高";
        i18n.zh.np_warning          = "⚠️ 仅供参考。请始终核实最新气象数据。";
        i18n.zh.np_targets          = "推荐目标";
// ── AUTOFOCUS BUDGET — nuove chiavi v6.7 ─────────────────────────────

// Tooltip riga budget AF
i18n.it.info_af = "Stima il tempo perso in procedure di autofocus durante la notte. Il sistema calcola automaticamente il numero di AF in base ai trigger attivi e alle condizioni meteo previste. La stima tiene conto anche del tipo di setup ottico. Il totale viene sottratto dal tempo disponibile esattamente come il dithering.";
i18n.en.info_af = "Estimates time lost to autofocus routines during the night. The system automatically calculates the number of AF runs based on active triggers and forecast weather conditions. The estimate also takes into account the optical setup type. The total is subtracted from your available time, just like dithering.";
i18n.es.info_af = "Estima el tiempo perdido en procedimientos de autofocus durante la noche. El sistema calcula automáticamente el número de AF según los disparadores activos y las condiciones meteorológicas previstas. La estimación también tiene en cuenta el tipo de configuración óptica. El total se resta del tiempo disponible, igual que el dithering.";
i18n.zh.info_af = "估算整夜自动对焦程序所耗时间。系统根据已启用的触发器和天气预报自动计算AF次数。估算还考虑了光学系统类型。总时间从可用时间中扣除，与抖动处理方式相同。";

i18n.it.af_duration_lbl = "Durata AF";
i18n.en.af_duration_lbl = "AF duration";
i18n.es.af_duration_lbl = "Duración AF";
i18n.zh.af_duration_lbl = "AF时长";

i18n.it.af_count_lbl = "N. AF";
i18n.en.af_count_lbl = "AF runs";
i18n.es.af_count_lbl = "N.º AF";
i18n.zh.af_count_lbl = "AF次数";

i18n.it.af_stima_title = "Stima automatica";
i18n.en.af_stima_title = "Auto estimate";
i18n.es.af_stima_title = "Estimación auto";
i18n.zh.af_stima_title = "自动估算";

i18n.it.af_stima_btn = "Usa stima";
i18n.en.af_stima_btn = "Use estimate";
i18n.es.af_stima_btn = "Usar estimación";
i18n.zh.af_stima_btn = "应用估算";

i18n.it.af_thermal_lbl = "AF termici (ΔT)";
i18n.en.af_thermal_lbl = "Thermal AF (ΔT)";
i18n.es.af_thermal_lbl = "AF térmicos (ΔT)";
i18n.zh.af_thermal_lbl = "热致AF (ΔT)";

i18n.it.af_filter_lbl = "AF cambio filtro";
i18n.en.af_filter_lbl = "Filter-change AF";
i18n.es.af_filter_lbl = "AF cambio de filtro";
i18n.zh.af_filter_lbl = "换镜AF";

i18n.it.af_confidence_high = "Alta affidabilità";
i18n.en.af_confidence_high = "High confidence";
i18n.es.af_confidence_high = "Alta fiabilidad";
i18n.zh.af_confidence_high = "高可信度";

i18n.it.af_confidence_low = "Bassa affidabilità";
i18n.en.af_confidence_low = "Low confidence";
i18n.es.af_confidence_low = "Baja fiabilidad";
i18n.zh.af_confidence_low = "低可信度";

i18n.it.af_ota_type_lbl = "Tipo telescopio";
i18n.en.af_ota_type_lbl = "Telescope type";
i18n.es.af_ota_type_lbl = "Tipo de telescopio";
i18n.zh.af_ota_type_lbl = "望远镜类型";

i18n.it.af_ota_apo    = "Rifrattore APO / ED";
i18n.en.af_ota_apo    = "APO / ED Refractor";
i18n.es.af_ota_apo    = "Refractor APO / ED";
i18n.zh.af_ota_apo    = "APO / ED 折射镜";

i18n.it.af_ota_achro  = "Rifrattore acromatico";
i18n.en.af_ota_achro  = "Achromatic Refractor";
i18n.es.af_ota_achro  = "Refractor acromático";
i18n.zh.af_ota_achro  = "消色差折射镜";

i18n.it.af_ota_newton = "Newton / Riflettore";
i18n.en.af_ota_newton = "Newtonian / Reflector";
i18n.es.af_ota_newton = "Newton / Reflector";
i18n.zh.af_ota_newton = "牛顿 / 反射镜";

i18n.it.af_ota_sct    = "SCT / Cassegrain / RC";
i18n.en.af_ota_sct    = "SCT / Cassegrain / RC";
i18n.es.af_ota_sct    = "SCT / Cassegrain / RC";
i18n.zh.af_ota_sct    = "SCT / 卡塞格林 / RC";

// ── Pulsante genera file sequenza N.I.N.A. ───────────────────────────────────
i18n.it.genera_nina_btn = "Genera il file sequenza per N.I.N.A.";
i18n.en.genera_nina_btn = "Generate N.I.N.A. sequence file";
i18n.es.genera_nina_btn = "Generar archivo de secuencia para N.I.N.A.";
i18n.zh.genera_nina_btn = "生成 N.I.N.A. 序列文件";

// ── Changelog v7.0 ───────────────────────────────────────────────────────────

i18n.it.cl_v70_1_title = "Fix calcolo Seeing";
i18n.en.cl_v70_1_title = "Seeing calculation fix";
i18n.es.cl_v70_1_title = "Corrección del cálculo de Seeing";
i18n.zh.cl_v70_1_title = "视宁度计算修复";

i18n.it.cl_v70_1_desc = "Corretti i bug nel calcolo dell'indice Seeing che causavano valori errati in alcune condizioni meteo. L'indice è ora più preciso e coerente con i dati atmosferici reali.";
i18n.en.cl_v70_1_desc = "Fixed bugs in the Seeing index calculation that caused incorrect values under certain weather conditions. The index is now more accurate and consistent with real atmospheric data.";
i18n.es.cl_v70_1_desc = "Corregidos errores en el cálculo del índice Seeing que causaban valores incorrectos en ciertas condiciones meteorológicas. El índice es ahora más preciso y consistente con los datos atmosféricos reales.";
i18n.zh.cl_v70_1_desc = "修复了视宁度指数计算中在某些天气条件下导致错误数值的缺陷，指数现在更加精确，与实际大气数据更为一致。";

i18n.it.cl_v70_2_title = "Galleria foto DSO nel Planetario Ibrido";
i18n.en.cl_v70_2_title = "DSO photo gallery in the Hybrid Planetarium";
i18n.es.cl_v70_2_title = "Galería de fotos DSO en el Planetario Híbrido";
i18n.zh.cl_v70_2_title = "混合星图中的DSO照片库";

i18n.it.cl_v70_2_desc = "Popup preview al passaggio del mouse su ogni oggetto: fino a 16 foto dall'archivio NASA Images con crediti fotografici. Click per aprire la scheda originale. Bottom sheet su mobile. Pulsante AstroBin nel footer per confrontare con immagini amatoriali.";
i18n.en.cl_v70_2_desc = "Hover popup on every object card: up to 16 photos from the NASA Images archive with credits. Click to open the original page. Bottom sheet on mobile. AstroBin button in the footer to compare with amateur astrophotos.";
i18n.es.cl_v70_2_desc = "Popup de vista previa al pasar el cursor sobre cada objeto: hasta 16 fotos del archivo NASA Images con créditos. Clic para abrir la página original. Bottom sheet en móvil. Botón AstroBin en el pie para comparar con astrofotografías de aficionados.";
i18n.zh.cl_v70_2_desc = "鼠标悬停在每个天体卡片上时弹出预览：来自NASA图像档案的多达16张带署名的照片，点击可打开原始页面。手机上以底部抽屉形式呈现。页脚AstroBin按钮可与业余天文摄影作品对比。";

i18n.it.cl_v70_3_title = "Accessori ottici: Barlow e Riduttori di focale";
i18n.en.cl_v70_3_title = "Optical accessories: Barlow and Focal Reducers";
i18n.es.cl_v70_3_title = "Accesorios ópticos: Barlow y Reductores de focal";
i18n.zh.cl_v70_3_title = "光学附件：巴罗镜与焦距缩短镜";

i18n.it.cl_v70_3_desc = "Nuovo pulsante Accessorio accanto al campo focale. Seleziona Barlow (1.5×–5×) o Riduttore (0.63×–0.85×) o valore personalizzato. La focale effettiva si propaga automaticamente a FOV, campionamento, f/ratio e tempi di posa Smart.";
i18n.en.cl_v70_3_desc = "New Accessory button next to the focal length field. Select Barlow (1.5×–5×) or Reducer (0.63×–0.85×) or a custom value. The effective focal length propagates automatically to FOV, sampling, f/ratio and Smart exposure times.";
i18n.es.cl_v70_3_desc = "Nuevo botón Accesorio junto al campo de distancia focal. Selecciona Barlow (1.5×–5×) o Reductor (0.63×–0.85×) o valor personalizado. La focal efectiva se propaga automáticamente a FOV, muestreo, f/ratio y tiempos de exposición Smart.";
i18n.zh.cl_v70_3_desc = "焦距输入框旁新增附件按钮。可选择巴罗镜（1.5×–5×）、焦距缩短镜（0.63×–0.85×）或自定义倍率。等效焦距自动传递至视场角、采样率、焦比和智能曝光时间。";

i18n.it.cl_v70_4_title = "Filtri anti-inquinamento e narrowband OSC";
i18n.en.cl_v70_4_title = "Light pollution and narrowband OSC filters";
i18n.es.cl_v70_4_title = "Filtros anticontaminación y narrowband OSC";
i18n.zh.cl_v70_4_title = "防光污染与OSC窄带滤镜";

i18n.it.cl_v70_4_desc = "Supporto completo a filtri CLS, L-Pro, Dual-Band (Ha+OIII) e Quad-Band per sensori OSC. Il calcolo usa la formula fisica dello swamping (RN, QE, bandwidth, f-ratio) per stimare la posa minima ottimale. Disponibile e sincronizzato tra Smart e PRO.";
i18n.en.cl_v70_4_desc = "Full support for CLS, L-Pro, Dual-Band (Ha+OIII) and Quad-Band filters for OSC sensors. The calculation uses the physical swamping formula (RN, QE, bandwidth, f-ratio) to estimate the optimal minimum exposure. Available and synced between Smart and PRO.";
i18n.es.cl_v70_4_desc = "Soporte completo para filtros CLS, L-Pro, Dual-Band (Ha+OIII) y Quad-Band para sensores OSC. El cálculo usa la fórmula física de swamping (RN, QE, ancho de banda, f-ratio) para estimar la exposición mínima óptima. Disponible y sincronizado entre Smart y PRO.";
i18n.zh.cl_v70_4_desc = "全面支持CLS、L-Pro、双波段（Ha+OIII）和四波段滤镜用于OSC传感器。计算采用物理swamping公式（读出噪声、量子效率、带宽、焦比）估算最优最短曝光时间，在Smart和PRO模式间同步共享。";

i18n.it.cl_v70_5_title = "Temperatura in tempo reale sulla mappa";
i18n.en.cl_v70_5_title = "Real-time temperature overlay on the map";
i18n.es.cl_v70_5_title = "Temperatura en tiempo real sobre el mapa";
i18n.zh.cl_v70_5_title = "地图实时温度叠加显示";

i18n.it.cl_v70_5_desc = "Pannello overlay fisso in alto a destra sulla mappa. Scala colori adattiva: blu (≤0°C) → ciano → verde → giallo → arancione → rosso (≥33°C). Segue lo slider orario fino a 72h in avanti. Si nasconde automaticamente quando i dati non sono disponibili.";
i18n.en.cl_v70_5_desc = "Fixed overlay panel in the top-right corner of the map. Adaptive colour scale: blue (≤0°C) → cyan → green → yellow → orange → red (≥33°C). Follows the hourly slider up to 72h ahead. Hides automatically when data is unavailable.";
i18n.es.cl_v70_5_desc = "Panel superpuesto fijo en la esquina superior derecha del mapa. Escala de colores adaptativa: azul (≤0°C) → cian → verde → amarillo → naranja → rojo (≥33°C). Sigue el deslizador horario hasta 72h. Se oculta automáticamente cuando no hay datos disponibles.";
i18n.zh.cl_v70_5_desc = "固定在地图右上角的叠加面板。自适应色标：蓝色（≤0°C）→ 青色 → 绿色 → 黄色 → 橙色 → 红色（≥33°C）。跟随时间滑块显示未来72小时数据，无数据时自动隐藏。";

i18n.it.cl_v70_6_title = "Budget Autofocus nel calcolo dei tempi";
i18n.en.cl_v70_6_title = "Autofocus budget in time calculation";
i18n.es.cl_v70_6_title = "Presupuesto de Autofocus en el cálculo de tiempos";
i18n.zh.cl_v70_6_title = "自动对焦时间预算纳入计算";

i18n.it.cl_v70_6_desc = "Il costo delle procedure AF (durata × numero interventi) viene sottratto dal tempo disponibile esattamente come il dithering. Trigger configurabili: avvio sequenza, cambio filtro, variazione HFR. Budget AF visibile e sincronizzato in tempo reale tra Smart e PRO.";
i18n.en.cl_v70_6_desc = "The cost of AF routines (duration × number of procedures) is subtracted from available time exactly like dithering. Configurable triggers: sequence start, filter change, HFR increase. AF budget visible and synced in real time between Smart and PRO.";
i18n.es.cl_v70_6_desc = "El coste de las rutinas AF (duración × número de procedimientos) se resta del tiempo disponible exactamente como el dithering. Disparadores configurables: inicio de secuencia, cambio de filtro, aumento de HFR. Presupuesto AF visible y sincronizado en tiempo real entre Smart y PRO.";
i18n.zh.cl_v70_6_desc = "AF程序的时间成本（时长×次数）像抖动一样从可用时间中扣除。可配置触发器：序列开始、滤镜切换、HFR增大。AF时间预算在Smart和PRO之间实时显示并同步。";

i18n.it.cl_v70_7_title = "Sezione PRO potenziata";
i18n.en.cl_v70_7_title = "Enhanced PRO section";
i18n.es.cl_v70_7_title = "Sección PRO mejorada";
i18n.zh.cl_v70_7_title = "PRO模式全面增强";

i18n.it.cl_v70_7_desc = "Righe HDR nascoste di default con pulsante globale Attiva HDR. Dithering e budget AF ora visibili nella sezione PRO e sincronizzati con Smart. Lucchetto pose per ogni filtro Light della griglia PRO.";
i18n.en.cl_v70_7_desc = "HDR rows hidden by default with a global Activate HDR button. Dithering and AF budget now visible in the PRO section and synced with Smart. Frame count lock for every Light filter in the PRO grid.";
i18n.es.cl_v70_7_desc = "Filas HDR ocultas por defecto con botón global Activar HDR. Dithering y presupuesto AF ahora visibles en la sección PRO y sincronizados con Smart. Bloqueo de poses para cada filtro Light de la cuadrícula PRO.";
i18n.zh.cl_v70_7_desc = "HDR行默认隐藏，新增全局【启用HDR】按钮。抖动和AF预算现在在PRO模式中可见，并与Smart同步。PRO网格中每个Light滤镜均可锁定帧数。";

i18n.it.cl_v70_8_title = "Sezione Smart: lucchetto pose intelligente";
i18n.en.cl_v70_8_title = "Smart section: intelligent frame count lock";
i18n.es.cl_v70_8_title = "Sección Smart: bloqueo inteligente de poses";
i18n.zh.cl_v70_8_title = "Smart模式：智能帧数锁定";

i18n.it.cl_v70_8_desc = "Blocca il numero di pose di un filtro specifico. Il budget residuo viene redistribuito automaticamente tra i filtri liberi con pesi normalizzati. Bordo rosso se le pose bloccate eccedono il budget totale disponibile.";
i18n.en.cl_v70_8_desc = "Lock the frame count for a specific filter. The remaining budget is automatically redistributed among free filters using normalised weights. Red border if locked frames exceed the total available budget.";
i18n.es.cl_v70_8_desc = "Bloquea el número de poses de un filtro específico. El presupuesto restante se redistribuye automáticamente entre los filtros libres con pesos normalizados. Borde rojo si las poses bloqueadas exceden el presupuesto total disponible.";
i18n.zh.cl_v70_8_desc = "锁定特定滤镜的帧数。剩余预算自动按归一化权重分配给未锁定的滤镜。若锁定帧数超出总可用预算，该字段显示红色边框警示。";

// ── Tooltip AF triggers ──────────────────────────────────────────────────────
i18n.it.info_af_triggers = "I trigger AF controllano quando N.I.N.A. esegue una procedura di autofocus durante la sequenza. All'avvio: messa a fuoco iniziale prima della prima posa. Al cambio filtro: compensa l'offset focale tra filtri diversi (es. Ha vs OIII). Alla variazione HFR: N.I.N.A. monitora il diametro delle stelle e rifocalizza solo quando il fuoco degrada. Alla variazione di temperatura: rifocalizza automaticamente al superamento del delta °C impostato. Ogni trigger attivo incrementa il budget autofocus: il tempo stimato per le procedure AF viene sottratto dal tempo di acquisizione disponibile, esattamente come il dithering.";
i18n.en.info_af_triggers = "AF triggers control when N.I.N.A. runs an autofocus routine during the sequence. At start: ensures correct initial focus before the first exposure. On filter change: compensates focus offset between different filters (e.g. Ha vs OIII). On HFR increase: N.I.N.A. monitors star diameter and refocuses only when focus degrades. On temperature change: automatically refocuses when the set delta °C threshold is exceeded. Each active trigger increases the autofocus budget: the estimated time for AF procedures is subtracted from available imaging time, just like dithering.";
i18n.es.info_af_triggers = "Los disparadores AF controlan cuando N.I.N.A. ejecuta una rutina de autofocus durante la secuencia. Al inicio: asegura el enfoque inicial correcto antes de la primera exposición. Al cambiar filtro: compensa el offset de enfoque entre filtros (ej. Ha vs OIII). Al aumentar HFR: monitorea el diámetro estelar y reenfoca solo cuando se degrada. Al cambiar temperatura: reenfoca automáticamente al superar el delta °C configurado. Cada disparador activo incrementa el presupuesto de autofocus: el tiempo estimado para los procedimientos AF se resta del tiempo de imagen disponible, igual que el dithering.";
i18n.zh.info_af_triggers = "AF触发器控制N.I.N.A.在序列中何时执行自动对焦。序列开始时：确保首次曝光前正确对焦。切换滤镜时：补偿不同滤镜间的焦点偏移（如Ha与OIII）。HFR增大时：监测星点直径，仅在对焦恶化时重新对焦。温度变化时：超过设定的温差阈值时自动重新对焦。每个已启用的触发器都会增加自动对焦预算：AF程序的估算时间从可用拍摄时间中扣除，与抖动处理方式相同。";

// ── Etichetta riga dithering PRO ─────────────────────────────────────────────
i18n.it.dither_setting = "Tempo dither";
i18n.en.dither_setting = "Dither time";
i18n.es.dither_setting = "Tiempo dither";
i18n.zh.dither_setting = "抖动时间";

// ── Warning sequenza non ancora generata ─────────────────────────────────────
i18n.it.af_seq_not_generated = "Genera prima la sequenza ottimale per ricalcolare le pose automaticamente.";
i18n.en.af_seq_not_generated = "Generate the optimal sequence first to automatically recalculate frames.";
i18n.es.af_seq_not_generated = "Genera primero la secuencia optima para recalcular las poses automaticamente.";
i18n.zh.af_seq_not_generated = "请先生成最优序列，之后修改AF参数将自动重新计算帧数。";

// ══════════════════════════════════════════════════════════════════
// ── SISTEMA PROFILI ─────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════
i18n.it.prof_btn              = "Profilo";
i18n.en.prof_btn              = "Profile";
i18n.es.prof_btn              = "Perfil";
i18n.zh.prof_btn              = "配置";

i18n.it.info_profile          = "Salva e carica configurazioni complete: posizione GPS, setup ottico, sensore, filtri, trigger e orizzonte personalizzato. Utile per passare rapidamente da un setup all'altro (es. refrattor da remoto vs newton da terrazza).";
i18n.en.info_profile          = "Save and load complete configurations: GPS location, optical setup, sensor, filters, triggers and custom horizon. Useful for quickly switching between setups (e.g. remote refractor vs rooftop newton).";
i18n.es.info_profile          = "Guarda y carga configuraciones completas: posición GPS, setup óptico, sensor, filtros, triggers y horizonte personalizado. Útil para cambiar rápidamente entre configuraciones (ej. refractor remoto vs newton en terraza).";
i18n.zh.info_profile          = "保存和加载完整配置：GPS位置、光学设置、传感器、滤镜、触发器和自定义地平线。适用于快速切换不同设备方案（如远程折射镜 vs 天台牛顿镜）。";

i18n.it.prof_title            = "Gestione Profili";
i18n.en.prof_title            = "Profile Manager";
i18n.es.prof_title            = "Gestor de Perfiles";
i18n.zh.prof_title            = "配置管理";

i18n.it.prof_select_label     = "Profili salvati";
i18n.en.prof_select_label     = "Saved profiles";
i18n.es.prof_select_label     = "Perfiles guardados";
i18n.zh.prof_select_label     = "已保存配置";

i18n.it.prof_select_placeholder = "-- Seleziona profilo --";
i18n.en.prof_select_placeholder = "-- Select profile --";
i18n.es.prof_select_placeholder = "-- Seleccionar perfil --";
i18n.zh.prof_select_placeholder = "-- 选择配置 --";

i18n.it.prof_new_label        = "Nuovo profilo";
i18n.en.prof_new_label        = "New profile";
i18n.es.prof_new_label        = "Nuevo perfil";
i18n.zh.prof_new_label        = "新建配置";

i18n.it.prof_name_placeholder = "Nome profilo (es. Newton Terrazza)";
i18n.en.prof_name_placeholder = "Profile name (e.g. Newton Rooftop)";
i18n.es.prof_name_placeholder = "Nombre del perfil (ej. Newton Terraza)";
i18n.zh.prof_name_placeholder = "配置名称（例如：牛顿天台）";

i18n.it.prof_save             = "Salva";
i18n.en.prof_save             = "Save";
i18n.es.prof_save             = "Guardar";
i18n.zh.prof_save             = "保存";

i18n.it.prof_use              = "Usa";
i18n.en.prof_use              = "Use";
i18n.es.prof_use              = "Usar";
i18n.zh.prof_use              = "使用";

i18n.it.prof_delete           = "Elimina";
i18n.en.prof_delete           = "Delete";
i18n.es.prof_delete           = "Eliminar";
i18n.zh.prof_delete           = "删除";

i18n.it.prof_export           = "Esporta JSON";
i18n.en.prof_export           = "Export JSON";
i18n.es.prof_export           = "Exportar JSON";
i18n.zh.prof_export           = "导出JSON";

i18n.it.prof_import           = "Importa JSON";
i18n.en.prof_import           = "Import JSON";
i18n.es.prof_import           = "Importar JSON";
i18n.zh.prof_import           = "导入JSON";

i18n.it.prof_load_ok          = "Profilo caricato";
i18n.en.prof_load_ok          = "Profile loaded";
i18n.es.prof_load_ok          = "Perfil cargado";
i18n.zh.prof_load_ok          = "配置已加载";

i18n.it.prof_save_ok          = "Profilo salvato";
i18n.en.prof_save_ok          = "Profile saved";
i18n.es.prof_save_ok          = "Perfil guardado";
i18n.zh.prof_save_ok          = "配置已保存";

i18n.it.prof_delete_ok        = "Profilo eliminato";
i18n.en.prof_delete_ok        = "Profile deleted";
i18n.es.prof_delete_ok        = "Perfil eliminado";
i18n.zh.prof_delete_ok        = "配置已删除";

i18n.it.prof_import_ok        = "Profilo importato";
i18n.en.prof_import_ok        = "Profile imported";
i18n.es.prof_import_ok        = "Perfil importado";
i18n.zh.prof_import_ok        = "配置已导入";

i18n.it.prof_overwrite_confirm = "Il profilo esiste già. Sovrascrivere?";
i18n.en.prof_overwrite_confirm = "Profile already exists. Overwrite?";
i18n.es.prof_overwrite_confirm = "El perfil ya existe. Sobreescribir?";
i18n.zh.prof_overwrite_confirm = "配置已存在，是否覆盖？";

i18n.it.prof_delete_confirm   = "Eliminare il profilo?";
i18n.en.prof_delete_confirm   = "Delete this profile?";
i18n.es.prof_delete_confirm   = "Eliminar este perfil?";
i18n.zh.prof_delete_confirm   = "删除此配置？";

i18n.it.prof_no_profiles      = "Nessun profilo salvato";
i18n.en.prof_no_profiles      = "No saved profiles";
i18n.es.prof_no_profiles      = "No hay perfiles guardados";
i18n.zh.prof_no_profiles      = "暂无已保存配置";

i18n.it.prof_invalid_name     = "Inserisci un nome per il profilo";
i18n.en.prof_invalid_name     = "Enter a profile name";
i18n.es.prof_invalid_name     = "Introduce un nombre para el perfil";
i18n.zh.prof_invalid_name     = "请输入配置名称";

i18n.it.prof_import_error     = "File non valido";
i18n.en.prof_import_error     = "Invalid file";
i18n.es.prof_import_error     = "Archivo no valido";
i18n.zh.prof_import_error     = "文件无效";

i18n.it.prof_saved_at         = "salvato il";
i18n.en.prof_saved_at         = "saved on";
i18n.es.prof_saved_at         = "guardado el";
i18n.zh.prof_saved_at         = "保存于";

// ── Pannello conferma salvataggio profilo ────────────────────
i18n.it.prof_confirm_title    = "Riepilogo configurazione:";
i18n.en.prof_confirm_title    = "Configuration summary:";
i18n.es.prof_confirm_title    = "Resumen de configuracion:";
i18n.zh.prof_confirm_title    = "配置摘要：";

i18n.it.prof_confirm_location = "Posizione";
i18n.en.prof_confirm_location = "Location";
i18n.es.prof_confirm_location = "Ubicacion";
i18n.zh.prof_confirm_location = "位置";

i18n.it.prof_confirm_bortle   = "Bortle";
i18n.en.prof_confirm_bortle   = "Bortle";
i18n.es.prof_confirm_bortle   = "Bortle";
i18n.zh.prof_confirm_bortle   = "Bortle";

i18n.it.prof_confirm_telescope = "Telescopio";
i18n.en.prof_confirm_telescope = "Telescope";
i18n.es.prof_confirm_telescope = "Telescopio";
i18n.zh.prof_confirm_telescope = "望远镜";

i18n.it.prof_confirm_sensor   = "Sensore";
i18n.en.prof_confirm_sensor   = "Sensor";
i18n.es.prof_confirm_sensor   = "Sensor";
i18n.zh.prof_confirm_sensor   = "传感器";

i18n.it.prof_confirm_accessory = "Accessorio";
i18n.en.prof_confirm_accessory = "Accessory";
i18n.es.prof_confirm_accessory = "Accesorio";
i18n.zh.prof_confirm_accessory = "附件";

i18n.it.prof_confirm_horizon  = "Orizzonte";
i18n.en.prof_confirm_horizon  = "Horizon";
i18n.es.prof_confirm_horizon  = "Horizonte";
i18n.zh.prof_confirm_horizon  = "地平线";

i18n.it.prof_confirm_filters  = "Filtri NINA";
i18n.en.prof_confirm_filters  = "NINA Filters";
i18n.es.prof_confirm_filters  = "Filtros NINA";
i18n.zh.prof_confirm_filters  = "NINA滤镜";

i18n.it.prof_confirm_footer   = "Verifica che i valori siano corretti prima di salvare.";
i18n.en.prof_confirm_footer   = "Check that the values are correct before saving.";
i18n.es.prof_confirm_footer   = "Verifica que los valores sean correctos antes de guardar.";
i18n.zh.prof_confirm_footer   = "保存前请确认各项数值正确。";

i18n.it.prof_confirm_save     = "Conferma";
i18n.en.prof_confirm_save     = "Confirm";
i18n.es.prof_confirm_save     = "Confirmar";
i18n.zh.prof_confirm_save     = "确认";

i18n.it.prof_confirm_cancel   = "Annulla";
i18n.en.prof_confirm_cancel   = "Cancel";
i18n.es.prof_confirm_cancel   = "Cancelar";
i18n.zh.prof_confirm_cancel   = "取消";

i18n.it.prof_warn_bortle      = "non confermato";
i18n.en.prof_warn_bortle      = "not confirmed";
i18n.es.prof_warn_bortle      = "no confirmado";
i18n.zh.prof_warn_bortle      = "未确认";

i18n.it.prof_warn_filters     = "nomi di default";
i18n.en.prof_warn_filters     = "default names";
i18n.es.prof_warn_filters     = "nombres por defecto";
i18n.zh.prof_warn_filters     = "默认名称";

i18n.it.prof_warn_horizon     = "non presente";
i18n.en.prof_warn_horizon     = "not present";
i18n.es.prof_warn_horizon     = "no presente";
i18n.zh.prof_warn_horizon     = "未设置";

i18n.it.prof_acc_none         = "Nessuno";
i18n.en.prof_acc_none         = "None";
i18n.es.prof_acc_none         = "Ninguno";
i18n.zh.prof_acc_none         = "无";

i18n.it.prof_hz_present       = "personalizzato";
i18n.en.prof_hz_present       = "custom";
i18n.es.prof_hz_present       = "personalizado";
i18n.zh.prof_hz_present       = "已自定义";

i18n.it.alert_no_frames       = "Nessuna posa programmata. Aggiungi almeno una posa prima di esportare.";
i18n.en.alert_no_frames       = "No exposures planned. Add at least one exposure before exporting.";
i18n.es.alert_no_frames       = "Sin exposiciones programadas. Añade al menos una exposición antes de exportar.";
i18n.zh.alert_no_frames       = "未安排曝光。导出前请至少添加一次曝光。";

// ── Chiavi mancanti (audit A2, 24/10/2026) ───────────────────────────────────
// Prima di questa aggiunta t() restituiva il nome della chiave, visibile a schermo.
i18n.it.af_triggers_lbl       = "Trigger AF attivati";
i18n.en.af_triggers_lbl       = "Active AF triggers";
i18n.es.af_triggers_lbl       = "Disparadores AF activos";
i18n.zh.af_triggers_lbl       = "已启用的自动对焦触发器";

// Bottoni "Annulla" dei modal di reset: stesse traduzioni di btn_cancel
i18n.it.cancel                = i18n.it.btn_cancel;
i18n.en.cancel                = i18n.en.btn_cancel;
i18n.es.cancel                = i18n.es.btn_cancel;
i18n.zh.cancel                = i18n.zh.btn_cancel;

i18n.it.contact_err_email     = "Inserisci un indirizzo email valido.";
i18n.en.contact_err_email     = "Please enter a valid email address.";
i18n.es.contact_err_email     = "Introduce una dirección de correo válida.";
i18n.zh.contact_err_email     = "请输入有效的电子邮件地址。";

i18n.it.contact_err_msg       = "Il messaggio è troppo breve (minimo 5 caratteri).";
i18n.en.contact_err_msg       = "The message is too short (at least 5 characters).";
i18n.es.contact_err_msg       = "El mensaje es demasiado corto (mínimo 5 caracteres).";
i18n.zh.contact_err_msg       = "消息太短（至少5个字符）。";

i18n.it.nominatim_err         = "Ricerca luogo non disponibile. Riprova più tardi.";
i18n.en.nominatim_err         = "Place search unavailable. Please try again later.";
i18n.es.nominatim_err         = "Búsqueda de lugar no disponible. Inténtalo más tarde.";
i18n.zh.nominatim_err         = "地点搜索暂不可用，请稍后重试。";

// ── Popup notturno: riga sotto "Target consigliati" (25/10/2026) ─────────────
// Spiega su quali dati si basano i consigli. Scelta in night_popup.js
// (_npAggiornaHint) in base a setup salvato, profilo d'orizzonte e Modalità Base.
i18n.it.np_hint_none          = "Inserisci setup e orizzonte per risultati personalizzati";
i18n.en.np_hint_none          = "Add your setup and horizon for personalized results";
i18n.es.np_hint_none          = "Introduce tu equipo y horizonte para resultados personalizados";
i18n.zh.np_hint_none          = "输入设备和地平线以获得个性化结果";

i18n.it.np_hint_setup         = "Scelti per il tuo setup: aggiungi l'orizzonte per affinarli";
i18n.en.np_hint_setup         = "Picked for your setup: add your horizon to refine them";
i18n.es.np_hint_setup         = "Elegidos para tu equipo: añade el horizonte para afinarlos";
i18n.zh.np_hint_setup         = "根据您的设备推荐：添加地平线可进一步优化";

i18n.it.np_hint_sky           = "Scelti per il tuo cielo: aggiungi il setup per affinarli";
i18n.en.np_hint_sky           = "Picked for your sky: add your setup to refine them";
i18n.es.np_hint_sky           = "Elegidos para tu cielo: añade tu equipo para afinarlos";
i18n.zh.np_hint_sky           = "根据您的天空推荐：添加设备可进一步优化";

i18n.it.np_hint_full          = "Scelti per il tuo setup e il tuo cielo";
i18n.en.np_hint_full          = "Picked for your setup and your sky";
i18n.es.np_hint_full          = "Elegidos para tu equipo y tu cielo";
i18n.zh.np_hint_full          = "根据您的设备和天空推荐";

// Modalità Base: l'orizzonte personalizzato non viene usato, quindi non si cita
i18n.it.np_hint_none_base     = "Inserisci il setup per risultati personalizzati";
i18n.en.np_hint_none_base     = "Add your setup for personalized results";
i18n.es.np_hint_none_base     = "Introduce tu equipo para resultados personalizados";
i18n.zh.np_hint_none_base     = "输入设备以获得个性化结果";

i18n.it.np_hint_setup_base    = "Scelti per il tuo setup";
i18n.en.np_hint_setup_base    = "Picked for your setup";
i18n.es.np_hint_setup_base    = "Elegidos para tu equipo";
i18n.zh.np_hint_setup_base    = "根据您的设备推荐";

// Bottone "Previsione" (solo dispositivi touch): riapre il popup Analisi Notturna
i18n.it.np_forecast_btn       = "Analisi notte";
i18n.en.np_forecast_btn       = "Night analysis";
i18n.es.np_forecast_btn       = "Análisis nocturno";
i18n.zh.np_forecast_btn       = "夜间分析";

i18n.it.np_forecast_na        = "Analisi notte non disponibile: servono i dati meteo della notte scelta. Controlla di aver impostato una posizione e di essere connesso.";
i18n.en.np_forecast_na        = "Night analysis not available: it needs weather data for the selected night. Make sure a location is set and you're online.";
i18n.es.np_forecast_na        = "Análisis nocturno no disponible: necesita los datos meteorológicos de la noche elegida. Comprueba que has configurado una ubicación y que tienes conexión.";
i18n.zh.np_forecast_na        = "夜间分析不可用：需要所选夜晚的天气数据。请确认已设置位置并已联网。";
// 9.0 — tipo sensore impostato dal sensore scelto nel Setup
i18n.it.sensor_auto_mono  = "Sequenza impostata su sensore Mono dal sensore scelto";
i18n.en.sensor_auto_mono  = "Sequence set to Mono sensor from the selected camera";
i18n.es.sensor_auto_mono  = "Secuencia ajustada a sensor Mono según la cámara elegida";
i18n.zh.sensor_auto_mono  = "已根据所选相机将序列设为黑白传感器";
i18n.it.sensor_auto_color = "Sequenza impostata su sensore a colori (OSC) dal sensore scelto";
i18n.en.sensor_auto_color = "Sequence set to colour (OSC) sensor from the selected camera";
i18n.es.sensor_auto_color = "Secuencia ajustada a sensor a color (OSC) según la cámara elegida";
i18n.zh.sensor_auto_color = "已根据所选相机将序列设为彩色（OSC）传感器";
// 9.x — gain ottimale impostato dalla camera scelta ({g} = gain, {cam} = nome camera)
i18n.it.gain_auto_set  = "Gain impostato a {g}: ottimale per {cam} (basso rumore). Dark e bias allineati.";
i18n.en.gain_auto_set  = "Gain set to {g}: optimal for {cam} (low noise). Darks and bias aligned.";
i18n.es.gain_auto_set  = "Gain ajustado a {g}: óptimo para {cam} (bajo ruido). Darks y bias alineados.";
i18n.zh.gain_auto_set  = "增益已设为 {g}：{cam} 的最佳值（低噪声）。暗场和偏置场已同步。";
i18n.it.gain_auto_nina = "Gain: Auto — per questa camera verrà usato il valore impostato in N.I.N.A.";
i18n.en.gain_auto_nina = "Gain: Auto — the value set in N.I.N.A. will be used for this camera.";
i18n.es.gain_auto_nina = "Gain: Auto — para esta cámara se usará el valor configurado en N.I.N.A.";
i18n.zh.gain_auto_nina = "增益：自动 — 此相机将使用 N.I.N.A. 中设置的值。";
i18n.it.gain_calib_linked = "Segue il gain dei light: dark e bias devono avere lo stesso gain per la calibrazione";
i18n.en.gain_calib_linked = "Follows the lights' gain: darks and bias must have the same gain for calibration";
i18n.es.gain_calib_linked = "Sigue el gain de los lights: darks y bias deben tener el mismo gain para la calibración";
i18n.zh.gain_calib_linked = "跟随亮场增益：暗场和偏置场必须与亮场增益相同才能校准";
// 9.x — tooltip "Posa minima consigliata" (finestra Configurazione Filtro Narrowband)
i18n.it.filter_min_exp_tip = "<b>Posa minima consigliata</b>: la durata più breve di ogni singola posa perché il rumore di lettura della camera diventi trascurabile rispetto alla luce del fondo cielo (meno del 5% di rumore in più). Dipende da Bortle, rapporto focale, filtro e sensore. Pose più lunghe vanno bene; pose più corte aggiungono rumore. Il valore è calcolato per il gain a basso rumore (HCG): a gain 0 la posa minima è molto più lunga.";
i18n.en.filter_min_exp_tip = "<b>Recommended minimum exposure</b>: the shortest duration of each single sub for the camera's read noise to become negligible compared with the sky background light (less than 5% extra noise). It depends on Bortle class, focal ratio, filter and sensor. Longer subs are fine; shorter subs add noise. The value is computed for the low-noise gain (HCG): at gain 0 the minimum exposure is much longer.";
i18n.es.filter_min_exp_tip = "<b>Exposición mínima recomendada</b>: la duración más corta de cada toma individual para que el ruido de lectura de la cámara sea despreciable frente a la luz del fondo de cielo (menos del 5% de ruido adicional). Depende de la clase Bortle, la relación focal, el filtro y el sensor. Las tomas más largas están bien; las más cortas añaden ruido. El valor se calcula para el gain de bajo ruido (HCG): con gain 0 la exposición mínima es mucho más larga.";
i18n.zh.filter_min_exp_tip = "<b>建议最短曝光</b>：每张单帧的最短时长，使相机读出噪声相对于天空背景光可以忽略（噪声增加不到 5%）。它取决于波特尔等级、焦比、滤镜和传感器。更长的单帧没有问题；更短的单帧会增加噪声。该值按低噪声增益（HCG）计算：在增益 0 时最短曝光会长得多。";

i18n.it.np_ok                 = "OK";
i18n.en.np_ok                 = "OK";
i18n.es.np_ok                 = "OK";
i18n.zh.np_ok                 = "确定";

// ── A15: avvisi del simulatore FOV (immagini del cielo) ──
i18n.it.fov_sky_src_badge  = "Immagini: {src} · CDS non disponibile";
i18n.en.fov_sky_src_badge  = "Images: {src} · CDS unavailable";
i18n.es.fov_sky_src_badge  = "Imágenes: {src} · CDS no disponible";
i18n.zh.fov_sky_src_badge  = "图像：{src} · CDS 不可用";
i18n.it.fov_sky_na_title   = "Immagini del cielo non disponibili";
i18n.en.fov_sky_na_title   = "Sky images unavailable";
i18n.es.fov_sky_na_title   = "Imágenes del cielo no disponibles";
i18n.zh.fov_sky_na_title   = "星空图像不可用";
i18n.it.fov_sky_na_msg     = "I server delle immagini (CDS Strasburgo, ESA, NASA/MAST) non rispondono. Il campo inquadrato, gli orari e la sequenza restano validi.";
i18n.en.fov_sky_na_msg     = "The image servers (CDS Strasbourg, ESA, NASA/MAST) are not responding. The framed field, times and sequence remain valid.";
i18n.es.fov_sky_na_msg     = "Los servidores de imágenes (CDS Estrasburgo, ESA, NASA/MAST) no responden. El campo encuadrado, los horarios y la secuencia siguen siendo válidos.";
i18n.zh.fov_sky_na_msg     = "图像服务器（CDS 斯特拉斯堡、ESA、NASA/MAST）无响应。取景视场、时间和拍摄序列仍然有效。";
i18n.it.fov_sky_retry      = "Riprova";
i18n.en.fov_sky_retry      = "Retry";
i18n.es.fov_sky_retry      = "Reintentar";
i18n.zh.fov_sky_retry      = "重试";

// ── Download: testi prima non tradotti ──
i18n.it.export_other_formats = "Altri formati di esportazione";
i18n.en.export_other_formats = "Other export formats";
i18n.es.export_other_formats = "Otros formatos de exportación";
i18n.zh.export_other_formats = "其他导出格式";
i18n.it.nina_sync_label      = "(Sincronizzazione N.I.N.A.)";
i18n.en.nina_sync_label      = "(N.I.N.A. sync)";
i18n.es.nina_sync_label      = "(Sincronización N.I.N.A.)";
i18n.zh.nina_sync_label      = "（N.I.N.A. 同步）";

// ── Audit traduzioni 01/12/2026 — fase 1 (vedi claude/ADP_i18n_audit.md) ──
// Lucchetti della griglia Smart
i18n.it.lock_count       = "Blocca pose";
i18n.en.lock_count       = "Lock frame count";
i18n.es.lock_count       = "Bloquear número de tomas";
i18n.zh.lock_count       = "锁定张数";
i18n.it.lock_secs        = "Blocca secondi";
i18n.en.lock_secs        = "Lock exposure time";
i18n.es.lock_secs        = "Bloquear segundos";
i18n.zh.lock_secs        = "锁定曝光时间";
i18n.it.lock_count_hdr   = "Blocca pose HDR";
i18n.en.lock_count_hdr   = "Lock HDR frame count";
i18n.es.lock_count_hdr   = "Bloquear tomas HDR";
i18n.zh.lock_count_hdr   = "锁定 HDR 张数";
i18n.it.lock_secs_hdr    = "Blocca secondi HDR";
i18n.en.lock_secs_hdr    = "Lock HDR exposure time";
i18n.es.lock_secs_hdr    = "Bloquear segundos HDR";
i18n.zh.lock_secs_hdr    = "锁定 HDR 曝光时间";
// Multinotte
i18n.it.mn_autofill_title = "Genera sequenza ottimale per questa notte";
i18n.en.mn_autofill_title = "Generate the optimal sequence for this night";
i18n.es.mn_autofill_title = "Generar la secuencia óptima para esta noche";
i18n.zh.mn_autofill_title = "为这一夜生成最佳序列";
i18n.it.mn_overflow_warn  = "⚠️ <b>Sforamento!</b> Hai programmato {h}h di pose, ma la finestra utile (da {s} a {e}) dura solo {w}h.";
i18n.en.mn_overflow_warn  = "⚠️ <b>Overrun!</b> You scheduled {h}h of frames, but the usable window ({s} to {e}) lasts only {w}h.";
i18n.es.mn_overflow_warn  = "⚠️ <b>¡Exceso!</b> Has programado {h}h de tomas, pero la ventana útil (de {s} a {e}) dura solo {w}h.";
i18n.zh.mn_overflow_warn  = "⚠️ <b>超时！</b>你安排了 {h} 小时的拍摄，但可用窗口（{s} 至 {e}）只有 {w} 小时。";
i18n.it.mn_night_name     = "Notte {n}";
i18n.en.mn_night_name     = "Night {n}";
i18n.es.mn_night_name     = "Noche {n}";
i18n.zh.mn_night_name     = "第 {n} 夜";
// PRO, finestra "Sequenza vuota"
i18n.it.pro_af_note       = "I trigger AF si configurano nel pannello N.I.N.A. Export qui sotto — i valori sono sincronizzati con la sezione Smart.";
i18n.en.pro_af_note       = "AF triggers are set in the N.I.N.A. Export panel below — values are synced with the Smart section.";
i18n.es.pro_af_note       = "Los disparadores de AF se configuran en el panel N.I.N.A. Export de abajo; los valores están sincronizados con la sección Smart.";
i18n.zh.pro_af_note       = "自动对焦触发条件在下方的 N.I.N.A. 导出面板中设置——数值与 Smart 部分同步。";
i18n.it.empty_seq_title   = "Sequenza vuota";
i18n.en.empty_seq_title   = "Empty sequence";
i18n.es.empty_seq_title   = "Secuencia vacía";
i18n.zh.empty_seq_title   = "序列为空";
i18n.it.empty_seq_msg     = "Non ci sono pose nella sequenza. Imposta le pose per generare l'esportazione";
i18n.en.empty_seq_msg     = "There are no frames in the sequence. Set the frames to generate the export";
i18n.es.empty_seq_msg     = "No hay tomas en la secuencia. Configura las tomas para generar la exportación";
i18n.zh.empty_seq_msg     = "序列中没有拍摄帧。请设置拍摄帧以生成导出文件";
// Database filtri, orizzonte, seeing
i18n.it.filter_db_none    = "— Nessun filtro —";
i18n.en.filter_db_none    = "— No filter —";
i18n.es.filter_db_none    = "— Sin filtro —";
i18n.zh.filter_db_none    = "— 无滤镜 —";
i18n.it.hz_stat_avg       = "Media";
i18n.en.hz_stat_avg       = "Average";
i18n.es.hz_stat_avg       = "Media";
i18n.zh.hz_stat_avg       = "平均";
i18n.it.hz_saved_badge    = "✓ Salvato";
i18n.en.hz_saved_badge    = "✓ Saved";
i18n.es.hz_saved_badge    = "✓ Guardado";
i18n.zh.hz_saved_badge    = "✓ 已保存";
i18n.it.hz_restore_backup_btn  = "↩ Ripristina da backup";
i18n.en.hz_restore_backup_btn  = "↩ Restore from backup";
i18n.es.hz_restore_backup_btn  = "↩ Restaurar desde copia";
i18n.zh.hz_restore_backup_btn  = "↩ 从备份恢复";
i18n.it.hz_restore_backup_note = "Se la cache è stata svuotata, carica il file _backup.json salvato in precedenza";
i18n.en.hz_restore_backup_note = "If the cache was cleared, load the _backup.json file you saved earlier";
i18n.es.hz_restore_backup_note = "Si se ha vaciado la caché, carga el archivo _backup.json guardado anteriormente";
i18n.zh.hz_restore_backup_note = "如果缓存已被清除，请加载之前保存的 _backup.json 文件";
i18n.it.seeing_scale_note = "Scala Antoniadi I–V · pattern di diffrazione simulati";
i18n.en.seeing_scale_note = "Antoniadi scale I–V · simulated diffraction patterns";
i18n.es.seeing_scale_note = "Escala Antoniadi I–V · patrones de difracción simulados";
i18n.zh.seeing_scale_note = "安东尼亚迪等级 I–V · 模拟衍射图样";
// Tooltip (data-i18n-title) e placeholder
i18n.it.tt_version        = "Versione & novità";
i18n.en.tt_version        = "Version & what's new";
i18n.es.tt_version        = "Versión y novedades";
i18n.zh.tt_version        = "版本与新功能";
i18n.it.tt_del_tel        = "Elimina telescopio salvato";
i18n.en.tt_del_tel        = "Delete saved telescope";
i18n.es.tt_del_tel        = "Eliminar telescopio guardado";
i18n.zh.tt_del_tel        = "删除已保存的望远镜";
i18n.it.tt_del_cam        = "Elimina sensore salvato";
i18n.en.tt_del_cam        = "Delete saved sensor";
i18n.es.tt_del_cam        = "Eliminar sensor guardado";
i18n.zh.tt_del_cam        = "删除已保存的传感器";
i18n.it.tt_hz_load        = "Carica orizzonte da file backup";
i18n.en.tt_hz_load        = "Load horizon from backup file";
i18n.es.tt_hz_load        = "Cargar horizonte desde archivo de copia";
i18n.zh.tt_hz_load        = "从备份文件加载地平线";
i18n.it.tt_hz_remove      = "Rimuovi orizzonte personalizzato dal grafico FOV";
i18n.en.tt_hz_remove      = "Remove custom horizon from the FOV chart";
i18n.es.tt_hz_remove      = "Quitar el horizonte personalizado del gráfico FOV";
i18n.zh.tt_hz_remove      = "从 FOV 图表中移除自定义地平线";
i18n.it.tt_open_guide     = "Apri guida";
i18n.en.tt_open_guide     = "Open guide";
i18n.es.tt_open_guide     = "Abrir guía";
i18n.zh.tt_open_guide     = "打开指南";
i18n.it.tt_hz_backup      = "Salva file di backup da ripristinare se la cache viene svuotata";
i18n.en.tt_hz_backup      = "Save a backup file to restore if the cache is cleared";
i18n.es.tt_hz_backup      = "Guardar un archivo de copia para restaurar si se vacía la caché";
i18n.zh.tt_hz_backup      = "保存备份文件，以便缓存被清除时恢复";
i18n.it.ph_cam_name       = "Nome sensore (es. ASI2600MC)";
i18n.en.ph_cam_name       = "Sensor name (e.g. ASI2600MC)";
i18n.es.ph_cam_name       = "Nombre del sensor (p. ej. ASI2600MC)";
i18n.zh.ph_cam_name       = "传感器名称（例如 ASI2600MC）";
i18n.it.ph_tel_name       = 'es. Mio Telescopio 8"';
i18n.en.ph_tel_name       = 'e.g. My Telescope 8"';
i18n.es.ph_tel_name       = 'p. ej. Mi telescopio 8"';
i18n.zh.ph_tel_name       = '例如 我的望远镜 8"';
// Distanza "non disponibile"
i18n.it.dist_na           = "N/D";
i18n.en.dist_na           = "N/A";
i18n.es.dist_na           = "N/D";
i18n.zh.dist_na           = "暂无";

// ── Audit traduzioni 01/12/2026 — fase 2 (vedi claude/ADP_i18n_audit.md) ──
i18n.it.asi_coords = "Coordinate J2000:";
i18n.en.asi_coords = "J2000 coordinates:";
i18n.es.asi_coords = "Coordenadas J2000:";
i18n.zh.asi_coords = "J2000 坐标：";
i18n.it.asi_angle = "Angle suggerito:";
i18n.en.asi_angle = "Suggested angle:";
i18n.es.asi_angle = "Ángulo sugerido:";
i18n.zh.asi_angle = "建议角度：";
i18n.it.asi_plan = "Piano di scatto:";
i18n.en.asi_plan = "Shooting plan:";
i18n.es.asi_plan = "Plan de captura:";
i18n.zh.asi_plan = "拍摄计划：";
i18n.it.asi_csv = "CSV per ASIAIR:";
i18n.en.asi_csv = "CSV for ASIAIR:";
i18n.es.asi_csv = "CSV para ASIAIR:";
i18n.zh.asi_csv = "ASIAIR 用 CSV：";
i18n.it.mos_dossier_title = "=== DOSSIER MOSAICO ===";
i18n.en.mos_dossier_title = "=== MOSAIC DOSSIER ===";
i18n.es.mos_dossier_title = "=== DOSIER DEL MOSAICO ===";
i18n.zh.mos_dossier_title = "=== 拼接档案 ===";
i18n.it.mos_panels = "PANNELLI";
i18n.en.mos_panels = "PANELS";
i18n.es.mos_panels = "PANELES";
i18n.zh.mos_panels = "面板";
i18n.it.mos_panels_total = "({n} totali)";
i18n.en.mos_panels_total = "({n} total)";
i18n.es.mos_panels_total = "({n} en total)";
i18n.zh.mos_panels_total = "（共 {n} 块）";
i18n.it.mos_overlap = "SOVRAPPOSIZIONE";
i18n.en.mos_overlap = "OVERLAP";
i18n.es.mos_overlap = "SOLAPAMIENTO";
i18n.zh.mos_overlap = "重叠";
i18n.it.mos_total_time = "TEMPO TOTALE";
i18n.en.mos_total_time = "TOTAL TIME";
i18n.es.mos_total_time = "TIEMPO TOTAL";
i18n.zh.mos_total_time = "总时间";
i18n.it.mos_strategy = "--- STRATEGIA SINGOLO PANNELLO ---";
i18n.en.mos_strategy = "--- SINGLE PANEL STRATEGY ---";
i18n.es.mos_strategy = "--- ESTRATEGIA POR PANEL ---";
i18n.zh.mos_strategy = "--- 单面板策略 ---";
i18n.it.mos_panel_time_max = "Tempo max a pannello";
i18n.en.mos_panel_time_max = "Max time per panel";
i18n.es.mos_panel_time_max = "Tiempo máx. por panel";
i18n.zh.mos_panel_time_max = "每块最长时间";
i18n.it.mos_dither_every = "Ogni {n} scatti";
i18n.en.mos_dither_every = "Every {n} frames";
i18n.es.mos_dither_every = "Cada {n} tomas";
i18n.zh.mos_dither_every = "每 {n} 帧";
i18n.it.mos_dither_off = "Disattivato";
i18n.en.mos_dither_off = "Off";
i18n.es.mos_dither_off = "Desactivado";
i18n.zh.mos_dither_off = "关闭";
i18n.it.mos_plan = "--- PIANO DI SCATTO ---";
i18n.en.mos_plan = "--- SHOOTING PLAN ---";
i18n.es.mos_plan = "--- PLAN DE CAPTURA ---";
i18n.zh.mos_plan = "--- 拍摄计划 ---";
i18n.it.mos_grid = "Griglia:";
i18n.en.mos_grid = "Grid:";
i18n.es.mos_grid = "Cuadrícula:";
i18n.zh.mos_grid = "网格：";
i18n.it.mos_total_time_lbl = "Tempo Totale:";
i18n.en.mos_total_time_lbl = "Total time:";
i18n.es.mos_total_time_lbl = "Tiempo total:";
i18n.zh.mos_total_time_lbl = "总时间：";
i18n.it.mos_panel_time_lbl = "Tempo a Pannello:";
i18n.en.mos_panel_time_lbl = "Time per panel:";
i18n.es.mos_panel_time_lbl = "Tiempo por panel:";
i18n.zh.mos_panel_time_lbl = "每块时间：";
i18n.it.hz_points = "{n} punti";
i18n.en.hz_points = "{n} points";
i18n.es.hz_points = "{n} puntos";
i18n.zh.hz_points = "{n} 个点";
i18n.it.hz_click_change = "clicca per cambiare";
i18n.en.hz_click_change = "click to change";
i18n.es.hz_click_change = "haz clic para cambiar";
i18n.zh.hz_click_change = "点击更换";
i18n.it.hz_geo_unsupported = "Geolocalizzazione non supportata dal browser.";
i18n.en.hz_geo_unsupported = "Geolocation is not supported by the browser.";
i18n.es.hz_geo_unsupported = "El navegador no admite la geolocalización.";
i18n.zh.hz_geo_unsupported = "浏览器不支持地理定位。";
i18n.it.hz_geo_error = "Impossibile ottenere la posizione: ";
i18n.en.hz_geo_error = "Unable to get the position: ";
i18n.es.hz_geo_error = "No se puede obtener la posición: ";
i18n.zh.hz_geo_error = "无法获取位置：";
i18n.it.hz_no_profile = "Nessun profilo rilevato. Esegui prima il rilevamento orizzonte.";
i18n.en.hz_no_profile = "No profile detected. Run the horizon detection first.";
i18n.es.hz_no_profile = "No se ha detectado ningún perfil. Ejecuta primero la detección del horizonte.";
i18n.zh.hz_no_profile = "未检测到轮廓。请先运行地平线检测。";
i18n.it.hz_backup_invalid = "File non valido. Usa un file backup_horizon.json generato da AstroDashboard PRO.";
i18n.en.hz_backup_invalid = "Invalid file. Use a backup_horizon.json file generated by AstroDashboard PRO.";
i18n.es.hz_backup_invalid = "Archivo no válido. Usa un archivo backup_horizon.json generado por AstroDashboard PRO.";
i18n.zh.hz_backup_invalid = "文件无效。请使用由 AstroDashboard PRO 生成的 backup_horizon.json 文件。";
i18n.it.hz_restored = "✓ Orizzonte ripristinato: {name} · {n} punti — applicato al FOV";
i18n.en.hz_restored = "✓ Horizon restored: {name} · {n} points — applied to the FOV";
i18n.es.hz_restored = "✓ Horizonte restaurado: {name} · {n} puntos — aplicado al FOV";
i18n.zh.hz_restored = "✓ 地平线已恢复：{name} · {n} 个点——已应用到 FOV";
i18n.it.hz_unnamed = "senza nome";
i18n.en.hz_unnamed = "unnamed";
i18n.es.hz_unnamed = "sin nombre";
i18n.zh.hz_unnamed = "未命名";
i18n.it.hz_backup_read_err = "Errore nel leggere il file di backup.";
i18n.en.hz_backup_read_err = "Error reading the backup file.";
i18n.es.hz_backup_read_err = "Error al leer el archivo de copia.";
i18n.zh.hz_backup_read_err = "读取备份文件时出错。";
i18n.it.simbad_unreachable = "❌ SIMBAD non raggiungibile. Controlla la connessione.";
i18n.en.simbad_unreachable = "❌ SIMBAD unreachable. Check your connection.";
i18n.es.simbad_unreachable = "❌ SIMBAD no disponible. Comprueba la conexión.";
i18n.zh.simbad_unreachable = "❌ 无法连接 SIMBAD。请检查网络连接。";
i18n.it.gallery_loading = "Caricamento...";
i18n.en.gallery_loading = "Loading...";
i18n.es.gallery_loading = "Cargando...";
i18n.zh.gallery_loading = "加载中...";
i18n.it.gallery_unavailable = "Immagini non disponibili";
i18n.en.gallery_unavailable = "Images not available";
i18n.es.gallery_unavailable = "Imágenes no disponibles";
i18n.zh.gallery_unavailable = "图像不可用";
i18n.it.gallery_none = "Nessuna immagine trovata";
i18n.en.gallery_none = "No images found";
i18n.es.gallery_none = "No se encontraron imágenes";
i18n.zh.gallery_none = "未找到图像";
i18n.it.uimg_upload = "Carica la tua foto";
i18n.en.uimg_upload = "Upload your photo";
i18n.es.uimg_upload = "Sube tu foto";
i18n.zh.uimg_upload = "上传你的照片";
i18n.it.uimg_delete = "Rimuovi foto personale";
i18n.en.uimg_delete = "Remove personal photo";
i18n.es.uimg_delete = "Quitar foto personal";
i18n.zh.uimg_delete = "移除个人照片";
i18n.it.uimg_sub = "Foto personale";
i18n.en.uimg_sub = "Personal photo";
i18n.es.uimg_sub = "Foto personal";
i18n.zh.uimg_sub = "个人照片";
i18n.it.uimg_sub_for = "Foto personale per {name}";
i18n.en.uimg_sub_for = "Personal photo for {name}";
i18n.es.uimg_sub_for = "Foto personal de {name}";
i18n.zh.uimg_sub_for = "{name} 的个人照片";
i18n.it.uimg_sub_default = "Foto personale per questo oggetto";
i18n.en.uimg_sub_default = "Personal photo for this object";
i18n.es.uimg_sub_default = "Foto personal de este objeto";
i18n.zh.uimg_sub_default = "此天体的个人照片";
i18n.it.uimg_drop = "Trascina qui la tua foto oppure";
i18n.en.uimg_drop = "Drag your photo here or";
i18n.es.uimg_drop = "Arrastra aquí tu foto o";
i18n.zh.uimg_drop = "将照片拖到此处，或";
i18n.it.uimg_fmt_title = "Formato consigliato";
i18n.en.uimg_fmt_title = "Recommended format";
i18n.es.uimg_fmt_title = "Formato recomendado";
i18n.zh.uimg_fmt_title = "推荐格式";
i18n.it.uimg_max_weight = "Peso massimo";
i18n.en.uimg_max_weight = "Maximum size";
i18n.es.uimg_max_weight = "Tamaño máximo";
i18n.zh.uimg_max_weight = "最大文件大小";
i18n.it.uimg_formats = "Formati";
i18n.en.uimg_formats = "Formats";
i18n.es.uimg_formats = "Formatos";
i18n.zh.uimg_formats = "格式";
i18n.it.uimg_auto_resize = "L'immagine verrà ridimensionata automaticamente prima del salvataggio.";
i18n.en.uimg_auto_resize = "The image will be resized automatically before saving.";
i18n.es.uimg_auto_resize = "La imagen se redimensionará automáticamente antes de guardarla.";
i18n.zh.uimg_auto_resize = "图像将在保存前自动调整大小。";
i18n.it.uimg_choose = "Scegli file";
i18n.en.uimg_choose = "Choose file";
i18n.es.uimg_choose = "Elegir archivo";
i18n.zh.uimg_choose = "选择文件";
i18n.it.uimg_save = "✓ Salva foto";
i18n.en.uimg_save = "✓ Save photo";
i18n.es.uimg_save = "✓ Guardar foto";
i18n.zh.uimg_save = "✓ 保存照片";
i18n.it.uimg_saved = "📸 Foto personale salvata!";
i18n.en.uimg_saved = "📸 Personal photo saved!";
i18n.es.uimg_saved = "📸 ¡Foto personal guardada!";
i18n.zh.uimg_saved = "📸 个人照片已保存！";
i18n.it.uimg_not_image = "Il file selezionato non è un'immagine.<br>Usa un file <b>JPG, PNG</b> o <b>WEBP</b>.";
i18n.en.uimg_not_image = "The selected file is not an image.<br>Use a <b>JPG, PNG</b> or <b>WEBP</b> file.";
i18n.es.uimg_not_image = "El archivo seleccionado no es una imagen.<br>Usa un archivo <b>JPG, PNG</b> o <b>WEBP</b>.";
i18n.zh.uimg_not_image = "所选文件不是图像。<br>请使用 <b>JPG、PNG</b> 或 <b>WEBP</b> 文件。";
i18n.it.uimg_too_heavy = "<b>File troppo pesante</b> ({mb} MB — limite {max} MB).";
i18n.en.uimg_too_heavy = "<b>File too large</b> ({mb} MB — limit {max} MB).";
i18n.es.uimg_too_heavy = "<b>Archivo demasiado pesado</b> ({mb} MB — límite {max} MB).";
i18n.zh.uimg_too_heavy = "<b>文件过大</b>（{mb} MB——上限 {max} MB）。";
i18n.it.uimg_prepare = "Prepara la foto con le dimensioni corrette:";
i18n.en.uimg_prepare = "Prepare the photo with the correct size:";
i18n.es.uimg_prepare = "Prepara la foto con el tamaño correcto:";
i18n.zh.uimg_prepare = "请按正确尺寸准备照片：";
i18n.it.uimg_resize_with = "Puoi ridimensionarla gratuitamente con:";
i18n.en.uimg_resize_with = "You can resize it for free with:";
i18n.es.uimg_resize_with = "Puedes redimensionarla gratis con:";
i18n.zh.uimg_resize_with = "可以使用以下工具免费调整大小：";
i18n.it.uimg_too_big = "<b>Immagine troppo grande</b> ({w} × {h} px).";
i18n.en.uimg_too_big = "<b>Image too large</b> ({w} × {h} px).";
i18n.es.uimg_too_big = "<b>Imagen demasiado grande</b> ({w} × {h} px).";
i18n.zh.uimg_too_big = "<b>图像尺寸过大</b>（{w} × {h} px）。";
i18n.it.uimg_resize_to = "Ridimensionala a {size} prima di caricarla.";
i18n.en.uimg_resize_to = "Resize it to {size} before uploading.";
i18n.es.uimg_resize_to = "Redimensiónala a {size} antes de subirla.";
i18n.zh.uimg_resize_to = "上传前请将其调整为 {size}。";
i18n.it.uimg_use_tools = "Usa {tools} (gratuiti, online).";
i18n.en.uimg_use_tools = "Use {tools} (free, online).";
i18n.es.uimg_use_tools = "Usa {tools} (gratuitos, en línea).";
i18n.zh.uimg_use_tools = "可使用 {tools}（免费在线工具）。";
i18n.it.coord_invalid = "Coordinate non valide. Formati accettati:";
i18n.en.coord_invalid = "Invalid coordinates. Accepted:";
i18n.es.coord_invalid = "Coordenadas no válidas. Formatos aceptados:";
i18n.zh.coord_invalid = "坐标无效。可接受的格式：";
i18n.it.filter_db_generic_dual = "Generico Dual-band 7nm";
i18n.en.filter_db_generic_dual = "Generic Dual-band 7nm";
i18n.es.filter_db_generic_dual = "Dual-band genérico 7nm";
i18n.zh.filter_db_generic_dual = "通用 双窄带 7nm";
i18n.it.filter_db_generic_oiiisii = "Generico OIII+SII 7nm";
i18n.en.filter_db_generic_oiiisii = "Generic OIII+SII 7nm";
i18n.es.filter_db_generic_oiiisii = "OIII+SII genérico 7nm";
i18n.zh.filter_db_generic_oiiisii = "通用 OIII+SII 7nm";
// Locale per le date (EN resta en-US come prima)
function adpDateLocale() { return ({ it: 'it-IT', es: 'es-ES', zh: 'zh-CN' })[lang] || 'en-US'; }

// Distanza dei DSO nella lingua corrente.
// I dati (database.js, SIMBAD in planetarium.js) sono in italiano: "11.7 Milioni a.l." (punto = decimale),
// "1.344 a.l." (punto = migliaia), "4890 a.l.", "N/D". In italiano il testo resta invariato;
// un formato non riconosciuto viene restituito così com'è.
function formatDist(s) {
    if (s === undefined || s === null) return '--';
    s = String(s).trim();
    if (!s || s === '--') return s || '--';
    if (s === 'N/D') return t('dist_na');
    if (lang === 'it') return s;
    let m = s.match(/^([\d.,]+)\s*milioni\s*a\.\s*l\.?$/i);
    if (m) {
        let v = parseFloat(m[1].replace(',', '.'));
        if (isNaN(v)) return s;
        if (lang === 'zh') return v >= 100 ? (Math.round(v * 100) / 10000) + ' 亿光年' : (Math.round(v * 10000) / 100) + ' 万光年';
        if (lang === 'es') return v.toLocaleString('es-ES') + ' millones a.l.';
        return v.toLocaleString('en-US') + ' million ly';
    }
    m = s.match(/^([\d.]+)\s*a\.\s*l\.?$/i);
    if (m) {
        let txt = m[1];
        let n = /^\d{1,3}(\.\d{3})+$/.test(txt) ? parseInt(txt.replace(/\./g, ''), 10) : parseFloat(txt);
        if (isNaN(n)) return s;
        if (lang === 'zh') return n.toLocaleString('zh-CN') + ' 光年';
        if (lang === 'es') return n.toLocaleString('es-ES') + ' a.l.';
        return n.toLocaleString('en-US') + ' ly';
    }
    return s;
}
i18n.it.fov_sky_off_title  = "Sei offline";
i18n.en.fov_sky_off_title  = "You are offline";
i18n.es.fov_sky_off_title  = "Estás sin conexión";
i18n.zh.fov_sky_off_title  = "您处于离线状态";
i18n.it.fov_sky_off_msg    = "Le immagini del cielo richiedono una connessione. Tutti i calcoli dell'app funzionano normalmente.";
i18n.en.fov_sky_off_msg    = "Sky images require a connection. All app calculations work normally.";
i18n.es.fov_sky_off_msg    = "Las imágenes del cielo requieren conexión. Todos los cálculos de la app funcionan con normalidad.";
i18n.zh.fov_sky_off_msg    = "星空图像需要网络连接。应用的所有计算均正常运行。";

// ── Preset telescopio/camera modificato a mano (equipment.js, _adpPreset*) ──
i18n.it.preset_custom  = "✎ Personalizzato";
i18n.en.preset_custom  = "✎ Custom";
i18n.es.preset_custom  = "✎ Personalizado";
i18n.zh.preset_custom  = "✎ 自定义";
i18n.it.preset_mod_tel = "Stai modificando i valori preimpostati del telescopio \"{name}\" (ora {f} mm, Ø {d} mm, f/{r}). Campo inquadrato, rapporto focale e tempi useranno questi valori; la stima dell'autofocus userà parametri ottici standard. Ti consigliamo di salvarlo come telescopio personalizzato (Salva).";
i18n.en.preset_mod_tel = "You are changing the preset values of the telescope \"{name}\" (now {f} mm, Ø {d} mm, f/{r}). Field of view, focal ratio and timings will use these values; the autofocus estimate will use standard optical parameters. We recommend saving it as a custom telescope (Save).";
i18n.es.preset_mod_tel = "Estás modificando los valores predefinidos del telescopio \"{name}\" (ahora {f} mm, Ø {d} mm, f/{r}). Campo de visión, relación focal y tiempos usarán estos valores; la estimación del autoenfoque usará parámetros ópticos estándar. Te recomendamos guardarlo como telescopio personalizado (Guardar).";
i18n.zh.preset_mod_tel = "您正在修改望远镜“{name}”的预设参数（当前 {f} mm，Ø {d} mm，f/{r}）。视场、焦比和时间将使用这些数值；自动对焦估算将使用标准光学参数。建议将其保存为自定义望远镜（保存）。";
i18n.it.preset_mod_cam = "Stai modificando i valori preimpostati del sensore \"{name}\" (ora {w} × {h} mm, pixel {p} µm). Campo inquadrato, campionamento, rumore di lettura e posa minima verranno calcolati con questi valori. Ti consigliamo di salvarlo come sensore personalizzato (Salva).";
i18n.en.preset_mod_cam = "You are changing the preset values of the sensor \"{name}\" (now {w} × {h} mm, pixel {p} µm). Field of view, sampling, read noise and minimum exposure will be calculated with these values. We recommend saving it as a custom sensor (Save).";
i18n.es.preset_mod_cam = "Estás modificando los valores predefinidos del sensor \"{name}\" (ahora {w} × {h} mm, píxel {p} µm). Campo de visión, muestreo, ruido de lectura y exposición mínima se calcularán con estos valores. Te recomendamos guardarlo como sensor personalizado (Guardar).";
i18n.zh.preset_mod_cam = "您正在修改传感器“{name}”的预设参数（当前 {w} × {h} mm，像素 {p} µm）。视场、采样、读出噪声和最短曝光将使用这些数值计算。建议将其保存为自定义传感器（保存）。";

// ── Avvisi meteo specifici (weather.js, scaricaDatiPrevisionali) ──
i18n.it.meteo_err_service     = "⚠️ Open-Meteo sovraccarico o in errore: non dipende dall'app. Riprova tra poco.";
i18n.en.meteo_err_service     = "⚠️ Open-Meteo overloaded or failing: not an app problem. Try again shortly.";
i18n.es.meteo_err_service     = "⚠️ Open-Meteo saturado o con errores: no depende de la app. Inténtalo en breve.";
i18n.zh.meteo_err_service     = "⚠️ Open-Meteo 过载或出错：与应用无关，请稍后重试。";
i18n.it.meteo_err_unreachable = "⚠️ Open-Meteo non risponde. Se sei connesso, riprova tra poco.";
i18n.en.meteo_err_unreachable = "⚠️ Open-Meteo is not responding. If you are online, try again shortly.";
i18n.es.meteo_err_unreachable = "⚠️ Open-Meteo no responde. Si tienes conexión, inténtalo en breve.";
i18n.zh.meteo_err_unreachable = "⚠️ Open-Meteo 无响应。如已联网，请稍后重试。";
i18n.it.meteo_err_offline     = "❌ Nessuna connessione Internet: meteo non scaricabile.";
i18n.en.meteo_err_offline     = "❌ No Internet connection: weather data unavailable.";
i18n.es.meteo_err_offline     = "❌ Sin conexión a Internet: no se puede descargar el tiempo.";
i18n.zh.meteo_err_offline     = "❌ 无网络连接：无法下载天气数据。";
i18n.it.meteo_err_unexpected  = "❌ Errore imprevisto nei dati meteo. Riprova tra poco.";
i18n.en.meteo_err_unexpected  = "❌ Unexpected error in weather data. Try again shortly.";
i18n.es.meteo_err_unexpected  = "❌ Error inesperado en los datos meteorológicos. Inténtalo en breve.";
i18n.zh.meteo_err_unexpected  = "❌ 天气数据出现意外错误，请稍后重试。";

// ── Filtro OSC antinquinamento a banda larga e infrarosso (smart.js, finestra del filtro) ──
i18n.it.filter_osc_lp     = "Antinquinamento a banda larga";
i18n.en.filter_osc_lp     = "Broadband light pollution";
i18n.es.filter_osc_lp     = "Anticontaminación de banda ancha";
i18n.zh.filter_osc_lp     = "宽带抗光害";
i18n.it.filter_ir_q       = "⚠️ Questo filtro ha una banda infrarossa: la tua camera la vede?";
i18n.en.filter_ir_q       = "⚠️ This filter has an infrared band: does your camera see it?";
i18n.es.filter_ir_q       = "⚠️ Este filtro tiene una banda infrarroja: ¿tu cámara la ve?";
i18n.zh.filter_ir_q       = "⚠️ 该滤镜带有红外波段：你的相机能感应到吗？";
i18n.it.filter_ir_yes     = "Sì — vetro AR";
i18n.en.filter_ir_yes     = "Yes — AR window";
i18n.es.filter_ir_yes     = "Sí — ventana AR";
i18n.zh.filter_ir_yes     = "是 — AR 保护窗";
i18n.it.filter_ir_no      = "No — vetro IR-cut";
i18n.en.filter_ir_no      = "No — IR-cut window";
i18n.es.filter_ir_no      = "No — ventana IR-cut";
i18n.zh.filter_ir_no      = "否 — IR-cut 保护窗";
i18n.it.filter_ir_unknown = "Non so";
i18n.en.filter_ir_unknown = "I don't know";
i18n.es.filter_ir_unknown = "No lo sé";
i18n.zh.filter_ir_unknown = "不确定";
i18n.it.filter_ir_note_si    = "Più di metà della luce arriva dalla banda infrarossa (766–910 nm): utile sulle galassie, perché i LED vi emettono poco.";
i18n.en.filter_ir_note_si    = "More than half of the light comes through the infrared band (766–910 nm): useful on galaxies, as LEDs emit little there.";
i18n.es.filter_ir_note_si    = "Más de la mitad de la luz llega por la banda infrarroja (766–910 nm): útil en galaxias, porque los LED emiten poco ahí.";
i18n.zh.filter_ir_note_si    = "一半以上的光来自红外波段（766–910 nm）：对星系有用，因为 LED 在该波段发光很少。";
i18n.it.filter_ir_note_no    = "Senza infrarosso il filtro lascia passare solo ≈ 85 nm di luce visibile: sulle galassie rende poco.";
i18n.en.filter_ir_note_no    = "Without infrared the filter passes only ≈ 85 nm of visible light: limited benefit on galaxies.";
i18n.es.filter_ir_note_no    = "Sin infrarrojo el filtro deja pasar solo ≈ 85 nm de luz visible: rinde poco en galaxias.";
i18n.zh.filter_ir_note_no    = "没有红外时，滤镜仅通过约 85 nm 的可见光：对星系效果有限。";
i18n.it.filter_ir_note_nonso = "Cerca \"protective window\" nella scheda della camera: AR = sì, IR-cut = no. Cambia posa minima e consigli; finché non rispondi si usa il caso senza infrarosso.";
i18n.en.filter_ir_note_nonso = "Look for \"protective window\" in your camera specs: AR = yes, IR-cut = no. It changes minimum exposure and advice; until you answer, no infrared is assumed.";
i18n.es.filter_ir_note_nonso = "Busca \"protective window\" en la ficha de la cámara: AR = sí, IR-cut = no. Cambia la exposición mínima y los consejos; mientras no respondas se supone sin infrarrojo.";
i18n.zh.filter_ir_note_nonso = "在相机规格中查找“protective window”：AR = 是，IR-cut = 否。这会影响最短曝光和建议；未回答前按无红外计算。";
i18n.it.filter_lp_bw_note    = "banda per pixel ≈ {n} nm, stima dalla curva del produttore";
i18n.en.filter_lp_bw_note    = "≈ {n} nm per pixel, estimated from the manufacturer's curve";
i18n.es.filter_lp_bw_note    = "≈ {n} nm por píxel, estimación a partir de la curva del fabricante";
i18n.zh.filter_lp_bw_note    = "每像素约 {n} nm，根据厂商曲线估算";
i18n.it.filter_ir_q_si = "✅ La tua camera vede l'infrarosso";
i18n.en.filter_ir_q_si = "✅ Your camera sees infrared";
i18n.es.filter_ir_q_si = "✅ Tu cámara ve el infrarrojo";
i18n.zh.filter_ir_q_si = "✅ 你的相机能感应红外";
i18n.it.filter_ir_q_no = "✅ La tua camera non vede l'infrarosso";
i18n.en.filter_ir_q_no = "✅ Your camera does not see infrared";
i18n.es.filter_ir_q_no = "✅ Tu cámara no ve el infrarrojo";
i18n.zh.filter_ir_q_no = "✅ 你的相机不感应红外";
// ── Nomi filtro non assegnati (30/11/2026): avvisi export/report e nota nel report ──
i18n.it.nina_std_names_exp = "Filtri senza nome ({f}): esportati con i nomi standard, verificali in N.I.N.A.";
i18n.en.nina_std_names_exp = "Unnamed filters ({f}): exported with standard names, check them in N.I.N.A.";
i18n.es.nina_std_names_exp = "Filtros sin nombre ({f}): exportados con nombres estándar, verifícalos en N.I.N.A.";
i18n.zh.nina_std_names_exp = "未命名的滤镜（{f}）：已使用标准名称导出，请在 N.I.N.A. 中核对。";
i18n.it.nina_std_names_rpt = "Filtri senza nome ({f}): usati i nomi standard.";
i18n.en.nina_std_names_rpt = "Unnamed filters ({f}): standard names used.";
i18n.es.nina_std_names_rpt = "Filtros sin nombre ({f}): se usan los nombres estándar.";
i18n.zh.nina_std_names_rpt = "未命名的滤镜（{f}）：已使用标准名称。";
i18n.it.rpt_std_names_note = "Nomi filtro non assegnati: {f}. Nel report e nel file N.I.N.A. sono usati i nomi standard.";
i18n.en.rpt_std_names_note = "Filter names not assigned: {f}. Standard names are used in the report and in the N.I.N.A. file.";
i18n.es.rpt_std_names_note = "Nombres de filtro no asignados: {f}. En el informe y en el archivo N.I.N.A. se usan los nombres estándar.";
i18n.zh.rpt_std_names_note = "未指定滤镜名称：{f}。报告和 N.I.N.A. 文件中使用标准名称。";
// ── Smart telescope nel Setup (30/11/2026): menu, riquadro, popup ──
i18n.it.smart_group = "Smart telescope";
i18n.en.smart_group = "Smart telescopes";
i18n.es.smart_group = "Telescopios inteligentes";
i18n.zh.smart_group = "智能望远镜";
i18n.it.smart_sensors_group = "Sensori integrati (smart telescope)";
i18n.en.smart_sensors_group = "Built-in sensors (smart telescopes)";
i18n.es.smart_sensors_group = "Sensores integrados (telescopios inteligentes)";
i18n.zh.smart_sensors_group = "内置传感器（智能望远镜）";
i18n.it.smart_notice = "Smart telescope: sensore integrato {cam} impostato automaticamente, campi bloccati.";
i18n.en.smart_notice = "Smart telescope: built-in sensor {cam} set automatically, fields locked.";
i18n.es.smart_notice = "Telescopio inteligente: sensor integrado {cam} configurado automáticamente, campos bloqueados.";
i18n.zh.smart_notice = "智能望远镜：已自动设置内置传感器 {cam}，参数已锁定。";
i18n.it.smart_info = "Info";
i18n.en.smart_info = "Info";
i18n.es.smart_info = "Info";
i18n.zh.smart_info = "说明";
i18n.it.smart_locked_tip = "Valore dello smart telescope. Per modificarlo: ℹ️ Info → «Crea personalizzato da questo modello».";
i18n.en.smart_locked_tip = "Smart telescope value. To change it: ℹ️ Info → ‘Create custom from this model’.";
i18n.es.smart_locked_tip = "Valor del telescopio inteligente. Para cambiarlo: ℹ️ Info → «Crear personalizado a partir de este modelo».";
i18n.zh.smart_locked_tip = "智能望远镜的数值。如需修改：ℹ️ 说明 → 「基于此型号创建自定义」。";
i18n.it.smart_pop_title = "Smart telescope: {tel}";
i18n.en.smart_pop_title = "Smart telescope: {tel}";
i18n.es.smart_pop_title = "Telescopio inteligente: {tel}";
i18n.zh.smart_pop_title = "智能望远镜：{tel}";
i18n.it.smart_pop_p1 = "Il sensore è integrato nel telescopio: l’app ha impostato automaticamente <b>{cam}</b> ({w} × {h} mm, pixel {p} µm, colore).";
i18n.en.smart_pop_p1 = "The sensor is built into the telescope: the app has automatically set <b>{cam}</b> ({w} × {h} mm, {p} µm pixels, color).";
i18n.es.smart_pop_p1 = "El sensor está integrado en el telescopio: la app ha configurado automáticamente <b>{cam}</b> ({w} × {h} mm, píxel de {p} µm, color).";
i18n.zh.smart_pop_p1 = "传感器内置于望远镜中：应用已自动设置 <b>{cam}</b>（{w} × {h} mm，像素 {p} µm，彩色）。";
i18n.it.smart_pop_p2 = "Telescopio e sensore sono bloccati, così FOV e Analisi Strategica usano sempre i dati corretti.";
i18n.en.smart_pop_p2 = "Telescope and sensor are locked, so the FOV and Strategic Analysis always use the correct data.";
i18n.es.smart_pop_p2 = "Telescopio y sensor están bloqueados, así el FOV y el Análisis Estratégico usan siempre los datos correctos.";
i18n.zh.smart_pop_p2 = "望远镜和传感器已锁定，因此视场和策略分析始终使用正确的数据。";
i18n.it.smart_pop_tip = "💡 Vuoi valori diversi? Con «Crea personalizzato da questo modello» i campi si sbloccano già compilati: modificali e usa i pulsanti «Salva» del Setup per creare un <b>telescopio personalizzato</b> e un <b>sensore personalizzato</b>. Li ritrovi in «I miei telescopi» e «I miei sensori».";
i18n.en.smart_pop_tip = "💡 Need different values? With ‘Create custom from this model’ the fields unlock already filled in: edit them and use the Setup ‘Save’ buttons to create a <b>custom telescope</b> and a <b>custom sensor</b>. You will find them under ‘My telescopes’ and ‘My sensors’.";
i18n.es.smart_pop_tip = "💡 ¿Quieres valores distintos? Con «Crear personalizado a partir de este modelo» los campos se desbloquean ya rellenados: modifícalos y usa los botones «Guardar» del Setup para crear un <b>telescopio personalizado</b> y un <b>sensor personalizado</b>. Los encontrarás en «Mis telescopios» y «Mis sensores».";
i18n.zh.smart_pop_tip = "💡 需要不同的数值？点击「基于此型号创建自定义」后，参数会解锁并保留当前数值：修改后使用设置中的「保存」按钮，创建<b>自定义望远镜</b>和<b>自定义传感器</b>。它们会出现在「我的望远镜」和「我的传感器」中。";
i18n.it.smart_pop_nomore = "Non mostrare più questo messaggio";
i18n.en.smart_pop_nomore = "Don’t show this message again";
i18n.es.smart_pop_nomore = "No volver a mostrar este mensaje";
i18n.zh.smart_pop_nomore = "不再显示此消息";
i18n.it.smart_pop_ok = "Ho capito";
i18n.en.smart_pop_ok = "Got it";
i18n.es.smart_pop_ok = "Entendido";
i18n.zh.smart_pop_ok = "知道了";
i18n.it.smart_pop_custom = "Crea personalizzato da questo modello";
i18n.en.smart_pop_custom = "Create custom from this model";
i18n.es.smart_pop_custom = "Crear personalizado a partir de este modelo";
i18n.zh.smart_pop_custom = "基于此型号创建自定义";
i18n.it.smart_unlocked = "Campi sbloccati: modifica i valori e usa «Salva» per creare telescopio e sensore personalizzati.";
i18n.en.smart_unlocked = "Fields unlocked: edit the values and use ‘Save’ to create a custom telescope and sensor.";
i18n.es.smart_unlocked = "Campos desbloqueados: modifica los valores y usa «Guardar» para crear telescopio y sensor personalizados.";
i18n.zh.smart_unlocked = "参数已解锁：修改数值后使用「保存」创建自定义望远镜和传感器。";
// ── Smart telescope nella Sequenza (30/11/2026, fase 2) ──
i18n.it.st_seq_notice = "{tel}: l’app sceglie la posa tra quelle del telescopio. Gain, dithering, autofocus e calibrazione li gestisce lo smart telescope.";
i18n.en.st_seq_notice = "{tel}: the app chooses the exposure among those offered by the telescope. Gain, dithering, autofocus and calibration are handled by the smart telescope.";
i18n.es.st_seq_notice = "{tel}: la app elige la exposición entre las que ofrece el telescopio. Ganancia, dithering, autoenfoque y calibración los gestiona el telescopio inteligente.";
i18n.zh.st_seq_notice = "{tel}：应用会在望远镜支持的曝光时间中选择。增益、抖动、自动对焦和校准由智能望远镜自行处理。";
i18n.it.st_mount = "Montatura";
i18n.en.st_mount = "Mount";
i18n.es.st_mount = "Montura";
i18n.zh.st_mount = "支架模式";
i18n.it.st_mount_az = "Altazimutale";
i18n.en.st_mount_az = "Alt-az";
i18n.es.st_mount_az = "Altacimutal";
i18n.zh.st_mount_az = "地平式";
i18n.it.st_mount_eq = "EQ";
i18n.en.st_mount_eq = "EQ";
i18n.es.st_mount_eq = "EQ";
i18n.zh.st_mount_eq = "赤道式";
i18n.it.st_poses = "Pose possibili";
i18n.en.st_poses = "Available exposures";
i18n.es.st_poses = "Exposiciones posibles";
i18n.zh.st_poses = "可用曝光";
i18n.it.st_filter = "Filtro integrato";
i18n.en.st_filter = "Built-in filter";
i18n.es.st_filter = "Filtro integrado";
i18n.zh.st_filter = "内置滤镜";
i18n.it.st_filter_on = "ON";
i18n.en.st_filter_on = "ON";
i18n.es.st_filter_on = "ON";
i18n.zh.st_filter_on = "开";
i18n.it.st_filter_off = "OFF";
i18n.en.st_filter_off = "OFF";
i18n.es.st_filter_off = "OFF";
i18n.zh.st_filter_off = "关";
i18n.it.st_auto = "auto";
i18n.en.st_auto = "auto";
i18n.es.st_auto = "auto";
i18n.zh.st_auto = "自动";
i18n.it.st_exp_notice = "Smart telescope: le esportazioni N.I.N.A. e ASIAIR non servono. Il Report HTML contiene il piano della serata (orari, posa, numero di pose).";
i18n.en.st_exp_notice = "Smart telescope: N.I.N.A. and ASIAIR exports are not needed. The HTML Report contains the night plan (times, exposure, number of frames).";
i18n.es.st_exp_notice = "Telescopio inteligente: las exportaciones N.I.N.A. y ASIAIR no son necesarias. El Informe HTML contiene el plan de la noche (horarios, exposición, número de tomas).";
i18n.zh.st_exp_notice = "智能望远镜：无需导出 N.I.N.A. 和 ASIAIR 文件。HTML 报告包含当晚计划（时间、曝光、张数）。";

// ── Stella simulata sotto la mappa meteo (12/12/2026) ──
i18n.it.stella_titolo = "La stella nel tuo cielo";
i18n.en.stella_titolo = "The star in your sky";
i18n.es.stella_titolo = "La estrella en tu cielo";
i18n.zh.stella_titolo = "你天空中的星点";
i18n.it.stella_istante = "Istante";
i18n.en.stella_istante = "Instant";
i18n.es.stella_istante = "Instante";
i18n.zh.stella_istante = "瞬时";
i18n.it.stella_posa = "Posa lunga";
i18n.en.stella_posa = "Long exposure";
i18n.es.stella_posa = "Exposición larga";
i18n.zh.stella_posa = "长曝光";
i18n.it.stella_clic = "Clic: vista a pixel o sfumata";
i18n.en.stella_clic = "Click: pixel or smooth view";
i18n.es.stella_clic = "Clic: vista en píxeles o suavizada";
i18n.zh.stella_clic = "点击：切换像素视图或平滑视图";
i18n.it.stella_pixel = "Pixel";
i18n.en.stella_pixel = "Pixels";
i18n.es.stella_pixel = "Píxeles";
i18n.zh.stella_pixel = "像素";
i18n.it.stella_sfumata = "Sfumata";
i18n.en.stella_sfumata = "Smooth";
i18n.es.stella_sfumata = "Suavizada";
i18n.zh.stella_sfumata = "平滑";
i18n.it.stella_sotto = "Sottocampionata";
i18n.en.stella_sotto = "Undersampled";
i18n.es.stella_sotto = "Submuestreada";
i18n.zh.stella_sotto = "欠采样";
i18n.it.stella_ok = "Campionamento ok";
i18n.en.stella_ok = "Sampling OK";
i18n.es.stella_ok = "Muestreo correcto";
i18n.zh.stella_ok = "采样合适";
i18n.it.stella_sopra = "Sovracampionata";
i18n.en.stella_sopra = "Oversampled";
i18n.es.stella_sopra = "Sobremuestreada";
i18n.zh.stella_sopra = "过采样";
i18n.it.stella_campionamento = "Campionamento del setup";
i18n.en.stella_campionamento = "Setup image scale";
i18n.es.stella_campionamento = "Muestreo del equipo";
i18n.zh.stella_campionamento = "设备采样";
i18n.it.stella_setup = "Configura il setup per la tua stella";
i18n.en.stella_setup = "Configure your setup to see your star";
i18n.es.stella_setup = "Configura tu equipo para ver tu estrella";
i18n.zh.stella_setup = "配置设备以查看你的星点";
i18n.it.stella_seeing = "Seeing";
i18n.en.stella_seeing = "Seeing";
i18n.es.stella_seeing = "Seeing";
i18n.zh.stella_seeing = "视宁度";
i18n.it.stella_see_desc = "stella di circa";
i18n.en.stella_see_desc = "star of about";
i18n.es.stella_see_desc = "estrella de unos";
i18n.zh.stella_see_desc = "星点约";
i18n.it.stella_jet = "Jet";
i18n.en.stella_jet = "Jet";
i18n.es.stella_jet = "Jet";
i18n.zh.stella_jet = "急流";
i18n.it.stella_jet_0 = "tremolio lieve";
i18n.en.stella_jet_0 = "slight twinkling";
i18n.es.stella_jet_0 = "centelleo leve";
i18n.zh.stella_jet_0 = "轻微闪烁";
i18n.it.stella_jet_1 = "tremolio moderato";
i18n.en.stella_jet_1 = "moderate twinkling";
i18n.es.stella_jet_1 = "centelleo moderado";
i18n.zh.stella_jet_1 = "中等闪烁";
i18n.it.stella_jet_2 = "tremolio forte";
i18n.en.stella_jet_2 = "strong twinkling";
i18n.es.stella_jet_2 = "centelleo fuerte";
i18n.zh.stella_jet_2 = "强烈闪烁";
i18n.it.stella_jet_3 = "tremolio molto forte";
i18n.en.stella_jet_3 = "very strong twinkling";
i18n.es.stella_jet_3 = "centelleo muy fuerte";
i18n.zh.stella_jet_3 = "非常强烈的闪烁";
i18n.it.stella_um = "Umidità";
i18n.en.stella_um = "Humidity";
i18n.es.stella_um = "Humedad";
i18n.zh.stella_um = "湿度";
i18n.it.stella_um_0 = "trasparenza buona";
i18n.en.stella_um_0 = "good transparency";
i18n.es.stella_um_0 = "buena transparencia";
i18n.zh.stella_um_0 = "透明度良好";
i18n.it.stella_um_1 = "trasparenza lievemente ridotta";
i18n.en.stella_um_1 = "slightly reduced transparency";
i18n.es.stella_um_1 = "transparencia ligeramente reducida";
i18n.zh.stella_um_1 = "透明度略有下降";
i18n.it.stella_um_2 = "trasparenza ridotta, possibile alone";
i18n.en.stella_um_2 = "reduced transparency, possible halo";
i18n.es.stella_um_2 = "transparencia reducida, posible halo";
i18n.zh.stella_um_2 = "透明度下降，可能出现光晕";
i18n.it.stella_um_3 = "rischio condensa, trasparenza ridotta";
i18n.en.stella_um_3 = "dew risk, reduced transparency";
i18n.es.stella_um_3 = "riesgo de condensación, transparencia reducida";
i18n.zh.stella_um_3 = "有结露风险，透明度下降";
i18n.it.stella_nota = "Stima indicativa: guida, inseguimento e fuoco esclusi, il FWHM reale sarà un po' più alto.";
i18n.en.stella_nota = "Indicative estimate: guiding, tracking and focus are not included, so the real FWHM will be a little higher.";
i18n.es.stella_nota = "Estimación orientativa: no incluye guiado, seguimiento ni enfoque, así que el FWHM real será algo mayor.";
i18n.zh.stella_nota = "仅供参考：未计入导星、跟踪和对焦，实际 FWHM 会略高。";

// ── Previsione della notte v2: etichetta "turbolenta" e consigli (12/12/2026) ──
i18n.it.np_turbolenta = "turbolenta";
i18n.en.np_turbolenta = "turbulent";
i18n.es.np_turbolenta = "turbulenta";
i18n.zh.np_turbolenta = "湍流";
i18n.it.np_cons_inizio = "Il cielo è migliore a inizio notte, fino alle {ora}: conviene partire presto.";
i18n.en.np_cons_inizio = "The sky is best early in the night, until {ora}: start early.";
i18n.es.np_cons_inizio = "El cielo es mejor al principio de la noche, hasta las {ora}: conviene empezar pronto.";
i18n.zh.np_cons_inizio = "前半夜天空更好，持续到 {ora}：建议尽早开始。";
i18n.it.np_cons_fine = "Il cielo migliora nella seconda parte della notte, dalle {ora}.";
i18n.en.np_cons_fine = "The sky improves in the second part of the night, from {ora}.";
i18n.es.np_cons_fine = "El cielo mejora en la segunda parte de la noche, a partir de las {ora}.";
i18n.zh.np_cons_fine = "后半夜天空转好，从 {ora} 开始。";
i18n.it.np_cons_nebbia = "Possibili foschia o nebbia: trasparenza ridotta e condensa molto probabile.";
i18n.en.np_cons_nebbia = "Haze or fog possible: reduced transparency and dew very likely.";
i18n.es.np_cons_nebbia = "Posible bruma o niebla: transparencia reducida y condensación muy probable.";
i18n.zh.np_cons_nebbia = "可能出现薄雾或雾：透明度下降，极可能结露。";
i18n.it.np_cons_umido = "Umidità alta: accendi le fasce anticondensa fin dall'inizio.";
i18n.en.np_cons_umido = "High humidity: switch on your dew heaters from the start.";
i18n.es.np_cons_umido = "Humedad alta: enciende las bandas antirrocío desde el principio.";
i18n.zh.np_cons_umido = "湿度高：从一开始就打开除露加热带。";
i18n.it.np_cons_see_fine = "Cielo libero ma turbolento: con il tuo campionamento le stelle saranno gonfie. Valuta binning 2×2 o soggetti estesi.";
i18n.en.np_cons_see_fine = "Clear but turbulent sky: at your image scale stars will look bloated. Consider 2×2 binning or extended targets.";
i18n.es.np_cons_see_fine = "Cielo despejado pero turbulento: con tu muestreo las estrellas saldrán hinchadas. Valora el binning 2×2 u objetos extensos.";
i18n.zh.np_cons_see_fine = "天空晴朗但气流不稳：以你的采样，星点会变大。可考虑 2×2 像素合并或拍摄面积较大的目标。";
i18n.it.np_cons_see_medio = "Seeing scarso: stelle un po' più grandi del solito. Allunga le pose di guida (2–4 s).";
i18n.en.np_cons_see_medio = "Poor seeing: stars a little larger than usual. Use longer guide exposures (2–4 s).";
i18n.es.np_cons_see_medio = "Seeing pobre: estrellas algo más grandes de lo habitual. Alarga las exposiciones de guiado (2–4 s).";
i18n.zh.np_cons_see_medio = "视宁度较差：星点比平时略大。请延长导星曝光时间（2–4 秒）。";
i18n.it.np_cons_see_largo = "Seeing scarso, ma a grande campo incide poco.";
i18n.en.np_cons_see_largo = "Poor seeing, but it matters little at wide field.";
i18n.es.np_cons_see_largo = "Seeing pobre, pero en gran campo influye poco.";
i18n.zh.np_cons_see_largo = "视宁度较差，但对广角拍摄影响不大。";
i18n.it.np_cons_setup = "(configura il setup per un consiglio preciso)";
i18n.en.np_cons_setup = "(configure your setup for precise advice)";
i18n.es.np_cons_setup = "(configura tu equipo para un consejo preciso)";
i18n.zh.np_cons_setup = "（配置设备以获得更准确的建议）";
i18n.it.np_cons_cirri = "Velature di cirri: trasparenza variabile e gradienti più forti; la banda stretta ne risente meno.";
i18n.en.np_cons_cirri = "Cirrus veils: variable transparency and stronger gradients; narrowband is less affected.";
i18n.es.np_cons_cirri = "Velos de cirros: transparencia variable y gradientes más fuertes; la banda estrecha se ve menos afectada.";
i18n.zh.np_cons_cirri = "卷云薄纱：透明度不稳定，梯度更明显；窄带受影响较小。";
i18n.it.np_cons_basse = "Nubi basse a tratti: metti in conto interruzioni e qualche posa da scartare.";
i18n.en.np_cons_basse = "Patchy low clouds: expect interruptions and a few frames to discard.";
i18n.es.np_cons_basse = "Nubes bajas a ratos: cuenta con interrupciones y algunas tomas para descartar.";
i18n.zh.np_cons_basse = "间歇性低云：预计会有中断，部分曝光需要剔除。";
i18n.it.np_cons_see_buono = "Seeing buono: notte adatta a galassie piccole e dettagli fini.";
i18n.en.np_cons_see_buono = "Good seeing: a night for small galaxies and fine detail.";
i18n.es.np_cons_see_buono = "Buen seeing: noche adecuada para galaxias pequeñas y detalles finos.";
i18n.zh.np_cons_see_buono = "视宁度良好：适合拍摄小星系和精细细节。";

// ── Previsione della notte v2: consigli per gli smart telescope (12/12/2026) ──
i18n.it.np_cons_umido_st = "Umidità alta: attiva l'anticondensa del tuo smart telescope, se ne ha uno integrato; altrimenti usa un paraluce o una fascia riscaldante.";
i18n.en.np_cons_umido_st = "High humidity: turn on your smart telescope's anti-dew heater if it has one built in; otherwise use a dew shield or a heater strap.";
i18n.es.np_cons_umido_st = "Humedad alta: activa el antirrocío de tu telescopio inteligente si lo lleva integrado; si no, usa un parasol o una banda calefactora.";
i18n.zh.np_cons_umido_st = "湿度高：如果你的智能望远镜内置除露功能，请打开；否则请使用遮光罩或加热带。";
i18n.it.np_cons_see_st = "Seeing scarso: stelle un po' più morbide del solito. Preferisci nebulose e soggetti estesi alle galassie piccole.";
i18n.en.np_cons_see_st = "Poor seeing: stars a little softer than usual. Prefer nebulae and extended targets to small galaxies.";
i18n.es.np_cons_see_st = "Seeing pobre: estrellas algo más suaves de lo habitual. Prefiere nebulosas y objetos extensos a las galaxias pequeñas.";
i18n.zh.np_cons_see_st = "视宁度较差：星点比平时略软。优先拍摄星云和面积较大的目标，而不是小星系。";
i18n.it.np_cons_cirri_st = "Velature di cirri: trasparenza variabile e gradienti più forti; se il tuo smart telescope ha un filtro dual-band, conviene usarlo.";
i18n.en.np_cons_cirri_st = "Cirrus veils: variable transparency and stronger gradients; if your smart telescope has a dual-band filter, use it.";
i18n.es.np_cons_cirri_st = "Velos de cirros: transparencia variable y gradientes más fuertes; si tu telescopio inteligente tiene filtro de doble banda, conviene usarlo.";
i18n.zh.np_cons_cirri_st = "卷云薄纱：透明度不稳定，梯度更明显；如果你的智能望远镜有双窄带滤镜，建议使用。";
i18n.it.np_cons_basse_st = "Nubi basse a tratti: lo smart telescope può perdere le stelle e interrompere l'impilamento. Metti in conto pause.";
i18n.en.np_cons_basse_st = "Patchy low clouds: the smart telescope may lose the stars and interrupt stacking. Expect pauses.";
i18n.es.np_cons_basse_st = "Nubes bajas a ratos: el telescopio inteligente puede perder las estrellas e interrumpir el apilado. Cuenta con pausas.";
i18n.zh.np_cons_basse_st = "间歇性低云：智能望远镜可能丢失星点并中断叠加。请预计会有暂停。";
