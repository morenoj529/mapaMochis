/**
 * map.js – Mapa de Movilidad Sustentable para Los Mochis, Sinaloa
 *
 * Capas propuestas:
 *  • Rutas BRT (Bus Rapid Transit)
 *  • Ciclovías
 *  • Mejora de calles / vialidades
 *  • Rotondas propuestas
 *  • Semáforos inteligentes
 *  • Paradas de transporte público
 *
 * Coordenadas basadas en la ciudad de Los Mochis, Sinaloa, México.
 * Centro aprox: [25.7886, -109.0308]
 */

(function () {
  'use strict';

  // ── Centro y zoom inicial ──────────────────────────────────────────────────
  const CENTER = [25.7886, -109.0308];
  const ZOOM   = 14;

  // ── Inicializar mapa ───────────────────────────────────────────────────────
  const map = L.map('map', {
    center: CENTER,
    zoom: ZOOM,
    zoomControl: true,
  });

  // Capa base: OpenStreetMap
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);

  // ── Datos ──────────────────────────────────────────────────────────────────

  /**
   * RUTAS BRT
   * Tres corredores principales basados en las vialidades de mayor tráfico
   * en Los Mochis: Blvd. Jiquilpan, Blvd. Macario Gaxiola y Blvd. Pedro
   * Infante / Leyva.
   */
  const brtRoutes = [
    {
      name: 'Corredor BRT 1 – Blvd. Jiquilpan',
      description: 'Eje oriente-poniente sobre el Blvd. Jiquilpan. Conecta la zona industrial al oriente con el centro y la zona comercial al poniente. Tiempo estimado de viaje: 22 min extremo a extremo.',
      benefits: [
        'Carril exclusivo de alta velocidad',
        'Estaciones con prepago de tarifa',
        'Frecuencia: cada 8 minutos en hora pico',
        'Conecta con ciclovía norte-sur',
      ],
      color: '#e94560',
      coords: [
        [25.7945, -109.0650],
        [25.7940, -109.0550],
        [25.7935, -109.0450],
        [25.7930, -109.0350],
        [25.7925, -109.0270],
        [25.7920, -109.0180],
        [25.7918, -109.0100],
      ],
    },
    {
      name: 'Corredor BRT 2 – Blvd. Macario Gaxiola (Norte-Sur)',
      description: 'Eje norte-sur sobre el Blvd. Macario Gaxiola. Conecta las colonias al norte con el centro y la zona sur-poniente. Reduce el tiempo de traslado en un 35 %.',
      benefits: [
        'Infraestructura de carril confinado',
        'Integración con ciclovías transversales',
        'Frecuencia: cada 10 minutos',
        'Terminales con zonas de biciestacionamiento',
      ],
      color: '#e94560',
      coords: [
        [25.8180, -109.0308],
        [25.8050, -109.0308],
        [25.7950, -109.0310],
        [25.7886, -109.0308],
        [25.7800, -109.0305],
        [25.7720, -109.0300],
        [25.7640, -109.0295],
      ],
    },
    {
      name: 'Corredor BRT 3 – Blvd. Pedro Infante / Leyva',
      description: 'Eje oriente-poniente sur sobre el Blvd. Pedro Infante / Leyva Solano. Alivia la saturación vehicular del boulevard principal y sirve a las colonias del sur de la ciudad.',
      benefits: [
        'Carril exclusivo bidireccional',
        'Integración tarifaria con líneas urbanas',
        'Frecuencia: cada 12 minutos',
        'Nodos de intercambio modal con transporte suburbano',
      ],
      color: '#e94560',
      coords: [
        [25.7700, -109.0600],
        [25.7710, -109.0500],
        [25.7718, -109.0400],
        [25.7725, -109.0308],
        [25.7730, -109.0200],
        [25.7735, -109.0100],
      ],
    },
  ];

  /**
   * CICLOVÍAS
   * Red de ciclovías estructurantes que conectan zonas residenciales,
   * educativas, comerciales y los corredores BRT.
   */
  const ciclovias = [
    {
      name: 'Ciclovía Norte-Sur – Centro a Colonia Las Fuentes',
      description: 'Ciclovía bidireccional de 3.8 km que conecta el centro histórico con las colonias del norte. Separada del tráfico vehicular por bolardos y jardineras.',
      benefits: [
        'Carril exclusivo de 2 m de ancho',
        'Iluminación LED nocturna',
        'Conecta con Corredor BRT 1 y 2',
        'Biciestacionamientos cada 500 m',
      ],
      color: '#48bb78',
      coords: [
        [25.8050, -109.0380],
        [25.7980, -109.0370],
        [25.7886, -109.0360],
        [25.7800, -109.0355],
        [25.7720, -109.0350],
      ],
    },
    {
      name: 'Ciclovía Oriente-Poniente – Blvd. Rosales',
      description: 'Ciclovía de 2.5 km paralela al Blvd. Rosales. Conecta el campus universitario con la zona comercial del poniente.',
      benefits: [
        'Señalética horizontal y vertical',
        'Zonas de descanso cada 800 m',
        'Sistema público de bicicletas compartidas',
        'Integración con paradas BRT',
      ],
      color: '#48bb78',
      coords: [
        [25.7980, -109.0150],
        [25.7975, -109.0250],
        [25.7970, -109.0350],
        [25.7965, -109.0450],
        [25.7960, -109.0550],
      ],
    },
    {
      name: 'Ciclovía Recreativa – Parque Sinaloa a Museo',
      description: 'Ciclovía recreativa de 2.2 km en el eje del parque urbano. Prioriza ciclistas y peatones los fines de semana.',
      benefits: [
        'Zona ciclista escolar segura',
        'Módulos de mantenimiento de bicicletas',
        'Arbolado y sombra en todo el recorrido',
        'Acceso a usuarios de movilidad reducida',
      ],
      color: '#48bb78',
      coords: [
        [25.7920, -109.0480],
        [25.7900, -109.0440],
        [25.7886, -109.0410],
        [25.7870, -109.0380],
        [25.7855, -109.0350],
      ],
    },
    {
      name: 'Ciclovía Sur – Conectora de Colonias',
      description: 'Ciclovía de 3.1 km que une las colonias del sur con el BRT 3 y los centros de salud y educación.',
      benefits: [
        'Trazado en calles de baja velocidad (30 km/h)',
        'Cruces elevados en avenidas principales',
        'Puntos de préstamo de bicicletas',
        'Integración con rutas de transporte escolar',
      ],
      color: '#48bb78',
      coords: [
        [25.7650, -109.0550],
        [25.7660, -109.0460],
        [25.7670, -109.0370],
        [25.7680, -109.0280],
        [25.7690, -109.0190],
      ],
    },
  ];

  /**
   * MEJORA DE CALLES
   * Vialidades secundarias que requieren intervención para mejorar la
   * seguridad vial, la accesibilidad peatonal y la conectividad.
   */
  const callesMejora = [
    {
      name: 'Mejora Calle Ángel Flores',
      description: 'Peatonalización parcial y mejora de la infraestructura peatonal y ciclista en el centro histórico.',
      benefits: [
        'Ampliación de banquetas a 3 m',
        'Reducción de carriles vehiculares de 4 a 2',
        'Mobiliario urbano y arbolado',
        'Zona de carga y descarga restringida',
      ],
      color: '#ed8936',
      coords: [
        [25.7910, -109.0340],
        [25.7895, -109.0320],
        [25.7880, -109.0300],
        [25.7865, -109.0285],
      ],
    },
    {
      name: 'Mejora Blvd. Castro – Zona Escolar',
      description: 'Intervención de calma de tráfico frente a escuelas primarias y secundarias en el Blvd. Castro.',
      benefits: [
        'Reductores de velocidad físicos',
        'Señalética luminosa en horario escolar',
        'Cruces peatonales elevados',
        'Prohibición de estacionamiento frente a escuelas',
      ],
      color: '#ed8936',
      coords: [
        [25.7820, -109.0420],
        [25.7835, -109.0400],
        [25.7848, -109.0382],
        [25.7860, -109.0365],
      ],
    },
    {
      name: 'Mejora Av. Guillermo Prieto',
      description: 'Eje comercial con alta densidad peatonal que requiere mejoras de accesibilidad universal y reducción de conflictos entre peatones y vehículos.',
      benefits: [
        'Rampas de acceso universal en esquinas',
        'Pavimento táctil para personas con discapacidad visual',
        'Semaforización coordinada',
        'Retiro de obstáculos en banquetas',
      ],
      color: '#ed8936',
      coords: [
        [25.7950, -109.0240],
        [25.7940, -109.0260],
        [25.7930, -109.0280],
        [25.7918, -109.0300],
        [25.7905, -109.0310],
      ],
    },
  ];

  /**
   * ROTONDAS PROPUESTAS
   * Intersecciones con alto conflicto vehicular donde se propone sustituir
   * semáforos por rotondas para mejorar el flujo y la seguridad.
   */
  const rotondas = [
    {
      name: 'Rotonda – Jiquilpan / Macario Gaxiola',
      description: 'Intersección de los dos boulevares principales. Actualmente semaforizada con alta accidentalidad. La rotonda reduciría conflictos en un 40 %.',
      benefits: [
        'Eliminación de 4 semáforos',
        'Reducción de velocidad a 30 km/h en el anillo',
        'Jardín central con vegetación nativa',
        'Carriles dedicados para ciclistas',
      ],
      latlng: [25.7930, -109.0310],
    },
    {
      name: 'Rotonda – Jiquilpan / Lerdo de Tejada',
      description: 'Cruce de alto volumen al poniente del centro. Tres carriles por acceso con conflictos frecuentes en hora pico.',
      benefits: [
        'Diseño de rotonda de 2 carriles',
        'Señalización luminosa nocturna',
        'Cruces peatonales elevados en accesos',
        'Integración con parada BRT adyacente',
      ],
      latlng: [25.7935, -109.0450],
    },
    {
      name: 'Rotonda – Macario Gaxiola / Rosales',
      description: 'Cruce norte entre dos vialidades de alto tráfico. Múltiples accidentes registrados en el período 2020-2023.',
      benefits: [
        'Rotonda de carril único con prioridad peatonal',
        'Iluminación solar',
        'Pintura termoplástica de alta visibilidad',
        'Vegetación ornamental en isleta central',
      ],
      latlng: [25.7975, -109.0308],
    },
    {
      name: 'Rotonda – Blvd. Pedro Infante / Ferrocarril',
      description: 'Intersección conflictiva al sur con accesos irregulares al mercado municipal y zona de bodegas.',
      benefits: [
        'Rotonda que regula 5 accesos',
        'Carril de servicio para acceso a bodegas',
        'Semáforo peatonal en horas pico',
        'Zona de carga y descarga regulada',
      ],
      latlng: [25.7720, -109.0400],
    },
    {
      name: 'Rotonda – Jiquilpan / Gabriel Leyva',
      description: 'Entrada principal a la zona hospitalaria. Congestión severa en horarios de turno de médicos y visitas.',
      benefits: [
        'Carril preferencial para ambulancias',
        'Sistema de semáforo adaptativo integrado a la rotonda',
        'Biciestacionamiento hospitalario',
        'Zona de espera con techado',
      ],
      latlng: [25.7925, -109.0180],
    },
    {
      name: 'Rotonda – Leyva / 20 de Noviembre',
      description: 'Cruce céntrico de alto peatonalismo frente al mercado 5 de Mayo.',
      benefits: [
        'Mini-rotonda de un carril',
        'Ampliación de banquetas en accesos',
        'Señalética turística integrada',
        'Pintura artística en isleta central',
      ],
      latlng: [25.7880, -109.0295],
    },
  ];

  /**
   * SEMÁFOROS INTELIGENTES
   * Intersecciones que se beneficiarían de semaforización adaptativa
   * con sensores de tráfico en tiempo real.
   */
  const semaforos = [
    { name: 'Semáforo Inteligente – Jiquilpan / Degollado', latlng: [25.7925, -109.0270], description: 'Cruce de alta densidad peatonal frente a zona escolar. Sistema adaptativo con detección de peatones y bicicletas.' },
    { name: 'Semáforo Inteligente – Macario Gaxiola / Independencia', latlng: [25.7886, -109.0308], description: 'Corazón del centro urbano. Sistema coordinado con cámara de conteo vehicular y panel informativo de tiempo de espera.' },
    { name: 'Semáforo Inteligente – Jiquilpan / Cuauhtémoc', latlng: [25.7930, -109.0350], description: 'Intersección de alto conflicto ciclista-vehicular. Semáforo con fase dedicada para bicicletas.' },
    { name: 'Semáforo Inteligente – Blvd. Rosales / Leyva', latlng: [25.7965, -109.0300], description: 'Acceso a campus universitario. Fase especial para peatones en cambio de turno escolar.' },
    { name: 'Semáforo Inteligente – Pedro Infante / Macario Gaxiola', latlng: [25.7730, -109.0305], description: 'Convergencia de rutas BRT 2 y 3. Sistema integrado al panel de información de líneas de autobús.' },
    { name: 'Semáforo Inteligente – Jiquilpan / Cuauhtémoc Oriente', latlng: [25.7935, -109.0150], description: 'Área de alta accidentalidad nocturna. Iluminación reforzada y cámara de vigilancia.' },
    { name: 'Semáforo Inteligente – Rosales / Guillermo Prieto', latlng: [25.7968, -109.0240], description: 'Nodo comercial de gran afluencia. Sistema con contador regresivo visible para peatones.' },
    { name: 'Semáforo Inteligente – Degollado / Leyva', latlng: [25.7855, -109.0305], description: 'Cruce cercano al mercado. Alta frecuencia de accidentes con camiones de reparto.' },
    { name: 'Semáforo Inteligente – Castro / Macario Gaxiola', latlng: [25.7840, -109.0380], description: 'Zona de hospitales. Fase para ambulancias con prioridad de paso.' },
    { name: 'Semáforo Inteligente – Jiquilpan / Zaragoza', latlng: [25.7940, -109.0550], description: 'Acceso a zona industrial. Semáforo con detección de camiones pesados.' },
    { name: 'Semáforo Inteligente – Pedro Infante / Leyva', latlng: [25.7718, -109.0400], description: 'Alta concentración de vehículos en horario matutino. Sistema de onda verde coordinado.' },
    { name: 'Semáforo Inteligente – Macario Gaxiola / Las Fuentes', latlng: [25.8050, -109.0308], description: 'Nodo norte con alta afluencia de ciclistas escolares. Fase dedicada a ciclistas y alargada para peatones.' },
  ];

  /**
   * PARADAS DE TRANSPORTE PÚBLICO
   * Paradas propuestas para el sistema integrado de autobús urbano y BRT.
   */
  const paradasTP = [
    { name: 'Terminal Norte – BRT 2', latlng: [25.8180, -109.0308], description: 'Terminal de inicio del Corredor BRT 2. Incluye área de espera techada, sanitarios, biciestacionamiento y taquilla electrónica.' },
    { name: 'Parada BRT – Las Fuentes', latlng: [25.8050, -109.0308], description: 'Parada intermedia con integración a rutas de autobús urbano colonias norte.' },
    { name: 'Parada BRT – Rosales / Gaxiola', latlng: [25.7975, -109.0308], description: 'Nodo de transferencia con ciclovía oriente-poniente y ruta universitaria.' },
    { name: 'Parada Central – Zócalo', latlng: [25.7886, -109.0308], description: 'Parada central ubicada en el corazón de Los Mochis. Convergencia de los tres corredores BRT y rutas alimentadoras.' },
    { name: 'Parada BRT – Zona Hospitales', latlng: [25.7840, -109.0305], description: 'Parada con acceso preferencial para personas con movilidad reducida y servicio de ambulancias.' },
    { name: 'Terminal Sur – BRT 2', latlng: [25.7640, -109.0295], description: 'Terminal sur del Corredor 2. Zona de intercambio con transporte suburbano a El Fuerte y Guasave.' },
    { name: 'Parada BRT – Oriente', latlng: [25.7945, -109.0650], description: 'Terminal oriente del BRT 1. Acceso a zona industrial y mercado de abastos.' },
    { name: 'Parada BRT – Comercial Poniente', latlng: [25.7918, -109.0100], description: 'Terminal poniente BRT 1 junto a zona comercial y centros de entretenimiento.' },
    { name: 'Parada BRT 3 – Sur Poniente', latlng: [25.7700, -109.0600], description: 'Terminal poniente del BRT 3 en zona de crecimiento habitacional.' },
    { name: 'Parada BRT 3 – Sur Oriente', latlng: [25.7735, -109.0100], description: 'Terminal oriente del BRT 3. Conexión con carretera a Topolobampo.' },
    { name: 'Parada Intermodal – Campus UAS', latlng: [25.7980, -109.0150], description: 'Parada frente al campus universitario con biciestacionamiento seguro y sistema de bicis compartidas.' },
    { name: 'Parada – Mercado Municipal', latlng: [25.7880, -109.0290], description: 'Parada de alta demanda frente al mercado 5 de Mayo con área de ascenso/descenso exclusiva.' },
  ];

  // ── Crear capas Leaflet ────────────────────────────────────────────────────

  // Helper: ícono circular SVG
  function circleIcon(color, size) {
    size = size || 20;
    return L.divIcon({
      className: '',
      html: `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
               <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 2}" fill="${color}" stroke="#fff" stroke-width="2"/>
             </svg>`,
      iconSize: [size, size],
      iconAnchor: [size/2, size/2],
      popupAnchor: [0, -(size/2 + 4)],
    });
  }

  // Helper: ícono SVG rotonda (anillo)
  function rotondaIcon() {
    return L.divIcon({
      className: '',
      html: `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
               <circle cx="14" cy="14" r="12" fill="none" stroke="#9f7aea" stroke-width="3"/>
               <circle cx="14" cy="14" r="5" fill="#9f7aea"/>
               <polygon points="14,2 17,9 11,9" fill="#9f7aea"/>
             </svg>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -18],
    });
  }

  // Helper: ícono semáforo
  function semaforoIcon() {
    return L.divIcon({
      className: '',
      html: `<svg width="22" height="28" viewBox="0 0 22 28" xmlns="http://www.w3.org/2000/svg">
               <rect x="3" y="1" width="16" height="26" rx="4" fill="#2d3748" stroke="#f6e05e" stroke-width="1.5"/>
               <circle cx="11" cy="8"  r="4" fill="#e53e3e"/>
               <circle cx="11" cy="16" r="4" fill="#f6e05e"/>
               <circle cx="11" cy="24" r="4" fill="#48bb78"/>
             </svg>`,
      iconSize: [22, 28],
      iconAnchor: [11, 14],
      popupAnchor: [0, -18],
    });
  }

  // Helper: ícono parada de autobús
  function paradaIcon() {
    return L.divIcon({
      className: '',
      html: `<svg width="24" height="28" viewBox="0 0 24 28" xmlns="http://www.w3.org/2000/svg">
               <rect x="2" y="2" width="20" height="20" rx="4" fill="#63b3ed" stroke="#fff" stroke-width="1.5"/>
               <text x="12" y="16" font-family="Arial" font-size="12" fill="#fff" text-anchor="middle" font-weight="bold">P</text>
               <line x1="12" y1="22" x2="12" y2="28" stroke="#63b3ed" stroke-width="2"/>
             </svg>`,
      iconSize: [24, 28],
      iconAnchor: [12, 28],
      popupAnchor: [0, -28],
    });
  }

  // ── Layer Groups ───────────────────────────────────────────────────────────
  const layerBRT       = L.layerGroup();
  const layerCiclovias = L.layerGroup();
  const layerCalles    = L.layerGroup();
  const layerRotondas  = L.layerGroup();
  const layerSemaforos = L.layerGroup();
  const layerParadas   = L.layerGroup();

  // ── Poblar BRT ─────────────────────────────────────────────────────────────
  brtRoutes.forEach(function (route) {
    const popupContent = `<b>${route.name}</b>${route.description}<br><br><i>Haz clic en la línea para más detalles.</i>`;
    L.polyline(route.coords, {
      color: route.color,
      weight: 7,
      opacity: 0.85,
      lineCap: 'round',
      lineJoin: 'round',
    })
      .bindPopup(popupContent)
      .on('click', function () { showInfoPanel(route); })
      .addTo(layerBRT);
  });

  // ── Poblar Ciclovías ───────────────────────────────────────────────────────
  ciclovias.forEach(function (cv) {
    const popupContent = `<b>${cv.name}</b>${cv.description}`;
    L.polyline(cv.coords, {
      color: cv.color,
      weight: 5,
      opacity: 0.9,
      dashArray: '10 6',
      lineCap: 'round',
    })
      .bindPopup(popupContent)
      .on('click', function () { showInfoPanel(cv); })
      .addTo(layerCiclovias);
  });

  // ── Poblar Mejora de calles ────────────────────────────────────────────────
  callesMejora.forEach(function (calle) {
    const popupContent = `<b>${calle.name}</b>${calle.description}`;
    L.polyline(calle.coords, {
      color: calle.color,
      weight: 5,
      opacity: 0.9,
      dashArray: '6 4',
      lineCap: 'round',
    })
      .bindPopup(popupContent)
      .on('click', function () { showInfoPanel(calle); })
      .addTo(layerCalles);
  });

  // ── Poblar Rotondas ────────────────────────────────────────────────────────
  rotondas.forEach(function (r) {
    const popupContent = `<b>${r.name}</b>${r.description}`;
    L.marker(r.latlng, { icon: rotondaIcon() })
      .bindPopup(popupContent)
      .on('click', function () { showInfoPanel(r); })
      .addTo(layerRotondas);
  });

  // ── Poblar Semáforos ───────────────────────────────────────────────────────
  semaforos.forEach(function (s) {
    const popupContent = `<b>${s.name}</b>${s.description}`;
    L.marker(s.latlng, { icon: semaforoIcon() })
      .bindPopup(popupContent)
      .on('click', function () { showInfoPanel(s); })
      .addTo(layerSemaforos);
  });

  // ── Poblar Paradas ─────────────────────────────────────────────────────────
  paradasTP.forEach(function (p) {
    const popupContent = `<b>${p.name}</b>${p.description}`;
    L.marker(p.latlng, { icon: paradaIcon() })
      .bindPopup(popupContent)
      .on('click', function () { showInfoPanel(p); })
      .addTo(layerParadas);
  });

  // ── Añadir todas las capas al mapa por defecto ────────────────────────────
  [layerBRT, layerCiclovias, layerCalles, layerRotondas, layerSemaforos, layerParadas]
    .forEach(function (l) { l.addTo(map); });

  // ── Panel de información ───────────────────────────────────────────────────
  function showInfoPanel(feature) {
    var panel = document.getElementById('info-panel');
    document.getElementById('info-title').textContent = feature.name;
    document.getElementById('info-desc').textContent  = feature.description || '';

    var list = document.getElementById('info-list');
    list.innerHTML = '';
    if (feature.benefits && feature.benefits.length) {
      feature.benefits.forEach(function (b) {
        var li = document.createElement('li');
        li.textContent = b;
        list.appendChild(li);
      });
    }

    panel.classList.remove('hidden');
  }

  document.getElementById('info-close').addEventListener('click', function () {
    document.getElementById('info-panel').classList.add('hidden');
  });

  // ── Controles de visibilidad ───────────────────────────────────────────────
  var toggleMap = {
    'toggle-brt':       layerBRT,
    'toggle-ciclovias': layerCiclovias,
    'toggle-calles':    layerCalles,
    'toggle-rotondas':  layerRotondas,
    'toggle-semaforos': layerSemaforos,
    'toggle-paradas':   layerParadas,
  };

  Object.keys(toggleMap).forEach(function (id) {
    document.getElementById(id).addEventListener('change', function () {
      if (this.checked) {
        map.addLayer(toggleMap[id]);
      } else {
        map.removeLayer(toggleMap[id]);
      }
    });
  });

}());
