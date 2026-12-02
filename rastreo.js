/* Rastreo GPS en el panel de administración (Autobuses Halcón)
 * Lee la tabla `ubicaciones` de Supabase y la dibuja en un mapa Leaflet.
 * Requiere: Leaflet cargado, `supabaseClient` global (definido en index.html/jsp).
 */
(function () {
  const STALE_MIN = 5;          // minutos sin señal para marcar la unidad como "sin señal"
  const POLL_MS = 15000;        // refresco de respaldo
  const TRAIL_POINTS = 150;     // puntos del recorrido de la unidad seleccionada

  const state = {
    map: null,
    markers: new Map(),         // unidad_id -> L.circleMarker
    trail: null,
    unidades: new Map(),        // id -> {numero_eco, placa}
    ultimas: new Map(),         // unidad_id -> fila más reciente
    seleccion: '',              // '' = todas
    timer: null,
    channel: null,
    iniciado: false,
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
    const u = state.unidades.get(id);
    return u ? `${u.numero_eco || 'Unidad ' + id}${u.placa ? ' · ' + u.placa : ''}` : `Unidad ${id}`;
  }

  function popupDe(fila) {
    const div = document.createElement('div');   // textContent evita inyección de HTML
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

  function pintarMarcador(fila) {
    const enLinea = minutosDesde(fila.created_at) <= STALE_MIN;
    const estilo = {
      radius: 11, weight: 3, color: '#ffffff',
      fillColor: enLinea ? '#16a34a' : '#6b7280', fillOpacity: 1,
    };
    let m = state.markers.get(fila.unidad_id);
    if (!m) {
      m = L.circleMarker([fila.lat, fila.lng], estilo).addTo(state.map);
      state.markers.set(fila.unidad_id, m);
    } else {
      m.setLatLng([fila.lat, fila.lng]);
      m.setStyle(estilo);
    }
    m.bindPopup(popupDe(fila));
  }

  function pintarLista() {
    const cont = $('rastreo-lista');
    if (!cont) return;
    cont.replaceChildren();
    if (state.ultimas.size === 0) {
      cont.textContent = 'Aún no hay posiciones recibidas.';
      return;
    }
    [...state.ultimas.values()]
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
          const m = state.markers.get(f.unidad_id);
          if (m) { state.map.setView(m.getLatLng(), 16); m.openPopup(); }
        };
        cont.appendChild(fila);
      });
  }

  async function cargarUnidades() {
    const { data, error } = await supabaseClient
      .from('unidades').select('id, numero_eco, placa');
    if (error) { console.error('Rastreo: unidades', error); return; }
    state.unidades = new Map((data || []).map((u) => [u.id, u]));

    const sel = $('rastreo-unidad');
    sel.replaceChildren(new Option('Todas las unidades', ''));
    (data || []).forEach((u) =>
      sel.appendChild(new Option(`${u.numero_eco || 'Unidad ' + u.id}${u.placa ? ' · ' + u.placa : ''}`, String(u.id))));
    sel.value = state.seleccion;
  }

  async function cargarPosiciones(ajustarVista) {
    // Últimas posiciones recientes; de ahí tomamos la más nueva de cada unidad.
    const { data, error } = await supabaseClient
      .from('ubicaciones')
      .select('unidad_id, lat, lng, velocidad, created_at')
      .order('created_at', { ascending: false })
      .limit(500);
    if (error) {
      console.error('Rastreo: ubicaciones', error);
      $('rastreo-estado').textContent = 'Error al cargar posiciones (revisa la tabla y las políticas).';
      return;
    }
    state.ultimas.clear();
    (data || []).forEach((f) => { if (!state.ultimas.has(f.unidad_id)) state.ultimas.set(f.unidad_id, f); });

    // Mostrar solo lo seleccionado en el mapa
    state.markers.forEach((m, id) => {
      const visible = !state.seleccion || String(id) === state.seleccion;
      if (!visible) { state.map.removeLayer(m); state.markers.delete(id); }
    });
    state.ultimas.forEach((f) => {
      if (!state.seleccion || String(f.unidad_id) === state.seleccion) pintarMarcador(f);
    });

    await pintarRecorrido();
    pintarLista();

    $('rastreo-estado').textContent = state.ultimas.size
      ? `Actualizado ${new Date().toLocaleTimeString('es-MX')}`
      : 'Sin datos todavía. Enciende el rastreador y espera el primer fix GPS.';

    if (ajustarVista && state.markers.size) {
      const grupo = L.featureGroup([...state.markers.values()]);
      state.map.fitBounds(grupo.getBounds().pad(0.3), { maxZoom: 16 });
    }
  }

  async function pintarRecorrido() {
    if (state.trail) { state.map.removeLayer(state.trail); state.trail = null; }
    if (!state.seleccion) return;
    const { data, error } = await supabaseClient
      .from('ubicaciones')
      .select('lat, lng')
      .eq('unidad_id', Number(state.seleccion))
      .order('created_at', { ascending: false })
      .limit(TRAIL_POINTS);
    if (error || !data || !data.length) return;
    state.trail = L.polyline(data.reverse().map((p) => [p.lat, p.lng]),
      { color: '#2563eb', weight: 4, opacity: 0.8 }).addTo(state.map);
  }

  function suscribirRealtime() {
    if (state.channel) return;
    state.channel = supabaseClient
      .channel('ubicaciones-en-vivo')
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'ubicaciones' },
        (payload) => {
          const f = payload.new;
          if (!f) return;
          const previa = state.ultimas.get(f.unidad_id);
          if (!previa || new Date(f.created_at) >= new Date(previa.created_at)) state.ultimas.set(f.unidad_id, f);
          if (!state.seleccion || String(f.unidad_id) === state.seleccion) pintarMarcador(f);
          if (state.trail && String(f.unidad_id) === state.seleccion) state.trail.addLatLng([f.lat, f.lng]);
          pintarLista();
        })
      .subscribe();
  }

  function iniciarMapa() {
    state.map = L.map('rastreo-mapa').setView([23.6, -102.5], 5);  // vista inicial (México); se ajusta sola a las unidades
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(state.map);

    $('rastreo-unidad').addEventListener('change', (e) => {
      state.seleccion = e.target.value;
      cargarPosiciones(true);
    });
  }

  const rastreo = {
    async abrir() {
      if (typeof L === 'undefined') { alert('No se pudo cargar el mapa (Leaflet).'); return; }
      if (!state.iniciado) {
        iniciarMapa();
        state.iniciado = true;
        await cargarUnidades();
        await cargarPosiciones(true);
        suscribirRealtime();
      } else {
        await cargarPosiciones(false);
      }
      // Leaflet necesita recalcular tamaño cuando el contenedor estaba oculto
      setTimeout(() => state.map.invalidateSize(), 50);

      if (!state.timer) {
        state.timer = setInterval(() => {
          const visible = $('rastreo-mapa') && $('rastreo-mapa').offsetParent !== null;
          if (visible) cargarPosiciones(false);    // no consulta si la pestaña está oculta
        }, POLL_MS);
      }
    },
  };

  window.rastreo = rastreo;
})();
