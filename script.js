
// ─────────────────────────────────────────────
//  DATA
// ─────────────────────────────────────────────
const PUC = { lat: -19.9339397, lng: -43.9363234, name: "PUC MG – Praça da Liberdade" };

const RESTAURANTS = [
  // ── A KILO / SELF-SERVICE ──
  {
    id: 1, name: "San Belô", type: "kilo",
    addr: "R. Sergipe, 551 – Centro/Savassi", lat: -19.9316826, lng: -43.9362975,
    rating: 4.6, reviews: 278, price: "R$20–40",
    desc: "Buffet self-service a quilo. Ótima variedade de pratos mineiros.",
    maps: "https://www.google.com/maps/search/San+Belô+restaurante+Belo+Horizonte"
  },
  {
    id: 2, name: "Restaurante Minas Mais", type: "kilo",
    addr: "R. dos Inconfidentes, 1138 – Savassi", lat: -19.932276, lng: -43.936620,
    rating: 4.8, reviews: 28, price: "R$20–40",
    desc: "Buffet self-service econômico e caseiro. Muito bem avaliado.",
    maps: "https://www.google.com/maps/search/Restaurante+Minas+Mais+Belo+Horizonte"
  },
  {
    id: 3, name: "Desfrutar Novo Sabor", type: "kilo",
    addr: "R. dos Inconfidentes – Savassi", lat: -19.932111, lng: -43.936607,
    rating: 4.6, reviews: 32, price: "R$20–40",
    desc: "Self-service a quilo com comida caseira e saborosa.",
    maps: "https://www.google.com/maps/search/Desfrutar+Novo+Sabor+Belo+Horizonte"
  },
  {
    id: 4, name: "Néctar da Serra", type: "kilo",
    addr: "R. Santa Rita Durão, 929 – Funcionários", lat: -19.9348, lng: -43.9337,
    rating: 4.4, reviews: 4215, price: "R$40–60",
    desc: "Buffet self-service com foco em alimentação saudável e natural. Um dos mais tradicionais de BH.",
    maps: "https://www.google.com/maps/search/Néctar+da+Serra+R.+Santa+Rita+Durão+929+BH"
  },
  {
    id: 5, name: "Attelier Savassi Restaurante", type: "kilo",
    addr: "R. Alagoas, 763 – Savassi", lat: -19.9323, lng: -43.9344,
    rating: 4.6, reviews: 793, price: "R$20–40",
    desc: "Buffet self-service premium com grande variedade de pratos. Abre 11h.",
    maps: "https://www.google.com/maps/search/Attelier+Savassi+Restaurante+BH"
  },
  {
    id: 6, name: "Restaurante Getúlio Savassi", type: "kilo",
    addr: "Av. Getúlio Vargas, 823 – Funcionários", lat: -19.9313, lng: -43.9369,
    rating: 4.4, reviews: 1213, price: "R$20–40",
    desc: "Buffet com mais de 7 anos de tradição. Gastronomia brasileira com sabor de casa.",
    maps: "https://www.google.com/maps/search/Restaurante+Getulio+Savassi+Av+Getulio+Vargas+823"
  },
  {
    id: 7, name: "Allface Restaurante", type: "kilo",
    addr: "R. Alagoas, 1314 – Shopping 5ª Av., Savassi", lat: -19.9319, lng: -43.9315,
    rating: 4.3, reviews: 638, price: "R$20–40",
    desc: "Self-service a quilo ou prato executivo. Comida típica mineira. Shopping 5ª Avenida.",
    maps: "https://www.google.com/maps/search/Allface+Restaurante+Rua+Alagoas+1314+BH"
  },
  {
    id: 8, name: "Salutii – Restaurante Self Service", type: "kilo",
    addr: "R. Tomé de Souza, 503 – Savassi", lat: -19.9335, lng: -43.9329,
    rating: 4.2, reviews: 70, price: "R$20–40",
    desc: "Self-service com ingredientes frescos e receitas caseiras. Aberto de segunda a sexta.",
    maps: "https://www.google.com/maps/search/Salutii+Restaurante+R+Tomé+de+Souza+503+Savassi"
  },
  {
    id: 9, name: "Santa Rita Restaurante", type: "kilo",
    addr: "R. Santa Rita Durão, 999 – Savassi", lat: -19.9351, lng: -43.9331,
    rating: 4.6, reviews: 860, price: "R$40–60",
    desc: "Buffet self-service tradicional. Excelente variedade de pratos quentes e saladas.",
    maps: "https://www.google.com/maps/search/Santa+Rita+Restaurante+Savassi+BH"
  },
  {
    id: 10, name: "Couve & Flor Self-Service", type: "kilo",
    addr: "R. Alvarenga Peixoto, 1000 – Lourdes", lat: -19.9274, lng: -43.9444,
    rating: 4.7, reviews: 1244, price: "R$40–60",
    desc: "Premiado diversas vezes como melhor self-service de BH. Desde 1991.",
    maps: "https://www.google.com/maps/search/Couve+Flor+Restaurante+Lourdes+BH"
  },
  {
    id: 11, name: "A Granel Restaurante", type: "kilo",
    addr: "Av. do Contorno, 6061 – São Pedro", lat: -19.9292, lng: -43.9424,
    rating: 4.3, reviews: 1258, price: "R$40–60",
    desc: "Buffet self-service variado com saladas, grelhados, churrasco e comida japonesa. Desde 1989.",
    maps: "https://www.google.com/maps/search/A+Granel+Restaurante+Av+do+Contorno+6061+BH"
  },
  {
    id: 12, name: "Restaurante do Ano", type: "kilo",
    addr: "R. Levindo Lopes, 158 – Savassi", lat: -19.9351, lng: -43.9312,
    rating: 4.1, reviews: 662, price: "R$40–60",
    desc: "Self-service popular na Savassi. Boa variedade no almoço.",
    maps: "https://www.google.com/maps/search/Restaurante+do+Ano+R+Levindo+Lopes+Savassi+BH"
  },
  {
    id: 13, name: "Dona Deja", type: "kilo",
    addr: "Shopping 5ª Av., R. Alagoas, 1314 – Funcionários", lat: -19.93195, lng: -43.9313,
    rating: 4.5, reviews: 540, price: "R$20–40",
    desc: "Buffet self-service no Shopping 5ª Avenida. Opções variadas e preço acessível.",
    maps: "https://www.google.com/maps/search/Dona+Deja+restaurante+Savassi+BH"
  },
  {
    id: 14, name: "Cozinha da Roça", type: "kilo",
    addr: "R. Curitiba, 1329 – Centro/Lourdes", lat: -19.9285, lng: -43.9397,
    rating: 4.4, reviews: 1483, price: "R$40–60",
    desc: "Buffet mineiro típico com comida de roça autêntica. Muito bem avaliado.",
    maps: "https://www.google.com/maps/search/Cozinha+da+Roça+R+Curitiba+1329+BH"
  },

  // ── À LA CARTE ──
  {
    id: 15, name: "Gennaro", type: "carte",
    addr: "R. Alagoas, 642 – Savassi", lat: -19.9326872, lng: -43.9355683,
    rating: 4.8, reviews: 10570, price: "$$",
    desc: "Tradicional restaurante italiano. Um dos mais amados de BH com mais de 10 mil avaliações.",
    maps: "https://www.gennaro.com.br/"
  },
  {
    id: 16, name: "Engenheiros", type: "carte",
    addr: "R. Gonçalves Dias, 1488 – Lourdes", lat: -19.9307404, lng: -43.9387291,
    rating: 4.5, reviews: 782, price: "R$40–60",
    desc: "À la carte com culinária variada. Ambiente agradável em Lourdes.",
    maps: "https://www.instagram.com/engenheirosbh/"
  },
  {
    id: 17, name: "Café do Museu", type: "carte",
    addr: "Praça da Liberdade, 450 – Savassi", lat: -19.9320938, lng: -43.9371802,
    rating: 4.6, reviews: 411, price: "R$20–40",
    desc: "Café e restaurante dentro do complexo cultural da Praça da Liberdade.",
    maps: "https://www.google.com/maps/search/Café+do+Museu+Praça+da+Liberdade+BH"
  },
  {
    id: 18, name: "DELIVERY Dona Lucinha", type: "carte",
    addr: "R. dos Inconfidentes, 1165 – Savassi", lat: -19.9353456, lng: -43.9368191,
    rating: 4.3, reviews: 1423, price: "$$$",
    desc: "Tradicional restaurante mineiro. Entrega e self-service. Referência na culinária regional.",
    maps: "https://www.ifood.com.br/delivery/belo-horizonte-mg/dona-lucinha---praca-da-liberdade-savassi/7ba50754-35c0-45d7-a87e-1e10735d689b"
  },
  {
    id: 19, name: "Domenico Pizzeria", type: "carte",
    addr: "R. Alagoas – Savassi/Funcionários", lat: -19.934304, lng: -43.930660,
    rating: 4.6, reviews: 2480, price: "$$",
    desc: "Pizzaria à la carte muito popular. Uma das mais bem avaliadas da Savassi.",
    maps: "https://www.google.com/maps/search/Domenico+Pizzeria+BH"
  },
  {
    id: 20, name: "Gennaro Lourdes", type: "carte",
    addr: "R. Santa Catarina, 1235 – Lourdes", lat: -19.9269, lng: -43.9412,
    rating: 4.9, reviews: 6213, price: "$$",
    desc: "Filial do Gennaro em Lourdes. Culinária italiana de alta qualidade.",
    maps: "https://gennaro.com.br/"
  },
  {
    id: 21, name: "La Macelleria", type: "carte",
    addr: "R. Fernandes Tourinho, 801 – Lourdes", lat: -19.9289, lng: -43.9393,
    rating: 4.5, reviews: 1102, price: "$$$",
    desc: "Restaurante e açougue artesanal. Carnes nobres e pratos especiais.",
    maps: "http://www.lamacelleria.com.br/"
  },
  {
    id: 22, name: "Mercearia 130 Lourdes", type: "carte",
    addr: "R. Bernardo Guimarães, 2267 – Lourdes", lat: -19.9252, lng: -43.9413,
    rating: 4.4, reviews: 4598, price: "$$",
    desc: "Bar e restaurante muito popular em Lourdes. Ótimo almoço e happy hour.",
    maps: "https://www.instagram.com/mercearia130/"
  },
  {
    id: 23, name: "Almanaque Savassi", type: "carte",
    addr: "R. Alagoas, 626 – Funcionários", lat: -19.9329, lng: -43.9349,
    rating: 4.3, reviews: 1393, price: "$$",
    desc: "Bar e restaurante à la carte. Ambiente descontraído, ótimo para almoço e happy hour.",
    maps: "https://www.google.com/maps/search/Almanaque+Savassi+R+Alagoas+626+BH"
  },
  {
    id: 24, name: "Casa Amora", type: "carte",
    addr: "R. Paraíba, 941 – Savassi", lat: -19.9346095, lng: -43.9346,
    rating: 4.7, reviews: 1474, price: "R$40–60",
    desc: "Alimentação saudável e saladas na tigela. Opção leve e saborosa para o almoço.",
    maps: "https://www.instagram.com/casaamorabh/"
  },
  {
    id: 25, name: "Quintal Savassi", type: "carte",
    addr: "R. Antônio de Albuquerque, 448 – Savassi", lat: -19.9340, lng: -43.9338,
    rating: 4.1, reviews: 368, price: "R$40–60",
    desc: "Restaurante e bar à la carte na Savassi. Ambiente de quintal/jardim.",
    maps: "https://www.google.com/maps/search/Quintal+Savassi+R+Antônio+de+Albuquerque+BH"
  },

  // ── AMBOS (KILO + À LA CARTE) ──
  {
    id: 26, name: "Amadeus Bar e Restaurante", type: "both",
    addr: "R. Alagoas, 701 – Savassi", lat: -19.933348, lng: -43.935451,
    rating: 4.5, reviews: 2014, price: "$$",
    desc: "Buffet a quilo no almoço e à la carte no jantar. Ambiente sofisticado.",
    maps: "https://www.google.com/maps/search/Amadeus+Restaurante+R+Alagoas+BH"
  },
  {
    id: 27, name: "Bar e Restaurante do Clóvis", type: "both",
    addr: "R. Alagoas – Savassi", lat: -19.932305, lng: -43.935557,
    rating: 4.6, reviews: 1132, price: "$$",
    desc: "Tradicional restaurante que serve buffet e pratos à la carte. Referência na Savassi.",
    maps: "https://www.google.com/maps/search/Bar+e+Restaurante+do+Clóvis+Savassi+BH"
  },
  {
    id: 28, name: "Riviera Restaurante", type: "both",
    addr: "R. Goiás, 286 – Centro", lat: -19.9205, lng: -43.9391,
    rating: 4.6, reviews: 956, price: "R$40–60",
    desc: "Buffet e pratos à la carte no Centro de BH. Muito bem avaliado, com tradição.",
    maps: "https://www.google.com/maps/search/Riviera+Restaurante+R+Goias+286+BH"
  }
];

// ─────────────────────────────────────────────
//  HELPERS
// ─────────────────────────────────────────────
function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function fmtDist(m) {
  return m < 1000 ? Math.round(m) + ' m' : (m/1000).toFixed(1) + ' km';
}

function starsHTML(r) {
  const full = Math.floor(r), half = (r % 1) >= 0.5 ? 1 : 0, empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function typeLabel(t) {
  return { kilo: '⚖️ A Kilo', carte: '📋 À la Carte', both: '✨ Ambos' }[t];
}

function typeColor(t) {
  return { kilo: '#10b981', carte: '#f59e0b', both: '#8b5cf6' }[t];
}

function badgeClass(t) {
  return { kilo: 'badge-kilo', carte: 'badge-carte', both: 'badge-both' }[t];
}

// ─────────────────────────────────────────────
//  MAP INITIALIZATION
// ─────────────────────────────────────────────
let map, clusterGroup, userMarker, layers = {};
let activeType = 'all', activeRating = 0, activeDist = 9999;
let userLat = null, userLng = null;

// Pre-compute distances from PUC
RESTAURANTS.forEach(r => {
  r.distPUC = haversine(PUC.lat, PUC.lng, r.lat, r.lng);
});

// Sort by distance
RESTAURANTS.sort((a,b) => a.distPUC - b.distPUC);

// Tile layers
const TILES = {
  osm: L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap', maxZoom: 19
  }),
  satellite: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: '© Esri', maxZoom: 19
  }),
  topo: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenTopoMap', maxZoom: 17
  }),
  dark: L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© CARTO', maxZoom: 19
  })
};

function initMap() {
  map = L.map('map', {
    center: [PUC.lat, PUC.lng],
    zoom: 15,
    zoomControl: true,
    attributionControl: true
  });

  TILES.osm.addTo(map);

  // PUC Marker (custom)
  const pucIcon = L.divIcon({
    className: '',
    html: `<div style="
      background:#6366f1; border: 3px solid #fff; border-radius:50%;
      width:22px; height:22px; box-shadow:0 0 0 3px rgba(99,102,241,0.4);
      display:flex; align-items:center; justify-content:center;
      font-size:10px; color:white; font-weight:800;
    ">P</div>`,
    iconSize: [22,22], iconAnchor: [11,11]
  });
  L.marker([PUC.lat, PUC.lng], {icon: pucIcon, zIndexOffset: 1000})
    .addTo(map)
    .bindTooltip('<b>PUC MG</b><br>Praça da Liberdade', {permanent: false, direction: 'top'});

  // Cluster group
  clusterGroup = L.markerClusterGroup({
    maxClusterRadius: 40,
    iconCreateFunction: function(cluster) {
      const count = cluster.getChildCount();
      return L.divIcon({
        className: '',
        html: `<div style="background:#6366f1;color:#fff;border-radius:50%;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;border:2px solid rgba(255,255,255,0.3);box-shadow:0 2px 8px rgba(0,0,0,0.4);">${count}</div>`,
        iconSize: [36,36], iconAnchor: [18,18]
      });
    }
  });

  // Add restaurant markers
  RESTAURANTS.forEach(r => addMarker(r));
  map.addLayer(clusterGroup);

  // Build sidebar list
  buildList();
  updateStats();
  document.getElementById('loading').style.display = 'none';
}

function makeIcon(r) {
  const color = typeColor(r.type);
  return L.divIcon({
    className: '',
    html: `<div style="
      background:${color}; border: 2px solid rgba(255,255,255,0.8); border-radius:50%;
      width:16px; height:16px; box-shadow:0 2px 6px rgba(0,0,0,0.5);
      cursor:pointer;
    "></div>`,
    iconSize: [16,16], iconAnchor: [8,8]
  });
}

function addMarker(r) {
  const marker = L.marker([r.lat, r.lng], { icon: makeIcon(r) });

  const popupHTML = `
    <div class="popup-title">${r.name}</div>
    <span class="popup-type" style="background:${typeColor(r.type)}22;color:${typeColor(r.type)};border:1px solid ${typeColor(r.type)}44;">
      ${typeLabel(r.type)}
    </span>
    <div class="popup-addr">📍 ${r.addr}</div>
    <div class="popup-meta">
      ⭐ <b>${r.rating}</b> (${r.reviews.toLocaleString('pt-BR')} avaliações)<br>
      💰 ${r.price}<br>
      📏 ${fmtDist(r.distPUC)} da PUC
    </div>
    <p style="font-size:11px;color:#9ca3af;margin-top:6px;">${r.desc}</p>
    <a class="popup-link" href="${r.maps}" target="_blank">🗺️ Ver no Google Maps</a>
  `;

  marker.bindPopup(popupHTML, { maxWidth: 240 });
  marker.on('click', () => showInfoPanel(r));
  r._marker = marker;
  clusterGroup.addLayer(marker);
}

// ─────────────────────────────────────────────
//  SIDEBAR LIST
// ─────────────────────────────────────────────
function buildList() {
  const container = document.getElementById('rest-list');
  container.innerHTML = '';
  RESTAURANTS.forEach(r => {
    const dist = userLat ? haversine(userLat, userLng, r.lat, r.lng) : r.distPUC;
    const card = document.createElement('div');
    card.className = `rest-card ${r.type}`;
    card.dataset.id = r.id;
    card.innerHTML = `
      <div class="card-header">
        <div class="card-name">${r.name}</div>
        <span class="type-badge ${badgeClass(r.type)}">${typeLabel(r.type)}</span>
      </div>
      <div class="card-addr">${r.addr}</div>
      <div class="card-meta">
        <div>
          <span class="stars" style="color:${typeColor(r.type)};">${starsHTML(r.rating)}</span>
          <span class="card-rating">${r.rating}</span>
          <span class="card-reviews">(${r.reviews.toLocaleString('pt-BR')})</span>
        </div>
        <div class="card-dist"><i class="fas fa-route"></i> ${fmtDist(dist)}</div>
      </div>
    `;
    card.onclick = () => {
      map.setView([r.lat, r.lng], 17, { animate: true });
      r._marker.openPopup();
      showInfoPanel(r);
    };
    r._card = card;
    container.appendChild(card);
  });
  applyFilters();
}

// ─────────────────────────────────────────────
//  FILTERS
// ─────────────────────────────────────────────
function applyFilters() {
  const search = document.getElementById('search-input').value.toLowerCase();
  let visible = 0;

  RESTAURANTS.forEach(r => {
    const dist = userLat ? haversine(userLat, userLng, r.lat, r.lng) : r.distPUC;
    const typeOk = activeType === 'all' || r.type === activeType;
    const ratingOk = r.rating >= activeRating;
    const distOk = dist <= activeDist;
    const searchOk = !search || r.name.toLowerCase().includes(search) || r.addr.toLowerCase().includes(search) || r.desc.toLowerCase().includes(search);
    const show = typeOk && ratingOk && distOk && searchOk;

    if (r._card) r._card.classList.toggle('hidden', !show);
    if (r._marker) {
      if (show) clusterGroup.addLayer(r._marker);
      else clusterGroup.removeLayer(r._marker);
    }
    if (show) visible++;
  });

  document.getElementById('count-num').textContent = visible;
  document.getElementById('result-count').innerHTML = `Exibindo <span id="count-num">${visible}</span> de ${RESTAURANTS.length} restaurantes`;
}

// Type filter buttons
document.querySelectorAll('.filt-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filt-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeType = btn.dataset.type;
    applyFilters();
  });
});

document.getElementById('rating-filter').addEventListener('change', e => {
  activeRating = parseFloat(e.target.value);
  applyFilters();
});

document.getElementById('dist-filter').addEventListener('change', e => {
  activeDist = parseFloat(e.target.value);
  applyFilters();
});

document.getElementById('search-input').addEventListener('input', applyFilters);

// ─────────────────────────────────────────────
//  LAYER SWITCHER
// ─────────────────────────────────────────────
function setLayer(name) {
  Object.values(TILES).forEach(t => { if (map.hasLayer(t)) map.removeLayer(t); });
  TILES[name].addTo(map);
  document.querySelectorAll('.layer-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[onclick="setLayer('${name}')"]`).classList.add('active');
}

// ─────────────────────────────────────────────
//  MAP CONTROLS
// ─────────────────────────────────────────────
function centerMap() {
  const visible = RESTAURANTS.filter(r => !r._card || !r._card.classList.contains('hidden'));
  if (!visible.length) { map.setView([PUC.lat, PUC.lng], 15); return; }
  const bounds = L.latLngBounds(visible.map(r => [r.lat, r.lng]));
  bounds.extend([PUC.lat, PUC.lng]);
  map.fitBounds(bounds, { padding: [40, 40] });
}

function getGeolocation() {
  const btn = document.getElementById('geo-btn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Localizando...';
  btn.classList.add('active');

  navigator.geolocation.getCurrentPosition(pos => {
    userLat = pos.coords.latitude;
    userLng = pos.coords.longitude;
    const distPUC = haversine(userLat, userLng, PUC.lat, PUC.lng);

    if (userMarker) map.removeLayer(userMarker);
    const youIcon = L.divIcon({
      className: '',
      html: `<div style="background:#ef4444;border:3px solid #fff;border-radius:50%;width:18px;height:18px;box-shadow:0 0 0 4px rgba(239,68,68,0.3);animation:pulse 2s infinite;"></div>
             <style>@keyframes pulse{0%,100%{box-shadow:0 0 0 4px rgba(239,68,68,0.3)}50%{box-shadow:0 0 0 8px rgba(239,68,68,0.1)}}</style>`,
      iconSize: [18,18], iconAnchor: [9,9]
    });
    userMarker = L.marker([userLat, userLng], { icon: youIcon })
      .addTo(map)
      .bindTooltip('📍 Você está aqui', { permanent: false });

    map.setView([userLat, userLng], 16, { animate: true });

    const geoInfo = document.getElementById('geo-info');
    geoInfo.innerHTML = `<i class="fas fa-location-dot"></i> Você está a ${fmtDist(distPUC)} da PUC MG`;
    geoInfo.classList.add('show');
    setTimeout(() => geoInfo.classList.remove('show'), 5000);

    btn.innerHTML = '<i class="fas fa-crosshairs"></i> Localizar-me';
    btn.classList.remove('active');
    buildList(); // rebuild with user distances
  }, () => {
    btn.innerHTML = '<i class="fas fa-crosshairs"></i> Localizar-me';
    btn.classList.remove('active');
    alert('⚠️ Não foi possível obter sua localização. Verifique as permissões do navegador.');
  }, { enableHighAccuracy: true, timeout: 10000 });
}

// ─────────────────────────────────────────────
//  INFO PANEL
// ─────────────────────────────────────────────
function showInfoPanel(r) {
  const dist = userLat ? haversine(userLat, userLng, r.lat, r.lng) : r.distPUC;
  document.getElementById('info-name').textContent = r.name;
  document.getElementById('info-addr').textContent = '📍 ' + r.addr;
  document.getElementById('info-type').innerHTML = `<span style="color:${typeColor(r.type)};font-weight:600;">${typeLabel(r.type)}</span>`;
  document.getElementById('info-rating').textContent = `${r.rating} ★  ${starsHTML(r.rating)}`;
  document.getElementById('info-reviews').textContent = `${r.reviews.toLocaleString('pt-BR')} avaliações`;
  document.getElementById('info-price').textContent = r.price;
  document.getElementById('info-dist').textContent = `${fmtDist(dist)} ${userLat ? 'de você' : 'da PUC MG'}`;
  document.getElementById('info-link').href = r.maps;
  document.getElementById('info-panel').classList.add('show');
}

function closeInfo() {
  document.getElementById('info-panel').classList.remove('show');
}

// ─────────────────────────────────────────────
//  STATS HEADER
// ─────────────────────────────────────────────
function updateStats() {
  const k = RESTAURANTS.filter(r => r.type === 'kilo').length;
  const c = RESTAURANTS.filter(r => r.type === 'carte').length;
  const b = RESTAURANTS.filter(r => r.type === 'both').length;
  document.getElementById('hdr-total').textContent = RESTAURANTS.length;
  document.getElementById('hdr-kilo').textContent = k;
  document.getElementById('hdr-carte').textContent = c;
  document.getElementById('hdr-both').textContent = b;
}

// ─────────────────────────────────────────────
//  SIDEBAR TOGGLE
// ─────────────────────────────────────────────
let sidebarOpen = true;
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('sidebar-toggle');
  const icon = document.getElementById('toggle-icon');
  sidebarOpen = !sidebarOpen;
  sidebar.classList.toggle('collapsed', !sidebarOpen);
  icon.className = sidebarOpen ? 'fas fa-chevron-left' : 'fas fa-chevron-right';
  const w = sidebarOpen ? 300 : 0;
  toggle.style.left = w + 'px';
  setTimeout(() => map.invalidateSize(), 310);
}

// ─────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────
window.addEventListener('load', initMap);
