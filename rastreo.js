/* Rastreo GPS en vivo (Autobuses Halcón)
 * Lee la tabla `ubicaciones` de Supabase y la dibuja en un mapa Leaflet.
 * Soporta tanto el mapa de administración (`#rastreo-mapa`) como el de monitoreo (`#monitoreo-pasajero-mapa`).
 * Requiere: Leaflet cargado, `supabaseClient` global (definido en index.html/jsp).
 */
(function () {
  const STALE_MIN = 5;          // minutos sin señal para marcar la unidad como "sin señal"
  const POLL_MS = 15000;        // refresco de respaldo
  const TRAIL_POINTS = 150;     // puntos del recorrido de la unidad seleccionada

  const shared = {
    unidades: new Map(),        // id -> {numero_eco, placa}
    ultimas: new Map(),         // unidad_id -> fila más reciente
    channel: null,
  };

  const $ = (id) => document.getElementById(id);

  function minutosDesde(iso) {
    return (Date.now() - new Date(iso).getTime()) / 60000;
  }

  function textoHace(iso) {
    const m = minutosDesde(iso);
    if (m < 1) return 'hace unos segundos';
    if (m < 60) return `hace ${Math.round(m)} min`;
    if (m < 1440) return `hace ${Math.round(m / 60)} h`;
    return new Date(iso).toLocaleString('es-MX');
  }

  function etiquetaUnidad(id) {
    const u = shared.unidades.get(id);
    return u ? `${u.numero_eco || 'Unidad ' + id}${u.placa ? ' · ' + u.placa : ''}` : `Unidad ${id}`;
  }

  function popupDe(fila) {
    const div = document.createElement('div');
    const b = document.createElement('strong');
    b.textContent = etiquetaUnidad(fila.unidad_id);
    div.appendChild(b);
    div.appendChild(document.createElement('br'));
    div.appendChild(document.createTextNode(
      `Velocidad: ${Number(fila.velocidad || 0).toFixed(0)} km/h`));
    div.appendChild(document.createElement('br'));
    div.appendChild(document.createTextNode(`Señal: ${textoHace(fila.created_at)}`));
    return div;
  }

  function createTracker({ mapId, selectId, statusId, listId, onUpdate }) {
    const inst = {
      mapId,
      selectId,
      statusId,
      listId,
      onUpdate,
      map: null,
      markers: new Map(),
      trail: null,
      seleccion: '',
      timer: null,
      iniciado: false,
    };

    function pintarMarcador(fila) {
      if (!inst.map) return;
      const enLinea = minutosDesde(fila.created_at) <= STALE_MIN;
      const estilo = {
        radius: 11, weight: 3, color: '#ffffff',
        fillColor: enLinea ? '#16a34a' : '#6b7280', fillOpacity: 1,
      };
      let m = inst.markers.get(fila.unidad_id);
      if (!m) {
        m = L.circleMarker([fila.lat, fila.lng], estilo).addTo(inst.map);
        inst.markers.set(fila.unidad_id, m);
      } else {
        m.setLatLng([fila.lat, fila.lng]);
        m.setStyle(estilo);
      }
      m.bindPopup(popupDe(fila));
    }

    function pintarLista() {
      const cont = $(inst.listId);
      if (!cont) return;
      cont.replaceChildren();
      const visibles = [...shared.ultimas.values()]
        .filter((f) => !inst.seleccion || String(f.unidad_id) === inst.seleccion)
        .sort((a, b) => a.unidad_id - b.unidad_id);
      if (visibles.length === 0) {
        cont.textContent = inst.seleccion
          ? 'Tu autobús aún no transmite señal GPS en este momento.'
          : 'Aún no hay posiciones recibidas.';
        return;
      }
      visibles.forEach((f) => {
          const enLinea = minutosDesde(f.created_at) <= STALE_MIN;
          const fila = document.createElement('div');
          fila.style.cssText =
            'display:flex;justify-content:space-between;gap:12px;padding:8px 4px;' +
            'border-bottom:1px solid var(--border, #e5e7eb);cursor:pointer;font-size:14px;';
          const izq = document.createElement('span');
          const dot = document.createElement('span');
          dot.style.cssText = `display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;background:${enLinea ? '#10B981' : '#9CA3AF'};`;
          izq.append(dot, document.createTextNode(etiquetaUnidad(f.unidad_id)));
          const der = document.createElement('span');
          der.style.color = 'var(--gray-dark, #6b7280)';
          der.textContent = `${Number(f.velocidad || 0).toFixed(0)} km/h · ${textoHace(f.created_at)}`;
          fila.append(izq, der);
          fila.onclick = () => {
            const m = inst.markers.get(f.unidad_id);
            if (m && inst.map) { inst.map.setView(m.getLatLng(), 16); m.openPopup(); }
          };
          cont.appendChild(fila);
        });
    }

    async function pintarRecorrido() {
      if (inst.trail && inst.map) { inst.map.removeLayer(inst.trail); inst.trail = null; }
      if (!inst.seleccion || !inst.map) return;
      const { data, error } = await supabaseClient
        .from('ubicaciones')
        .select('lat, lng')
        .eq('unidad_id', Number(inst.seleccion))
        .order('created_at', { ascending: false })
        .limit(TRAIL_POINTS);
      if (error || !data || !data.length) return;
      inst.trail = L.polyline(data.reverse().map((p) => [p.lat, p.lng]),
        { color: '#2563eb', weight: 4, opacity: 0.8 }).addTo(inst.map);
    }

    function syncMarkersAndUI(ajustarVista) {
      if (!inst.map) return;
      inst.markers.forEach((m, id) => {
        const visible = !inst.seleccion || String(id) === inst.seleccion;
        if (!visible) { inst.map.removeLayer(m); inst.markers.delete(id); }
      });
      shared.ultimas.forEach((f) => {
        if (!inst.seleccion || String(f.unidad_id) === inst.seleccion) pintarMarcador(f);
      });
      pintarLista();

      const statusEl = $(inst.statusId);
      if (statusEl) {
        statusEl.textContent = shared.ultimas.size
          ? `Actualizado ${new Date().toLocaleTimeString('es-MX')}`
          : 'Sin datos todavía. Enciende el rastreador y espera el primer fix GPS.';
      }

      if (ajustarVista && inst.markers.size) {
        const grupo = L.featureGroup([...inst.markers.values()]);
        inst.map.fitBounds(grupo.getBounds().pad(0.3), { maxZoom: 16 });
      }
      if (typeof inst.onUpdate === 'function') inst.onUpdate(inst);
    }

    async function cargarPosiciones(ajustarVista) {
      const { data, error } = await supabaseClient
        .from('ubicaciones')
        .select('unidad_id, lat, lng, velocidad, created_at')
        .order('created_at', { ascending: false })
        .limit(500);
      if (error) {
        console.error('Rastreo: ubicaciones', error);
        const statusEl = $(inst.statusId);
        if (statusEl) statusEl.textContent = 'Error al cargar posiciones (revisa la tabla y las políticas).';
        return;
      }
      shared.ultimas.clear();
      (data || []).forEach((f) => { if (!shared.ultimas.has(f.unidad_id)) shared.ultimas.set(f.unidad_id, f); });
      syncMarkersAndUI(ajustarVista);
      await pintarRecorrido();
    }

    function poblarSelect() {
      const sel = $(inst.selectId);
      if (!sel) return;
      sel.replaceChildren(new Option('Todas las unidades', ''));
      shared.unidades.forEach((u, id) =>
        sel.appendChild(new Option(`${u.numero_eco || 'Unidad ' + id}${u.placa ? ' · ' + u.placa : ''}`, String(id))));
      sel.value = inst.seleccion;
    }

    function iniciarMapa() {
      inst.map = L.map(inst.mapId).setView([23.6, -102.5], 5);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(inst.map);

      const sel = $(inst.selectId);
      if (sel) {
        sel.addEventListener('change', (e) => {
          inst.seleccion = e.target.value;
          cargarPosiciones(true);
        });
      }
    }

    async function abrir(unidadId) {
      if (typeof L === 'undefined') { alert('No se pudo cargar el mapa (Leaflet).'); return; }
      if (!$(inst.mapId)) return;
      if (unidadId !== undefined && unidadId !== null && unidadId !== '') {
        inst.seleccion = String(unidadId);
      }
      if (!inst.iniciado) {
        iniciarMapa();
        inst.iniciado = true;
        await cargarUnidades();
        poblarSelect();
        await cargarPosiciones(true);
        suscribirRealtime();
      } else {
        poblarSelect();
        await cargarPosiciones(true);
      }
      setTimeout(() => inst.map && inst.map.invalidateSize(), 60);

      if (!inst.timer) {
        inst.timer = setInterval(() => {
          const el = $(inst.mapId);
          const visible = el && el.offsetParent !== null;
          if (visible) cargarPosiciones(false);
        }, POLL_MS);
      }
    }

    function onRealtimeInsert(fila) {
      if (!inst.iniciado || !inst.map) return;
      if (!inst.seleccion || String(fila.unidad_id) === inst.seleccion) pintarMarcador(fila);
      if (inst.trail && String(fila.unidad_id) === inst.seleccion) inst.trail.addLatLng([fila.lat, fila.lng]);
      pintarLista();
      if (typeof inst.onUpdate === 'function') inst.onUpdate(inst);
    }

    return { abrir, onRealtimeInsert };
  }

  async function cargarUnidades() {
    const { data, error } = await supabaseClient
      .from('unidades').select('id, numero_eco, placa');
    if (error) { console.error('Rastreo: unidades', error); return; }
    shared.unidades = new Map((data || []).map((u) => [u.id, u]));
  }

  const adminTracker = createTracker({
    mapId: 'rastreo-mapa',
    selectId: 'rastreo-unidad',
    statusId: 'rastreo-estado',
    listId: 'rastreo-lista',
  });

  const pasajeroTracker = createTracker({
    mapId: 'monitoreo-pasajero-mapa',
    selectId: 'monitoreo-pasajero-unidad',
    statusId: 'monitoreo-pasajero-estado',
    listId: 'monitoreo-pasajero-lista',
    onUpdate: (inst) => {
      window._pasajeroGpsActivo = true;
      const activa = inst.seleccion
        ? shared.ultimas.get(Number(inst.seleccion))
        : [...shared.ultimas.values()].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
      const velEl = $('pasajero-velocidad');
      const timerEl = $('monitoreo-timer-pasajero');
      if (!activa) {
        if (velEl) velEl.textContent = '—';
        if (timerEl) timerEl.textContent = '· Sin señal GPS aún';
        return;
      }
      if (velEl) velEl.textContent = `${Number(activa.velocidad || 0).toFixed(0)} km/h`;
      if (timerEl) timerEl.textContent = `· Señal ${textoHace(activa.created_at)}`;
    },
  });

  const RUTA_LOCAL_COORDS = [
    [17.0604, -96.7253], // Oaxaca, Oax.
    [16.9502, -96.7315], // San Bartolo Coyotepec / Zaachila
    [16.8675, -96.7836], // Zimatlán de Álvarez
    [16.8214, -96.7797], // San Pablo Huixtepec
  ];

  const UNIDADES_SIMULADAS = [
    {
      mapKey: 'sim-HLCN-07',
      unidad: 'HLCN-07',
      estado: 'En camino',
      velocidad: '68 km/h',
      lat: 16.9502,
      lng: -96.7315,
      color: '#28C76F',
    },
    {
      mapKey: 'sim-HLCN-03',
      unidad: 'HLCN-03',
      estado: 'En terminal Oaxaca',
      velocidad: '0 km/h',
      lat: 17.0604,
      lng: -96.7253,
      color: '#2B3B70',
    },
    {
      mapKey: 'sim-HLCN-11',
      unidad: 'HLCN-11',
      estado: 'Retraso 15 min',
      velocidad: '42 km/h',
      lat: 16.8675,
      lng: -96.7836,
      color: '#F59E0B',
    },
  ];

  const flota = {
    map: null,
    markers: new Map(),
    iniciado: false,
    timer: null,
  };

  function popupSimple(titulo, linea1, linea2) {
    const div = document.createElement('div');
    const b = document.createElement('strong');
    b.textContent = titulo;
    div.appendChild(b);
    div.appendChild(document.createElement('br'));
    div.appendChild(document.createTextNode(linea1));
    if (linea2) {
      div.appendChild(document.createElement('br'));
      div.appendChild(document.createTextNode(linea2));
    }
    return div;
  }

  function actualizarMarcadoresFlota(ajustarVista) {
    if (!flota.map) return;

    // 1. Marcadores simulados de ruta local Oaxaca -> San Pablo Huixtepec
    UNIDADES_SIMULADAS.forEach((u) => {
      if (!flota.markers.has(u.mapKey)) {
        const m = L.circleMarker([u.lat, u.lng], {
          radius: 9,
          weight: 2.5,
          color: '#ffffff',
          fillColor: u.color,
          fillOpacity: 0.95,
        }).addTo(flota.map);
        m.bindPopup(popupSimple(`${u.unidad} (Simulada)`, `Estado: ${u.estado}`, `Velocidad: ${u.velocidad}`));
        flota.markers.set(u.mapKey, m);
      }
    });

    // 2. Marcadores reales desde Supabase ubicaciones
    const reales = [];
    shared.ultimas.forEach((f) => {
      const key = `real-${f.unidad_id}`;
      const enLinea = minutosDesde(f.created_at) <= STALE_MIN;
      const color = enLinea ? '#28C76F' : '#6B7280';
      let m = flota.markers.get(key);
      if (!m) {
        m = L.circleMarker([f.lat, f.lng], {
          radius: 11,
          weight: 3,
          color: '#ffffff',
          fillColor: color,
          fillOpacity: 1,
        }).addTo(flota.map);
        flota.markers.set(key, m);
      } else {
        m.setLatLng([f.lat, f.lng]);
        m.setStyle({ fillColor: color });
      }
      m.bindPopup(popupDe(f));
      reales.push({
        mapKey: key,
        unidad: etiquetaUnidad(f.unidad_id),
        velocidad: `${Number(f.velocidad || 0).toFixed(0)} km/h`,
        enLinea,
        senalTexto: textoHace(f.created_at),
      });
    });

    const badge = $('monitoreo-admin-gps-badge');
    if (badge) {
      badge.textContent = reales.length
        ? `${reales.length} unidad(es) GPS real · ${UNIDADES_SIMULADAS.length} simuladas`
        : 'Mostrando ruta local (esperando señal GPS real)';
    }

    if (window.app && typeof window.app.renderMonitoreoTable === 'function') {
      window.app.renderMonitoreoTable(reales);
    }

    if (ajustarVista && flota.markers.size) {
      const grupo = L.featureGroup([...flota.markers.values()]);
      flota.map.fitBounds(grupo.getBounds().pad(0.25), { maxZoom: 14 });
    }
  }

  async function cargarFlota(ajustarVista) {
    await cargarUnidades();
    const { data, error } = await supabaseClient
      .from('ubicaciones')
      .select('unidad_id, lat, lng, velocidad, created_at')
      .order('created_at', { ascending: false })
      .limit(200);
    if (!error && data) {
      shared.ultimas.clear();
      data.forEach((f) => { if (!shared.ultimas.has(f.unidad_id)) shared.ultimas.set(f.unidad_id, f); });
    }
    actualizarMarcadoresFlota(ajustarVista);
  }

  async function abrirFlota() {
    if (typeof L === 'undefined') return;
    if (!$('monitoreo-admin-mapa')) return;
    if (!flota.iniciado) {
      flota.map = L.map('monitoreo-admin-mapa').setView([16.94, -96.75], 11);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(flota.map);

      // Línea de ruta local Oaxaca -> San Pablo Huixtepec
      L.polyline(RUTA_LOCAL_COORDS, { color: '#2B3B70', weight: 4, opacity: 0.75, dashArray: '8, 6' }).addTo(flota.map);
      L.circleMarker(RUTA_LOCAL_COORDS[0], { radius: 6, color: '#2B3B70', fillColor: '#2B3B70', fillOpacity: 1 })
        .addTo(flota.map).bindTooltip('Oaxaca, Oax.', { direction: 'top' });
      L.circleMarker(RUTA_LOCAL_COORDS[RUTA_LOCAL_COORDS.length - 1], { radius: 6, color: '#2B3B70', fillColor: '#2B3B70', fillOpacity: 1 })
        .addTo(flota.map).bindTooltip('San Pablo Huixtepec', { direction: 'bottom' });

      flota.iniciado = true;
      await cargarFlota(true);
      suscribirRealtime();
    } else {
      await cargarFlota(false);
    }
    setTimeout(() => flota.map && flota.map.invalidateSize(), 60);

    if (!flota.timer) {
      flota.timer = setInterval(() => {
        const el = $('monitoreo-admin-mapa');
        if (el && el.offsetParent !== null) cargarFlota(false);
      }, POLL_MS);
    }
  }

  function enfocarFlota(mapKey) {
    if (!flota.map) return;
    const m = flota.markers.get(mapKey);
    if (m) {
      flota.map.setView(m.getLatLng(), 14, { animate: true });
      m.openPopup();
    }
  }

  function suscribirRealtime() {
    if (shared.channel) return;
    shared.channel = supabaseClient
      .channel('ubicaciones-en-vivo')
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'ubicaciones' },
        (payload) => {
          const f = payload.new;
          if (!f) return;
          const previa = shared.ultimas.get(f.unidad_id);
          if (!previa || new Date(f.created_at) >= new Date(previa.created_at)) shared.ultimas.set(f.unidad_id, f);
          adminTracker.onRealtimeInsert(f);
          pasajeroTracker.onRealtimeInsert(f);
          if (flota.iniciado) actualizarMarcadoresFlota(false);
        })
      .subscribe();
  }

  window.rastreo = {
    abrir: () => adminTracker.abrir(),
    abrirPasajero: (unidadId) => pasajeroTracker.abrir(unidadId),
    abrirFlota,
    enfocarFlota,
  };
})();
