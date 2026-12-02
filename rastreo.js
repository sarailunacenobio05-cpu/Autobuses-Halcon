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
      if (shared.ultimas.size === 0) {
        cont.textContent = 'Aún no hay posiciones recibidas.';
        return;
      }
      [...shared.ultimas.values()]
        .sort((a, b) => a.unidad_id - b.unidad_id)
        .forEach((f) => {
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

    async function abrir() {
      if (typeof L === 'undefined') { alert('No se pudo cargar el mapa (Leaflet).'); return; }
      if (!$(inst.mapId)) return;
      if (!inst.iniciado) {
        iniciarMapa();
        inst.iniciado = true;
        await cargarUnidades();
        poblarSelect();
        await cargarPosiciones(true);
        suscribirRealtime();
      } else {
        poblarSelect();
        await cargarPosiciones(false);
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
      const filas = [...shared.ultimas.values()];
      if (!filas.length) return;
      window._pasajeroGpsActivo = true;
      const activa = inst.seleccion
        ? shared.ultimas.get(Number(inst.seleccion))
        : filas.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
      if (!activa) return;
      const unitEl = $('pasajero-unidad-nombre');
      if (unitEl) unitEl.textContent = etiquetaUnidad(activa.unidad_id);
      const velEl = $('pasajero-velocidad');
      if (velEl) velEl.textContent = `${Number(activa.velocidad || 0).toFixed(0)} km/h`;
      const timerEl = $('monitoreo-timer-pasajero');
      if (timerEl) timerEl.textContent = `· Señal ${textoHace(activa.created_at)}`;
    },
  });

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
        })
      .subscribe();
  }

  window.rastreo = {
    abrir: () => adminTracker.abrir(),
    abrirPasajero: () => pasajeroTracker.abrir(),
  };
})();
