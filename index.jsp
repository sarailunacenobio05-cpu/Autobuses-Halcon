<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ page import="java.sql.*" %>
<%
    // =========================================================
    // PLANTILLA DE CONEXIÓN A BASE DE DATOS (PostgreSQL)
    // =========================================================
    /* Descomenta este bloque cuando estés listo para conectar
    Connection conn = null;
    try {
        // 1. Cargar el Driver (Asegúrate de agregar el PostgreSQL JDBC Driver .jar en "Libraries" de tu proyecto en NetBeans)
        Class.forName("org.postgresql.Driver");
        
        // 2. Establecer la conexión (el puerto por defecto en PostgreSQL es 5432)
        String url = "jdbc:postgresql://localhost:5432/tu_base_de_datos";
        String usuario = "postgres"; // Usuario por defecto suele ser postgres
        String password = ""; // Tu contraseña de PostgreSQL
        
        conn = DriverManager.getConnection(url, usuario, password);
        
        // ¡Conexión exitosa! Aquí puedes ejecutar tus consultas...
        // Ejemplo: Statement stmt = conn.createStatement();
        
    } catch(Exception e) {
        // Imprime el error oculto en el código fuente de la página para que lo puedas leer
        out.println("<!-- Error de conexión DB: " + e.getMessage() + " -->");
    } finally {
        // Siempre cerrar la conexión para no saturar el servidor
        if(conn != null) {
            try { conn.close(); } catch(SQLException ex) { }
        }
    }
    */
%>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Halcón - Boletos de Autobús</title>
    <link rel="icon" href="logo-halcon.png" type="image/png">
    <meta name="description" content="Encuentra boletos de autobús seguros para tu próximo viaje con Halcón.">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="index.css">
</head>
<body>
    <header class="navbar">
        <div class="nav-container">
            <div class="logo" onclick="app.navigate('home')" style="display: flex; align-items: center; gap: 10px;">
                <img src="logo-halcon.png" alt="Halcón Logo" style="height: 40px; width: 40px; border-radius: 50%; object-fit: cover;">
                <span>Halcón</span>
            </div>
            
            <nav class="nav-links">
                <a href="#" class="nav-link" onclick="app.navigate('autobuses')"><span class="icon">🚌</span> Autobuses</a>
                <a href="#" class="nav-link" onclick="app.navigate('rutas')"><span class="icon">📍</span> Rutas</a>
                <a href="#" class="nav-link" onclick="app.navigate('destinos')"><span class="icon">🧳</span> Destinos</a>
            </nav>

            <div class="nav-actions">
                <div class="dropdown-container">
                    <div class="dropdown" onclick="app.toggleDropdown('lang-menu')">
                        <span id="current-lang-text">Español (México)</span> <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                    <div class="dropdown-menu" id="lang-menu">
                        <a href="#" onclick="event.preventDefault(); app.setLanguage('es')">Español (México)</a>
                        <a href="#" onclick="event.preventDefault(); app.setLanguage('en')">English (US)</a>
                    </div>
                </div>
                <div class="dropdown-container">
                    <div class="dropdown" onclick="app.toggleDropdown('curr-menu')">
                        <span id="current-curr-text">MXN</span> <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                    <div class="dropdown-menu" id="curr-menu">
                        <a href="#" onclick="event.preventDefault(); app.setCurrency('MXN')">MXN - Peso Mexicano</a>
                        <a href="#" onclick="event.preventDefault(); app.setCurrency('USD')">USD - US Dollar</a>
                    </div>
                </div>
                <a href="#" id="nav-help-link" class="action-link" onclick="app.navigate('ayuda')">Ayuda</a>
                <a href="#" id="nav-trips-link" class="action-link" style="display: none;" onclick="app.navigate('trips')">Mis viajes</a>
                <a href="#" id="nav-admin-link" class="action-link" style="display: none;" onclick="app.navigate('admin')">Admin Panel</a>
                <a href="#" id="nav-cajero-link" class="action-link" style="display: none;" onclick="app.navigate('cajero')">Caja</a>
                <a href="#" id="nav-login-link" class="action-link" onclick="app.navigate('login')">Iniciar sesión</a>
                <a href="#" id="nav-logout-link" class="action-link" style="display: none;" onclick="app.handleLogout()">Cerrar sesión</a>
            </div>
        </div>
    </header>

    <main id="app-content">
        <!-- Views will be injected or toggled here -->

        <!-- HOME VIEW -->
        <div id="home-view" class="view active">
            <div class="hero-section">
                <div class="hero-content">
                    <h1>Encuentra<br>boletos de<br>autobús<br>seguros para<br>tu próximo<br>viaje</h1>
                    <p>Busca y compra fácilmente tu próximo boleto de autobús con Autobuses Halcón.</p>
                    
                    <div class="ratings">
                        <div class="rating-item">
                            <span class="icon apple-icon">🍏</span>
                            <div class="rating-text">
                                <span class="stars">⭐ 4.8 <span class="store">en App Store</span></span>
                                <span class="reviews">2.4 k reseñas</span>
                            </div>
                        </div>
                        <div class="rating-item">
                            <span class="icon play-icon">▶️</span>
                            <div class="rating-text">
                                <span class="stars">⭐ 4.7 <span class="store">en Play Store</span></span>
                                <span class="reviews">1.4 k reseñas</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="hero-image">
                    <div class="illustration-circle">
                        <div class="bus-card">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2B3B70" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2l.64-2.54c.24-.959.24-1.962 0-2.92l-1.07-4.27A3 3 0 0 0 17.66 5H4a2 2 0 0 0-2 2v10h2m15 0a2 2 0 1 1-4 0m4 0a2 2 0 1 0-4 0m-9 0H6m-2 0a2 2 0 1 1-4 0m4 0a2 2 0 1 0-4 0m-2-6h16"/></svg>
                        </div>
                    </div>
                </div>
            </div>

            <div class="search-widget">
                <div class="search-field">
                    <label>ORIGEN</label>
                    <select id="origen" onchange="app.filterDestinations()">
                        <option value="Oaxaca, Oax." selected>Oaxaca, Oax.</option>
                        <option value="Ciudad de México">Ciudad de México</option>
                        <option value="San Pablo Huixtepec">San Pablo Huixtepec</option>
                    </select>
                </div>
                <div class="search-field">
                    <label>DESTINO</label>
                    <select id="destino" onchange="app.filterDestinations()">
                        <option value="Ciudad de México" selected>Ciudad de México</option>
                        <option value="Oaxaca, Oax.">Oaxaca, Oax.</option>
                        <option value="San Pablo Huixtepec">San Pablo Huixtepec</option>
                    </select>
                </div>
                <div class="search-field">
                    <label>FECHA</label>
                    <input type="date" id="fecha" value="2026-04-14">
                </div>

                <div class="search-field">
                    <label>PASAJEROS</label>
                    <select id="pasajeros">
                        <option value="1">1 pasajero</option>
                        <option value="2">2 pasajeros</option>
                        <option value="3">3 pasajeros</option>
                        <option value="4">4 pasajeros</option>
                        <option value="5">5 pasajeros</option>
                        <option value="6">6 pasajeros</option>
                        <option value="7">7 pasajeros</option>
                        <option value="8">8 pasajeros</option>
                        <option value="9">9 pasajeros</option>
                        <option value="10">10 pasajeros</option>
                    </select>
                </div>
                <button class="btn-primary" onclick="app.handleSearch()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    Búsqueda
                </button>
            </div>

            <div class="benefits-section">
                <div class="benefit-card">
                    <div class="benefit-icon blue-bg">🛡️</div>
                    <div class="benefit-content">
                        <h3>Viajes 100% Seguros</h3>
                        <p>Reserva con confianza. Todas nuestras unidades monitoreadas por GPS y con seguro de viajero incluido para todos nuestros destinos.</p>
                    </div>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon green-bg">🎧</div>
                    <div class="benefit-content">
                        <h3>Atención Continua</h3>
                        <p>Disfruta de nuestro servicio de atención al cliente disponible las 24 horas del día en taquilla y redes sociales para asistirte.</p>
                    </div>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon light-blue-bg">📅</div>
                    <div class="benefit-content">
                        <h3>Flexibilidad en tu Boleto</h3>
                        <p>Cancela o cambia de horario tu viaje fácilmente desde nuestro portal web. Mostramos la disponibilidad en tiempo real.</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- RESULTS VIEW -->
        <div id="results-view" class="view">
            <div class="container">
                <div class="view-header" style="margin-bottom: 20px;">
                    <button class="btn-back" onclick="app.navigate('home')">← Volver al inicio</button>
                    <h2 class="view-title" style="margin: 0;">Resultados de Búsqueda y Horarios</h2>
                </div>
                
                <div class="results-table-container">
                    <table class="results-table">
                        <thead>
                            <tr>
                                <th>Hora Salida</th>
                                <th>Llegada Estimada</th>
                                <th>Tipo de Servicio</th>
                                <th>Estado</th>
                                <th id="th-price">Precio (MXN)</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody id="results-table-body">
                            <tr>
                                <td><strong>08:00 AM</strong></td>
                                <td class="text-gray">02:30 PM</td>
                                <td><strong>División México</strong></td>
                                <td><span class="badge available">🛋️ Disponible</span></td>
                                <td><strong class="price-display" data-base-price="480">$480.00</strong></td>
                                <td><button class="btn-secondary" onclick="app.navigate('seats', { time: '08:00 AM', price: 480 })">Seleccionar</button></td>
                            </tr>
                            <tr>
                                <td><strong>10:30 AM</strong></td>
                                <td class="text-gray">05:00 PM</td>
                                <td><strong>Local</strong></td>
                                <td><span class="badge available">🛋️ Disponible</span></td>
                                <td><strong class="price-display" data-base-price="40">$40.00</strong></td>
                                <td><button class="btn-secondary" onclick="app.navigate('seats', { time: '10:30 AM', price: 40 })">Seleccionar</button></td>
                            </tr>
                            <tr class="disabled-row">
                                <td class="text-gray"><strong>12:00 PM</strong></td>
                                <td class="text-gray">02:30 PM</td>
                                <td class="text-gray"><strong>División México</strong></td>
                                <td><span class="badge sold-out">🚫 Agotado</span></td>
                                <td class="text-gray"><strong class="price-display" data-base-price="480">$480.00</strong></td>
                                <td><button class="btn-disabled" disabled>No Disponible</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- SEATS VIEW (Added for realism) -->
        <div id="seats-view" class="view">
            <div class="container">
                <div class="view-header">
                    <button class="btn-back" onclick="app.navigate('results')">← Regresar</button>
                    <h2 class="view-title">Selecciona tu Asiento</h2>
                </div>
                
                <div class="seats-container">
                    <div class="bus-layout">
                        <div class="front-bus">Frente del Autobús</div>
                        <div class="seats-grid" id="seats-grid">
                            <!-- Seats injected via JS -->
                        </div>
                    </div>
                    
                    <div class="seats-summary">
                        <h3>Resumen</h3>
                        <div class="legend">
                            <div class="legend-item"><div class="seat-box available-box"></div> Disponible</div>
                            <div class="legend-item"><div class="seat-box selected-box"></div> Seleccionado</div>
                            <div class="legend-item"><div class="seat-box occupied-box"></div> Ocupado</div>
                        </div>
                        <div class="selected-seat-info" id="selected-seat-info">
                            Asiento seleccionado: <span id="seat-number">-</span>
                        </div>
                        <button class="btn-primary full-width mt-4" id="btn-continue-checkout" disabled onclick="app.navigate('passenger-info')">Continuar</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- PASSENGER INFO VIEW -->
        <div id="passenger-info-view" class="view">
            <div class="container" style="max-width: 600px;">
                <div class="view-header" style="margin-bottom: 40px; gap: 24px;">
                    <button class="btn-back" onclick="app.navigate('seats')">← Regresar</button>
                    <h2 class="view-title" style="margin-bottom: 0;">Datos del Pasajero</h2>
                </div>
                
                <div class="login-box">
                    <h3>Ingresa tus datos para los boletos</h3>
                    <p class="text-gray mb-3" style="font-size: 0.9rem;">Esta información aparecerá en tus boletos y será utilizada para enviarte la confirmación.</p>
                    
                    <form id="passenger-form" onsubmit="event.preventDefault(); app.submitPassengerInfo();">
                        <div id="passenger-forms-container">
                            <!-- Dynamic passenger forms will be injected here -->
                        </div>
                        <button type="submit" class="btn-primary full-width mt-4">Continuar a Pago</button>
                    </form>
                </div>
            </div>
        </div>

        <!-- CHECKOUT VIEW -->
        <div id="checkout-view" class="view">
            <div class="container">
                <div class="view-header">
                    <button class="btn-back" onclick="app.navigate('passenger-info')">← Regresar</button>
                    <h2 class="view-title">3. Pantalla de Checkout y Pagos</h2>
                </div>
                
                <div class="checkout-layout">
                    <div class="payment-methods">
                        <h2>Selecciona tu Método de Pago</h2>
                        
                        <div class="payment-option active-option">
                            <div class="option-header">
                                <label class="radio-label">
                                    <input type="radio" name="payment" checked>
                                    <span class="radio-custom"></span>
                                    <strong>Tarjeta Bancaria</strong>
                                </label>
                                <div class="card-icons">💳</div>
                            </div>
                            
                            <div class="card-form">
                                <div class="input-group">
                                    <span class="input-icon">💳</span>
                                    <input type="text" placeholder="Número de Tarjeta" value="4532 0192 8374 9182">
                                </div>
                                <div class="row">
                                    <div class="col">
                                        <input type="text" placeholder="MM/AA" value="12/28">
                                    </div>
                                    <div class="col">
                                        <input type="text" placeholder="CVC" value="***">
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="payment-option">
                            <div class="option-header">
                                <label class="radio-label">
                                    <input type="radio" name="payment">
                                    <span class="radio-custom"></span>
                                    <strong>Pago en Efectivo (Taquilla)</strong>
                                </label>
                                <div class="card-icons">💵</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="trip-summary">
                        <div class="summary-logo">
                            <img src="logo-halcon.png" alt="Halcón Logo" style="height: 32px; width: 32px; border-radius: 50%; object-fit: cover;">
                        </div>
                        <h2>Resumen del Viaje</h2>
                        
                        <div class="summary-details">
                            <div class="detail-row">
                                <span class="detail-label">📍 Ruta:</span>
                                <span class="detail-value">Oaxaca ➔ CDMX</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">💺 Asiento:</span>
                                <span class="detail-value highlight-bg">#<span id="checkout-seat">15</span></span>
                            </div>
                        </div>
                        
                        <div class="total-row">
                            <span>Total a Pagar:</span>
                            <span class="total-amount" id="checkout-price">$450.00</span>
                        </div>
                        
                        <button class="btn-primary full-width" onclick="app.confirmarPago()">
                            🔒 Confirmar y Pagar
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- CONFIRMATION VIEW -->
        <div id="confirmation-view" class="view">
            <div class="container">
                <h2 class="view-title">4. Pantalla de Confirmación de Compra (Boleto)</h2>
                
                <div class="ticket-container">
                    <div class="ticket-main">
                        <div class="success-header">
                            <div class="success-icon">✓</div>
                            <div>
                                <h2 class="success-title">¡Pago Exitoso!</h2>
                                <p class="success-subtitle">Tu viaje ha sido confirmado y tu boleto generado.</p>
                            </div>
                            <div class="ticket-logo">
                                <img src="logo-halcon.png" alt="Halcón Logo" style="height: 32px; width: 32px; border-radius: 50%; object-fit: cover;">
                            </div>
                        </div>
                        
                        <div class="route-info">
                            <div class="route-point">
                                <span class="point-label">ORIGEN</span>
                                <span class="point-code">OAX</span>
                                <span class="point-name">Oaxaca</span>
                            </div>
                            <div class="route-line">
                                <div class="bus-icon-center">🚌</div>
                                <div class="dashed-line"></div>
                                <span class="trip-type">Viaje Directo</span>
                            </div>
                            <div class="route-point text-right">
                                <span class="point-label">DESTINO</span>
                                <span class="point-code">CDMX</span>
                                <span class="point-name">Ciudad de México</span>
                            </div>
                        </div>
                        
                        <div class="ticket-details" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px 15px; border-top: 1px dashed var(--gray-medium); border-bottom: 1px dashed var(--gray-medium); padding: 15px 0;">
                            <div class="detail-block" style="grid-column: span 2;">
                                <span class="block-label" style="font-size: 10px; color: var(--text-gray); font-weight: 600;">PASAJERO(S) (TIPO)</span>
                                <div class="block-value text-blue" id="ticket-passenger" style="font-size: 13px; font-weight: 600; color: var(--primary); word-break: break-word; line-height: 1.4; display: flex; flex-direction: column; gap: 4px;">Magali Sarai (Adulto)</div>
                            </div>
                            <div class="detail-block">
                                <span class="block-label" style="font-size: 10px; color: var(--text-gray); font-weight: 600;">ASIENTO(S)</span>
                                <div id="ticket-seat-container" style="display: flex; flex-wrap: wrap; gap: 4px;">
                                    <span class="block-value highlight-bg text-blue" style="font-size: 13px; font-weight: 600; color: var(--primary); background: #e0f2fe; padding: 2px 8px; border-radius: 4px; display: inline-block;">#<span id="ticket-seat">15</span></span>
                                </div>
                            </div>
                            <div class="detail-block">
                                <span class="block-label" style="font-size: 10px; color: var(--text-gray); font-weight: 600;">FECHA DE COMPRA</span>
                                <span class="block-value text-blue" id="ticket-date" style="font-size: 13px; font-weight: 600; color: var(--primary);">15 May 2026</span>
                            </div>
                            <div class="detail-block">
                                <span class="block-label" style="font-size: 10px; color: var(--text-gray); font-weight: 600;">FECHA DEL VIAJE</span>
                                <span class="block-value text-blue" id="ticket-trip-date" style="font-size: 13px; font-weight: 600; color: var(--primary);">15 May 2026</span>
                            </div>
                            <div class="detail-block">
                                <span class="block-label" style="font-size: 10px; color: var(--text-gray); font-weight: 600;">HORA SALIDA</span>
                                <span class="block-value text-blue" id="ticket-time" style="font-size: 13px; font-weight: 600; color: var(--primary);">08:00 AM</span>
                            </div>
                            <div class="detail-block">
                                <span class="block-label" style="font-size: 10px; color: var(--text-gray); font-weight: 600;">PRECIO TOTAL</span>
                                <span class="block-value text-blue" id="ticket-price" style="font-size: 13px; font-weight: 600; color: var(--primary);">$0.00</span>
                            </div>
                            <div class="detail-block" style="grid-column: span 2;">
                                <span class="block-label" style="font-size: 10px; color: var(--text-gray); font-weight: 600;">ESTADO DE PAGO</span>
                                <div id="ticket-status-container" style="margin-top: 2px;">
                                    <span class="badge available" id="ticket-status" style="font-size: 11px; padding: 3px 8px; font-weight: bold; display: inline-block;">PAGADO</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="ticket-sidebar">
                        <div class="qr-section">
                            <span class="qr-label">CÓDIGO QR</span>
                            <div class="qr-code" id="ticket-qr">
                                <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="#2B3B70" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>
                            </div>
                            <span class="folio" id="ticket-folio">Folio: HLCN-982374</span>
                        </div>
                        
                        <div class="ticket-actions">
                            <button class="btn-secondary full-width">📄 Descargar PDF</button>
                            <button class="btn-outline full-width mt-2">✉️ Enviar al correo</button>
                            <button class="btn-link mt-3" onclick="app.navigate('home')">Volver al inicio</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- AUTOBUSES VIEW -->
        <div id="autobuses-view" class="view">
            <div class="container">
                <div class="view-header" style="margin-bottom: 20px;">
                    <button class="btn-back" onclick="app.navigate('home')">← Volver al inicio</button>
                    <h2 class="view-title" style="margin: 0;">Nuestra Flota</h2>
                </div>
                <div class="grid-cards">
                    <div class="fleet-card">
                        <div class="fleet-img exec-bg">🚌 División México</div>
                        <h3>Servicio División México</h3>
                        <p>Asientos reclinables de lujo, pantallas individuales y refrigerio incluido para viajes de larga distancia.</p>
                    </div>
                    <div class="fleet-card">
                        <div class="fleet-img econ-bg">🚐 Local</div>
                        <h3>Servicio Local</h3>
                        <p>Conexiones rápidas locales, asientos cómodos, aire acondicionado y la mejor tarifa para tu viaje.</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- RUTAS VIEW -->
        <div id="rutas-view" class="view">
            <div class="container">
                <div class="view-header" style="margin-bottom: 20px;">
                    <button class="btn-back" onclick="app.navigate('home')">← Volver al inicio</button>
                    <h2 class="view-title" style="margin: 0;">Rutas Populares</h2>
                </div>
                <ul class="route-list">
                    <li>📍 Oaxaca ➔ Ciudad de México</li>
                    <li>📍 Ciudad de México ➔ Oaxaca</li>
                    <li>📍 San Pablo Huixtepec ➔ Oaxaca</li>
                    <li>📍 Oaxaca ➔ San Pablo Huixtepec</li>
                </ul>
            </div>
        </div>

        <!-- DESTINOS VIEW -->
        <div id="destinos-view" class="view">
            <div class="container">
                <div class="view-header" style="margin-bottom: 20px;">
                    <button class="btn-back" onclick="app.navigate('home')">← Volver al inicio</button>
                    <h2 class="view-title" style="margin: 0;">Destinos Destacados</h2>
                </div>
                <div class="grid-cards">
                    <div class="dest-card"><h3>Oaxaca</h3></div>
                    <div class="dest-card"><h3>Ciudad de México</h3></div>
                    <div class="dest-card"><h3>San Pablo Huixtepec</h3></div>
                </div>
            </div>
        </div>

        <!-- AYUDA / QUEJAS VIEW -->
        <div id="ayuda-view" class="view">
            <div class="container" style="max-width: 600px;">
                <div class="view-header" style="margin-bottom: 20px;">
                    <button class="btn-back" onclick="app.navigate('home')">← Volver al inicio</button>
                    <h2 class="view-title" style="margin: 0;">Centro de Ayuda y Quejas</h2>
                </div>
                <div class="help-box mb-4">
                    <h3>¿Cómo puedo cancelar mi boleto?</h3>
                    <p class="mb-2">Puedes solicitar la cancelación de tus boletos activos aquí. El administrador revisará y procesará la eliminación del boleto para liberar tu asiento.</p>
                    <div id="cancelacion-boletos-container">
                        <!-- Dynamic active tickets will be loaded here -->
                    </div>
                </div>
                
                <div class="login-box">
                    <h3>Registrar una Queja o Sugerencia</h3>
                    <p class="text-gray mb-3" style="font-size: 0.9rem;">Tu opinión es importante. Por favor llena el siguiente formulario.</p>
                    
                    <div class="input-group-auth">
                        <label>Tipo de Reporte</label>
                        <select id="queja-tipo" style="width: 100%; padding: 0.8rem; border: 1px solid var(--gray-medium); border-radius: 8px; font-family: inherit;">
                            <option value="Servicio">Servicio al Cliente</option>
                            <option value="Retraso">Retraso de Unidad</option>
                            <option value="Limpieza">Limpieza</option>
                            <option value="Conductor">Atención del Conductor</option>
                            <option value="Sugerencia">Sugerencia General</option>
                        </select>
                    </div>
                    
                    <div class="input-group-auth mt-3">
                        <label>Descripción del incidente</label>
                        <textarea id="queja-descripcion" placeholder="Describe detalladamente la situación..." style="width: 100%; padding: 0.8rem; border: 1px solid var(--gray-medium); border-radius: 8px; font-family: inherit; min-height: 100px; resize: vertical;"></textarea>
                    </div>
                    
                    <button class="btn-primary full-width mt-4" onclick="app.enviarQueja()">Enviar Reporte</button>
                </div>
            </div>
        </div>

        <!-- MIS VIAJES VIEW -->
        <div id="trips-view" class="view">
            <div class="container">
                <div class="view-header" style="margin-bottom: 20px;">
                    <button class="btn-back" onclick="app.navigate('home')">← Volver al inicio</button>
                    <h2 class="view-title" style="margin: 0;">Mis Viajes</h2>
                </div>
                
                <div style="display: flex; gap: 1rem; margin-bottom: 2rem; border-bottom: 2px solid var(--gray-light);">
                    <h3 style="margin-bottom: 0; padding-bottom: 0.5rem; border-bottom: 3px solid var(--primary); color: var(--text-color); cursor: pointer; flex: 1; text-align: center;" onclick="app.switchTripsTab('activos', this)">Activos</h3>
                    <h3 style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; flex: 1; text-align: center;" onclick="app.switchTripsTab('pasados', this)">Pasados</h3>
                </div>

                <!-- ACTIVOS TAB -->
                <div id="trips-activos" class="trips-tab active">
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>Ruta</th>
                                    <th>Pasajero</th>
                                    <th>Fecha</th>
                                    <th>Asiento(s)</th>
                                    <th>Estado</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody id="trips-activos-body">
                                <!-- Dynamic active trips -->
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- PASADOS TAB -->
                <div id="trips-pasados" class="trips-tab" style="display: none;">
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>Ruta</th>
                                    <th>Pasajero</th>
                                    <th>Fecha</th>
                                    <th>Asiento(s)</th>
                                    <th>Estado</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody id="trips-pasados-body">
                                <!-- Dynamic past trips -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <!-- LOGIN / REGISTRO VIEW -->
        <div id="login-view" class="view">
            <div class="container" style="max-width: 450px;">
                <div class="view-header" style="margin-bottom: 20px;">
                    <button class="btn-back" onclick="app.navigate('home')">← Volver al inicio</button>
                </div>
                <div style="display: flex; gap: 1rem; margin-bottom: 2rem; border-bottom: 2px solid var(--gray-light);">
                    <h2 class="view-title" style="margin-bottom: 0; padding-bottom: 0.5rem; border-bottom: 3px solid var(--primary); cursor: pointer; flex: 1; text-align: center;" onclick="document.getElementById('login-form').style.display='block'; document.getElementById('register-form').style.display='none'; this.style.borderBottom='3px solid var(--primary)'; this.style.color='var(--text-color)'; this.nextElementSibling.style.borderBottom='none'; this.nextElementSibling.style.color='var(--gray-dark)';">Iniciar Sesión</h2>
                    <h2 class="view-title" style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; flex: 1; text-align: center;" onclick="document.getElementById('register-form').style.display='block'; document.getElementById('login-form').style.display='none'; this.style.borderBottom='3px solid var(--primary)'; this.style.color='var(--text-color)'; this.previousElementSibling.style.borderBottom='none'; this.previousElementSibling.style.color='var(--gray-dark)';">Registrarse</h2>
                </div>
                
                <!-- Formulario Iniciar Sesión -->
                <div class="login-box" id="login-form">
                    <div class="input-group-auth">
                        <label>Correo Electrónico</label>
                        <input type="email" id="login-email" placeholder="tu@correo.com">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Contraseña</label>
                        <input type="password" id="login-password" placeholder="••••••••">
                    </div>
                    <button class="btn-primary full-width mt-4" onclick="app.handleLogin()">Ingresar</button>
                </div>

                <!-- Formulario Registro de Usuario -->
                <div class="login-box" id="register-form" style="display: none;">
                    <div class="input-group-auth">
                        <label>Nombre Completo</label>
                        <input type="text" id="reg-name" placeholder="Ej. Juan Pérez">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Correo Electrónico</label>
                        <input type="email" id="reg-email" placeholder="tu@correo.com">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Teléfono</label>
                        <input type="tel" id="reg-phone" placeholder="10 dígitos">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Fecha de Nacimiento</label>
                        <input type="date" id="reg-birthdate" min="1901-01-01">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Contraseña</label>
                        <input type="password" id="reg-password" placeholder="Crea una contraseña">
                    </div>
                    <button class="btn-primary full-width mt-4" onclick="app.handleRegister()">Crear Cuenta</button>
                </div>
            </div>
        </div>

        <!-- ADMIN VIEW -->
        <div id="admin-view" class="view">
            <div class="container">
                <div class="view-header" style="margin-bottom: 20px;">
                    <button class="btn-back" onclick="app.navigate('home')">← Volver al inicio</button>
                    <h2 class="view-title" style="margin: 0;">Panel de Administración</h2>
                </div>
                
                <div style="display: flex; gap: 1rem; margin-bottom: 2rem; border-bottom: 2px solid var(--gray-light);">
                    <h3 style="margin-bottom: 0; padding-bottom: 0.5rem; border-bottom: 3px solid var(--primary); color: var(--text-color); cursor: pointer; flex: 1; text-align: center;" onclick="app.switchAdminTab('socios', this)">Socios</h3>
                    <h3 style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; flex: 1; text-align: center;" onclick="app.switchAdminTab('unidades', this)">Unidades</h3>
                    <h3 style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; flex: 1; text-align: center;" onclick="app.switchAdminTab('conductores', this)">Conductores</h3>
                    <h3 style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; flex: 1; text-align: center;" onclick="app.switchAdminTab('viajes', this)">Viajes</h3>
                    <h3 style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; flex: 1; text-align: center; display: flex; align-items: center; justify-content: center; gap: 5px;" onclick="app.switchAdminTab('quejas', this)">
                        Quejas
                        <span id="quejas-badge" class="badge-dot" style="display: none; background-color: #ef4444; width: 8px; height: 8px; border-radius: 50%;"></span>
                    </h3>
                </div>

                <!-- SOCIOS TAB -->
                <div id="admin-socios" class="admin-tab active">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3>Gestión de Socios</h3>
                        <button class="btn-primary" onclick="app.openSocioModal('add')">+ Nuevo Socio</button>
                    </div>
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Concesiones</th>
                                    <th>Participación (%)</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="socios-table-body">
                                <tr>
                                    <td>1</td>
                                    <td><strong>Carlos Martínez</strong></td>
                                    <td>5</td>
                                    <td>15.5%</td>
                                    <td><button class="btn-secondary" style="padding: 5px 10px; font-size: 12px;" onclick="app.openSocioModal('edit', this)">Editar</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- UNIDADES TAB -->
                <div id="admin-unidades" class="admin-tab" style="display: none;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3>Gestión de Unidades</h3>
                        <button class="btn-primary" onclick="app.openUnidadModal('add')">+ Nueva Unidad</button>
                    </div>
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>No. Eco</th>
                                    <th>Placa</th>
                                    <th>Capacidad</th>
                                    <th>Servicio</th>
                                    <th>Estado</th>
                                    <th>Socio ID</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="unidades-table-body">
                                <tr>
                                    <td><strong>ECO-102</strong></td>
                                    <td>XYZ-987</td>
                                    <td>40</td>
                                    <td>Ejecutivo</td>
                                    <td><span class="badge available">Activo</span></td>
                                    <td>1</td>
                                    <td><button class="btn-secondary" style="padding: 5px 10px; font-size: 12px;" onclick="app.openUnidadModal('edit', this)">Editar</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- CONDUCTORES TAB -->
                <div id="admin-conductores" class="admin-tab" style="display: none;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3>Gestión de Conductores</h3>
                        <button class="btn-primary" onclick="app.openConductorModal('add')">+ Nuevo Conductor</button>
                    </div>
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Licencia</th>
                                    <th>Vencimiento</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="conductores-table-body">
                                <tr>
                                    <td>101</td>
                                    <td><strong>Juan Pérez</strong></td>
                                    <td>LIC-45678</td>
                                    <td>2028-10-15</td>
                                    <td><span class="badge available">Activo</span></td>
                                    <td><button class="btn-secondary" style="padding: 5px 10px; font-size: 12px;" onclick="app.openConductorModal('edit', this)">Editar</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <!-- VIAJES TAB -->
                <div id="admin-viajes" class="admin-tab" style="display: none;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3>Gestión de Viajes</h3>
                        <button class="btn-primary" onclick="app.openViajeModal('add')">+ Nuevo Viaje</button>
                    </div>
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Ruta</th>
                                    <th>Fecha Salida</th>
                                    <th>Hora Salida</th>
                                    <th>Hora Llegada</th>
                                    <th>Servicio</th>
                                    <th>Precio</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="viajes-table-body">
                                <tr><td colspan="9" style="text-align:center; color: var(--gray-dark); padding: 2rem;">Cargando viajes...</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <!-- QUEJAS Y CANCELACIONES TAB -->
                <div id="admin-quejas" class="admin-tab" style="display: none;">
                    <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--gray-light); flex-wrap: wrap;">
                        <h4 id="subtab-quejas-btn" style="margin-bottom: 0; padding-bottom: 0.5rem; border-bottom: 2px solid var(--primary); color: var(--text-color); cursor: pointer; font-size: 1rem;" onclick="app.switchQuejasSubTab('quejas')">Quejas y Sugerencias</h4>
                        <h4 id="subtab-cancelaciones-btn" style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; font-size: 1rem;" onclick="app.switchQuejasSubTab('cancelaciones')">Solicitudes de Cancelación</h4>
                        <h4 id="subtab-pendientes-btn" style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; font-size: 1rem;" onclick="app.switchQuejasSubTab('pendientes')">Boletos Pendientes de Pago</h4>
                    </div>

                    <!-- SUB-TAB QUEJAS -->
                    <div id="quejas-subtab-content">
                        <div class="results-table-container">
                            <table class="results-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Usuario</th>
                                        <th>Tipo Reporte</th>
                                        <th>Descripción</th>
                                        <th>Fecha</th>
                                        <th>Estado</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody id="quejas-table-body">
                                    <tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">Cargando quejas...</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- SUB-TAB CANCELACIONES -->
                    <div id="cancelaciones-subtab-content" style="display: none;">
                        <div class="results-table-container">
                            <table class="results-table">
                                <thead>
                                    <tr>
                                        <th>ID Boleto</th>
                                        <th>Pasajero</th>
                                        <th>Ruta</th>
                                        <th>Fecha Viaje</th>
                                        <th>Asiento</th>
                                        <th>Precio</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody id="cancelaciones-table-body">
                                    <tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">Cargando solicitudes de cancelación...</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- SUB-TAB PENDIENTES -->
                    <div id="pendientes-subtab-content" style="display: none;">
                        <div class="results-table-container">
                            <table class="results-table">
                                <thead>
                                    <tr>
                                        <th>ID Boleto</th>
                                        <th>Pasajero</th>
                                        <th>Ruta</th>
                                        <th>Fecha Viaje</th>
                                        <th>Asiento</th>
                                        <th>Precio</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody id="pendientes-table-body">
                                    <tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">Cargando boletos pendientes de pago...</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- CAJERO VIEW -->
        <div id="cajero-view" class="view">
            <div class="container">
                <div class="view-header" style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
                    <h2 class="view-title" style="margin: 0;">Panel de Caja (Taquilla)</h2>
                    <button class="btn-back" onclick="app.handleLogout()" style="background-color: var(--primary); border: none; font-weight: 600; padding: 0.5rem 1rem;">Cerrar sesión</button>
                </div>
                
                <div style="background: white; border-radius: 12px; padding: 1.5rem; box-shadow: var(--shadow-sm); border: 1px solid var(--gray-light);">
                    <h3 style="margin-top: 0; margin-bottom: 1.5rem; color: var(--primary); font-weight: 700;">Aprobación de Boletos en Taquilla</h3>
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>ID Boleto</th>
                                    <th>Pasajero</th>
                                    <th>Ruta</th>
                                    <th>Fecha Viaje</th>
                                    <th>Asiento</th>
                                    <th>Precio</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="cajero-table-body">
                                <tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">Cargando boletos pendientes de pago...</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <!-- SOCIO MODAL -->
        <div id="modal-socio" class="admin-modal">
            <div class="admin-modal-content">
                <div class="admin-modal-header">
                    <h3 id="modal-socio-title">Agregar Socio</h3>
                    <span class="admin-modal-close" onclick="app.closeAdminModal('modal-socio')">&times;</span>
                </div>
                <form id="form-socio" onsubmit="event.preventDefault(); app.saveSocio();">
                    <input type="hidden" id="socio-mode" value="add">
                    <div class="input-group-auth">
                        <label>ID Socio</label>
                        <input type="text" id="socio-id" placeholder="Automático (ej. 2)">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Nombre(s)</label>
                        <input type="text" id="socio-nombre" required placeholder="Nombre(s) del socio">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Apellido Paterno</label>
                        <input type="text" id="socio-apellidoP" placeholder="Apellido paterno">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Apellido Materno</label>
                        <input type="text" id="socio-apellidoM" placeholder="Apellido materno">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Concesiones</label>
                        <input type="number" id="socio-concesiones" required min="0" placeholder="Cantidad de concesiones">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Participación (%)</label>
                        <input type="number" id="socio-participacion" required min="0" max="100" step="0.1" placeholder="Porcentaje de participación">
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 24px;">
                        <button type="submit" class="btn-primary" style="flex: 1;">Guardar</button>
                        <button type="button" class="btn-back" style="flex: 1;" onclick="app.closeAdminModal('modal-socio')">Cancelar</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- UNIDAD MODAL -->
        <div id="modal-unidad" class="admin-modal">
            <div class="admin-modal-content">
                <div class="admin-modal-header">
                    <h3 id="modal-unidad-title">Agregar Unidad</h3>
                    <span class="admin-modal-close" onclick="app.closeAdminModal('modal-unidad')">&times;</span>
                </div>
                <form id="form-unidad" onsubmit="event.preventDefault(); app.saveUnidad();">
                    <input type="hidden" id="unidad-mode" value="add">
                    <input type="hidden" id="original-eco" value="">
                    <div class="input-group-auth">
                        <label>No. Eco</label>
                        <input type="text" id="unidad-eco" required placeholder="ECO-103">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Placa</label>
                        <input type="text" id="unidad-placa" required placeholder="AAA-123">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Capacidad</label>
                        <input type="number" id="unidad-capacidad" required min="1" placeholder="Ej. 40">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Servicio</label>
                        <select id="unidad-servicio" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="Local">Local</option>
                            <option value="División México">División México</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Estado</label>
                        <select id="unidad-estado" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="Activo">Activo</option>
                            <option value="Inactivo">Inactivo</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Socio ID</label>
                        <input type="number" id="unidad-socio-id" required placeholder="ID del Socio asignado">
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 24px;">
                        <button type="submit" class="btn-primary" style="flex: 1;">Guardar</button>
                        <button type="button" class="btn-back" style="flex: 1;" onclick="app.closeAdminModal('modal-unidad')">Cancelar</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- VIAJE MODAL -->
        <div id="modal-viaje" class="admin-modal">
            <div class="admin-modal-content">
                <div class="admin-modal-header">
                    <h3 id="modal-viaje-title">Agregar Viaje</h3>
                    <span class="admin-modal-close" onclick="app.closeAdminModal('modal-viaje')">&times;</span>
                </div>
                <form id="form-viaje" onsubmit="event.preventDefault(); app.saveViaje();">
                    <input type="hidden" id="viaje-mode" value="add">
                    <input type="hidden" id="viaje-id" value="">
                    <div class="input-group-auth">
                        <label>Ruta</label>
                        <select id="viaje-ruta-id" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="" disabled selected>Selecciona una ruta</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Unidad (Autobús)</label>
                        <select id="viaje-unidad-id" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="" disabled selected>Selecciona una unidad</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Conductor</label>
                        <select id="viaje-conductor-id" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="" disabled selected>Selecciona un conductor</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Fecha de Salida</label>
                        <input type="date" id="viaje-fecha" required>
                    </div>
                    <div style="display: flex; gap: 10px;" class="mt-3">
                        <div class="input-group-auth" style="flex: 1;">
                            <label>Hora de Salida</label>
                            <input type="time" id="viaje-hora-salida" required>
                        </div>
                        <div class="input-group-auth" style="flex: 1;">
                            <label>Hora de Llegada</label>
                            <input type="time" id="viaje-hora-llegada" required>
                        </div>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Tipo de Servicio</label>
                        <select id="viaje-servicio" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;" onchange="app.onViajeServicioChange(this.value)">
                            <option value="Local">Local</option>
                            <option value="División México">División México</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Precio ($)</label>
                        <input type="number" id="viaje-precio" required min="0" step="0.01" placeholder="Ej. 450.00">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Estado</label>
                        <select id="viaje-estado" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="Disponible">Disponible</option>
                            <option value="Completo">Completo</option>
                            <option value="Cancelado">Cancelado</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Capacidad (asientos)</label>
                        <input type="number" id="viaje-capacidad" required min="1" placeholder="Ej. 40" value="40">
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 24px;">
                        <button type="submit" class="btn-primary" style="flex: 1;">Guardar</button>
                        <button type="button" class="btn-back" style="flex: 1;" onclick="app.closeAdminModal('modal-viaje')">Cancelar</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- CONDUCTOR MODAL -->
        <div id="modal-conductor" class="admin-modal">
            <div class="admin-modal-content">
                <div class="admin-modal-header">
                    <h3 id="modal-conductor-title">Agregar Conductor</h3>
                    <span class="admin-modal-close" onclick="app.closeAdminModal('modal-conductor')">&times;</span>
                </div>
                <form id="form-conductor" onsubmit="event.preventDefault(); app.saveConductor();">
                    <input type="hidden" id="conductor-mode" value="add">
                    <div class="input-group-auth">
                        <label>ID Conductor</label>
                        <input type="text" id="conductor-id" placeholder="Ej. 102">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Nombre(s)</label>
                        <input type="text" id="conductor-nombre" required placeholder="Nombre(s) del conductor">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Apellido Paterno</label>
                        <input type="text" id="conductor-apellidoP" placeholder="Apellido paterno">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Apellido Materno</label>
                        <input type="text" id="conductor-apellidoM" placeholder="Apellido materno">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Licencia</label>
                        <input type="text" id="conductor-licencia" required placeholder="Ej. LIC-12345">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Vencimiento de Licencia</label>
                        <input type="date" id="conductor-vencimiento" required>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Estado</label>
                        <select id="conductor-estado" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="Activo">Activo</option>
                            <option value="Inactivo">Inactivo</option>
                        </select>
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 24px;">
                        <button type="submit" class="btn-primary" style="flex: 1;">Guardar</button>
                        <button type="button" class="btn-back" style="flex: 1;" onclick="app.closeAdminModal('modal-conductor')">Cancelar</button>
                    </div>
                </form>
            </div>
        </div>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script>
        const SUPABASE_URL = 'https://agbwxxhhtoalkeinssax.supabase.co';
        const SUPABASE_KEY = 'sb_publishable_UrNM1q1Q4lIupHSoIrnKBg_tPJzBmPd';
        const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    </script>
    <script src="app.js?v=4"></script>
</body>
</html>
