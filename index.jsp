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
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
</head>
<body>
    <header class="navbar">
        <div class="nav-container">
            <div class="logo" onclick="app.navigate('home')" style="display: flex; align-items: center; gap: 10px;">
                <img src="logo-halcon.png" alt="Halcón Logo" style="height: 40px; width: 40px; border-radius: 50%; object-fit: cover;">
                <span>Halcón</span>
            </div>
            
            <nav class="nav-links">
                <a href="#" class="nav-link" onclick="app.navigate('autobuses')">Autobuses</a>
                <a href="#" class="nav-link" onclick="app.navigate('rutas')">Rutas</a>
                <a href="#" class="nav-link" onclick="app.navigate('destinos')">Destinos</a>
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
                <a href="#" id="nav-perfil-link" class="action-link" style="display: none;" onclick="app.navigate('perfil')">Mi Perfil</a>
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
                            <span class="icon apple-icon"></span>
                            <div class="rating-text">
                                <span class="stars">⭐ 4.8 <span class="store">en App Store</span></span>
                                <span class="reviews">2.4 k reseñas</span>
                            </div>
                        </div>
                        <div class="rating-item">
                            <span class="icon play-icon">▶</span>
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
                    <input type="number" id="pasajeros" min="1" value="1" placeholder="1">
                </div>
                <button class="btn-primary" onclick="app.handleSearch()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    Búsqueda
                </button>
            </div>

            <div class="benefits-section">
                <div class="benefit-card">
                    <div class="benefit-icon blue-bg"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                    <div class="benefit-content">
                        <h3>Viajes 100% Seguros</h3>
                        <p>Reserva con confianza. Todas nuestras unidades monitoreadas por GPS y con seguro de viajero incluido para todos nuestros destinos.</p>
                    </div>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon green-bg"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg></div>
                    <div class="benefit-content">
                        <h3>Atención Continua</h3>
                        <p>Disfruta de nuestro servicio de atención al cliente disponible las 24 horas del día en taquilla y redes sociales para asistirte.</p>
                    </div>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon light-blue-bg"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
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
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody id="results-table-body">
                            <tr>
                                <td><strong>08:00 AM</strong></td>
                                <td class="text-gray">02:30 PM</td>
                                <td><strong>División México</strong></td>
                                <td><span class="badge available">Disponible</span></td>
                                <td><strong class="price-display" data-base-price="480">$480.00</strong></td>
                                <td><button class="btn-secondary" onclick="app.navigate('seats', { time: '08:00 AM', price: 480 })">Seleccionar</button></td>
                            </tr>
                            <tr>
                                <td><strong>10:30 AM</strong></td>
                                <td class="text-gray">05:00 PM</td>
                                <td><strong>Local</strong></td>
                                <td><span class="badge available">Disponible</span></td>
                                <td><strong class="price-display" data-base-price="40">$40.00</strong></td>
                                <td><button class="btn-secondary" onclick="app.navigate('seats', { time: '10:30 AM', price: 40 })">Seleccionar</button></td>
                            </tr>
                            <tr class="disabled-row">
                                <td class="text-gray"><strong>12:00 PM</strong></td>
                                <td class="text-gray">02:30 PM</td>
                                <td class="text-gray"><strong>División México</strong></td>
                                <td><span class="badge sold-out">Agotado</span></td>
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
                    <button class="btn-back" onclick="app.regresarDeAsientos()">← Regresar</button>
                    <div>
                        <h2 class="view-title" id="seats-view-title" style="margin-bottom: 4px;">Selecciona tu Asiento</h2>
                        <p id="seats-view-subtitle" style="margin: 0; color: var(--text-gray); font-size: 14px; font-weight: 500;"></p>
                    </div>
                </div>
                
                <div class="seats-container">
                    <div class="bus-layout-wrapper">
                        <div class="bus-scroll-hint">Desliza horizontalmente para ver todos los asientos </div>
                        <div class="bus-layout horizontal">
                            <div class="bus-front-cap" title="Frente del autobús / Cabina del conductor">
                                <div class="driver-cabin">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"/>
                                        <path d="m4.93 4.93 4.24 4.24"/>
                                        <path d="m14.83 9.17 4.24-4.24"/>
                                        <path d="M12 12v9"/>
                                        <circle cx="12" cy="12" r="3"/>
                                    </svg>
                                    <span>FRENTE</span>
                                </div>
                            </div>
                            <div class="bus-body-wrapper">
                                <div class="bus-window-rail top"><span>VENTANA</span></div>
                                <div class="seats-grid" id="seats-grid">
                                    <!-- Seats injected via JS -->
                                </div>
                                <div class="bus-window-rail bottom"><span>VENTANA</span></div>
                            </div>
                            <div class="bus-rear-cap" title="Parte trasera del autobús">
                                <span>TRASERA</span>
                            </div>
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
                        <button class="btn-primary full-width mt-4" id="btn-continue-checkout" disabled onclick="app.continuarDesdeAsientos()">Continuar</button>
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
                                <div class="card-icons"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg></div>
                            </div>
                            
                            <div class="card-form" id="card-payment-form">
                                <div class="input-group">
                                    <span class="input-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg></span>
                                    <input type="text" id="card-number" maxlength="19" inputmode="numeric" autocomplete="cc-number" placeholder="Ej. 4532 0192 8374 9182">
                                </div>
                                <div class="row">
                                    <div class="col">
                                        <input type="text" id="card-expiry" maxlength="5" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/AA (Ej. 12/28)">
                                    </div>
                                    <div class="col">
                                        <input type="password" id="card-cvc" maxlength="4" inputmode="numeric" autocomplete="cc-csc" placeholder="CVC (Ej. 123)">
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
                                <div class="card-icons"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="trip-summary">
                        <div class="summary-logo">
                            <img src="logo-halcon.png" alt="Halcón Logo" style="height: 32px; width: 32px; border-radius: 50%; object-fit: cover;">
                        </div>
                        <h2>Resumen del Viaje</h2>
                        
                        <div class="summary-details" id="checkout-summary-details">
                            <div class="detail-row">
                                <span class="detail-label">Ruta:</span>
                                <span class="detail-value" id="checkout-ruta">Oaxaca CDMX</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Asiento:</span>
                                <span class="detail-value highlight-bg">#<span id="checkout-seat">15</span></span>
                            </div>
                        </div>
                        
                        <div class="total-row">
                            <span>Total a Pagar:</span>
                            <span class="total-amount" id="checkout-price">$450.00</span>
                        </div>

                        <!-- Política de Cancelación previa al pago -->
                        <div class="checkout-cancellation-policy">
                            <span class="policy-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
                            <div class="policy-text">
                                <strong>Política de cancelación:</strong> En caso de requerir una cancelación, la solicitud debe realizarse con un <strong>mínimo de 2 horas de anticipación</strong> a la hora de salida programada del autobús.
                            </div>
                        </div>
                        
                        <button class="btn-primary full-width" id="btn-confirm-payment" onclick="app.confirmarPago()">
                            Confirmar y Pagar
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- CONFIRMATION VIEW -->
        <div id="confirmation-view" class="view">
            <div class="container">
                <h2 class="view-title">4. Pantalla de Confirmación de Compra (Boletos)</h2>
                
                <div id="tickets-confirmation-wrapper" class="tickets-confirmation-wrapper">
                    <!-- Banner de Estado de Pago / Reservación -->
                    <div class="confirmation-status-banner">
                        <div class="success-icon"></div>
                        <div class="status-texts">
                            <h2 class="success-title">¡Pago Exitoso!</h2>
                            <p class="success-subtitle">Tu viaje ha sido confirmado y tus boletos han sido generados.</p>
                        </div>
                    </div>

                    <!-- Política de Cancelación en el Resumen de Boletos -->
                    <div class="ticket-cancellation-banner">
                        <div class="cancellation-icon"></div>
                        <div class="cancellation-info">
                            <strong>Política de cancelación:</strong> Cualquier solicitud de cancelación debe realizarse con un <strong>mínimo de 2 horas de anticipación</strong> a la hora de salida del autobús.
                        </div>
                    </div>

                    <!-- Lista de boletos individuales -->
                    <div id="individual-tickets-list" class="individual-tickets-list">
                        <!-- Se inyecta un boleto separado por cada pasajero y trayecto -->
                    </div>
                </div>

                <div class="confirmation-actions-container">
                    <button class="btn-secondary" onclick="app.downloadPDF()">Descargar Boletos (PDF)</button>
                    <button class="btn-outline" onclick="app.sendEmail()">Enviar al correo</button>
                    <button class="btn-link" onclick="app.navigate('home')">Volver al inicio</button>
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
                        <div class="fleet-img exec-bg">División México</div>
                        <h3>Servicio División México</h3>
                        <p>Asientos reclinables de lujo, pantallas individuales y refrigerio incluido para viajes de larga distancia.</p>
                    </div>
                    <div class="fleet-card">
                        <div class="fleet-img econ-bg">Local</div>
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
                    <li>Oaxaca Ciudad de México</li>
                    <li>Ciudad de México Oaxaca</li>
                    <li>San Pablo Huixtepec Oaxaca</li>
                    <li>Oaxaca San Pablo Huixtepec</li>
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
                    <p class="mb-2">Puedes solicitar la cancelación de tus boletos activos aquí. <strong>Importante:</strong> Las cancelaciones deben realizarse con un mínimo de <strong>2 horas de anticipación</strong> a la salida del autobús. Pasado ese tiempo, la cancelación quedará inhabilitada.</p>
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
                        <label>Descripción del incidente<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <textarea id="queja-descripcion" placeholder="Ej. El aire acondicionado no funcionaba en el asiento 12..." style="width: 100%; padding: 0.8rem; border: 1px solid var(--gray-medium); border-radius: 8px; font-family: inherit; min-height: 100px; resize: vertical;" required></textarea>
                    </div>
                    
                    <button class="btn-primary full-width mt-4" onclick="app.enviarQueja()">Enviar Reporte</button>
                </div>

                <!-- MIS REPORTES Y QUEJAS (HU-26) -->
                <div class="help-box mt-4" id="mis-quejas-section" style="margin-top: 24px;">
                    <h3>Mis Reportes y Quejas</h3>
                    <p class="mb-2" style="font-size: 0.9rem; color: var(--text-gray);">Consulta aquí el estado de seguimiento de los reportes que has enviado (Pendiente, En Revisión o Resuelta).</p>
                    <div id="mis-quejas-container">
                        <p style="color: var(--gray-dark); font-size: 0.9rem;">Inicia sesión para ver el seguimiento de tus reportes.</p>
                    </div>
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

                <div class="cancel-policy-banner" style="background: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 8px; padding: 14px 18px; margin-bottom: 20px; display: flex; align-items: center; gap: 12px; color: #1E40AF; font-size: 15.5px; line-height: 1.55; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                    <div>
                        <strong>Política de Cancelación:</strong> Las cancelaciones de boletos deben realizarse con un <strong>mínimo de 2 horas de anticipación</strong> a la salida del autobús. Pasado ese tiempo, el botón de cancelación quedará inhabilitado.
                    </div>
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
                                    <th>Acciones</th>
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
                                    <th>Acciones</th>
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
                        <label>Correo Electrónico<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="email" id="login-email" placeholder="Ej. correo@ejemplo.com" required maxlength="100">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Contraseña<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <div class="password-wrapper">
                            <input type="password" id="login-password" placeholder="••••••••" required maxlength="32">
                            <button type="button" class="toggle-pass-btn" onclick="app.togglePasswordVisibility('login-password', this)" title="Ver contraseña"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
                        </div>
                    </div>
                    <div style="text-align: right; margin-top: 8px;">
                        <a href="#" onclick="event.preventDefault(); app.mostrarRecuperarContrasena();" style="font-size: 0.85rem; color: var(--primary); text-decoration: underline; font-weight: 500;">¿Olvidaste tu contraseña?</a>
                    </div>
                    <button id="btn-login" class="btn-primary full-width mt-4" onclick="app.handleLogin()" disabled>Ingresar</button>
                </div>

                <!-- Formulario Recuperación de Contraseña (HU-22) -->
                <div class="login-box" id="recover-form" style="display: none;">
                    <h3 style="margin-bottom: 8px; color: var(--primary);">Recuperar Contraseña</h3>
                    <p class="text-gray mb-3" style="font-size: 0.88rem;">Ingresa tu correo registrado para recibir un código temporal y restablecer tu contraseña.</p>
                    <div id="recover-step-1">
                        <div class="input-group-auth">
                            <label>Correo Electrónico Registrado<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                            <input type="email" id="recover-email" placeholder="Ej. correo@ejemplo.com" required maxlength="100">
                        </div>
                        <button id="btn-recover-send" class="btn-primary full-width mt-4" onclick="app.enviarCodigoRecuperacion()" disabled>Enviar código de recuperación</button>
                    </div>
                    <div id="recover-step-2" style="display: none;">
                        <div class="input-group-auth">
                            <label>Código de Verificación (6 dígitos)<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                            <input type="text" id="recover-code" maxlength="6" placeholder="Ej. 482910" required>
                        </div>
                        <div class="input-group-auth mt-3">
                            <label>Nueva Contraseña<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                            <div class="password-wrapper">
                                <input type="password" id="recover-new-password" placeholder="Mín. 8 caracteres, mayús., minús., número y símbolo" required maxlength="32">
                                <button type="button" class="toggle-pass-btn" onclick="app.togglePasswordVisibility('recover-new-password', this)" title="Ver contraseña"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
                            </div>
                            <small style="display:block; margin-top:4px; color:#64748b; font-size:0.78rem;">Mínimo 8 caracteres, una mayúscula, una minúscula, un número y un símbolo.</small>
                        </div>
                        <div class="input-group-auth mt-3">
                            <label>Confirmar Nueva Contraseña<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                            <div class="password-wrapper">
                                <input type="password" id="recover-confirm-password" placeholder="Repite tu contraseña" required maxlength="32">
                                <button type="button" class="toggle-pass-btn" onclick="app.togglePasswordVisibility('recover-confirm-password', this)" title="Ver contraseña"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
                            </div>
                        </div>
                        <button id="btn-recover-confirm" class="btn-primary full-width mt-4" onclick="app.confirmarNuevaContrasena()" disabled>Restablecer Contraseña</button>
                    </div>
                    <div style="text-align: center; margin-top: 14px;">
                        <a href="#" onclick="event.preventDefault(); app.volverALoginDesdeRecuperar();" style="font-size: 0.85rem; color: var(--text-gray); text-decoration: underline;">← Volver a Iniciar Sesión</a>
                    </div>
                </div>

                <!-- Formulario Registro de Usuario -->
                <div class="login-box" id="register-form" style="display: none;">
                    <div class="input-group-auth">
                        <label>Nombre Completo<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="text" id="reg-name" placeholder="Ej. Juan Pérez" required maxlength="60">
                        <small id="err-reg-name" class="reg-field-hint"></small>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Correo Electrónico<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="email" id="reg-email" placeholder="Ej. correo@ejemplo.com" required disabled maxlength="100">
                        <small id="err-reg-email" class="reg-field-hint"></small>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Teléfono (10 dígitos)<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="tel" id="reg-phone" maxlength="10" inputmode="numeric" placeholder="Ej. 5512345678" required disabled>
                        <small id="err-reg-phone" class="reg-field-hint"></small>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Fecha de Nacimiento<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="date" id="reg-birthdate" min="1901-01-01" required disabled>
                        <small id="err-reg-birthdate" class="reg-field-hint"></small>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Contraseña<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <div class="password-wrapper">
                            <input type="password" id="reg-password" placeholder="Crea una contraseña segura" required disabled maxlength="32">
                            <button type="button" class="toggle-pass-btn" onclick="app.togglePasswordVisibility('reg-password', this)" title="Ver contraseña"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
                        </div>
                        <small style="display:block; margin-top:4px; color:#64748b; font-size:0.78rem;">Mínimo 8 caracteres, una mayúscula, una minúscula, un número y un símbolo.</small>
                        <small id="err-reg-password" class="reg-field-hint"></small>
                    </div>
                    <button id="btn-register" class="btn-primary full-width mt-4" onclick="app.handleRegister()" disabled>Crear Cuenta</button>
                </div>
            </div>
        </div>

        <!-- MI PERFIL VIEW (HU-23) -->
        <div id="perfil-view" class="view">
            <div class="container" style="max-width: 560px;">
                <div class="view-header" style="margin-bottom: 20px;">
                    <button class="btn-back" onclick="app.navigate('home')">← Volver al inicio</button>
                    <h2 class="view-title" style="margin: 0;">Mi Perfil</h2>
                </div>

                <div class="login-box">
                    <h3 style="margin-bottom: 6px; color: var(--primary);">Datos Personales</h3>
                    <p class="text-gray mb-3" style="font-size: 0.9rem;">Consulta y actualiza tu información personal registrada en Autobuses Halcón.</p>

                    <form id="form-perfil" onsubmit="event.preventDefault(); app.guardarPerfil();">
                        <div class="input-group-auth">
                            <label>Nombre Completo<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                            <input type="text" id="perfil-nombre" required placeholder="Ej. Juan Pérez" maxlength="60">
                        </div>
                        <div class="input-group-auth mt-3">
                            <label>Correo Electrónico</label>
                            <input type="email" id="perfil-email" readonly style="background-color: #F1F5F9; color: #64748B;" maxlength="100">
                        </div>
                        <div class="input-group-auth mt-3">
                            <label>Teléfono (10 dígitos)</label>
                            <input type="tel" id="perfil-telefono" maxlength="10" placeholder="Ej. 5512345678">
                        </div>
                        <div class="input-group-auth mt-3">
                            <label>Fecha de Nacimiento<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                            <input type="date" id="perfil-fecha-nacimiento" min="1901-01-01" required>
                        </div>
                        <div class="input-group-auth mt-3">
                            <label>Nueva Contraseña (opcional)</label>
                            <div class="password-wrapper">
                                <input type="password" id="perfil-password" placeholder="Dejar vacío para mantener la actual" maxlength="32">
                                <button type="button" class="toggle-pass-btn" onclick="app.togglePasswordVisibility('perfil-password', this)" title="Ver contraseña"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
                            </div>
                        </div>
                        <button type="submit" class="btn-primary full-width mt-4">Guardar Cambios</button>
                    </form>

                    <div style="margin-top: 28px; padding-top: 20px; border-top: 1px dashed #CBD5E1;">
                        <h4 style="color: #B91C1C; margin-bottom: 6px; font-size: 1rem;">Zona de Privacidad</h4>
                        <p class="text-gray" style="font-size: 0.85rem; margin-bottom: 12px;">Si ya no deseas utilizar la plataforma, puedes desactivar y eliminar el acceso a tu cuenta.</p>
                        <button type="button" class="btn-secondary full-width" style="background-color: #EF4444; color: white; border: none;" onclick="app.eliminarMiCuenta()">Desactivar / Eliminar mi Cuenta</button>
                    </div>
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
                    <h3 style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; flex: 1; text-align: center;" onclick="app.switchAdminTab('rastreo', this); rastreo.abrir()">Rastreo GPS</h3>
                    <h3 style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; flex: 1; text-align: center;" onclick="app.switchAdminTab('usuarios', this)">Usuarios</h3>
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
                    <div id="alerta-licencias-banner" style="display: none; margin-bottom: 1.25rem;"></div>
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
                <!-- RASTREO GPS TAB -->
                <div id="admin-rastreo" class="admin-tab" style="display: none;">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem;">
                        <h3>Rastreo GPS en vivo</h3>
                        <select id="rastreo-unidad" style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px 12px; font-size: 14px; font-weight: 600; min-width: 220px;">
                            <option value="">Todas las unidades</option>
                        </select>
                    </div>
                    <div id="rastreo-mapa" style="height: 480px; width: 100%; border-radius: 12px; border: 1px solid var(--border); z-index: 0;"></div>
                    <p id="rastreo-estado" style="font-size: 13px; color: var(--gray-dark); margin: 8px 0 12px;">Abre la pestaña para cargar el mapa.</p>
                    <div id="rastreo-lista"></div>
                </div>

                <!-- USUARIOS INTERNOS TAB (HU-24) -->
                <div id="admin-usuarios" class="admin-tab" style="display: none;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3>Gestión de Usuarios y Personal</h3>
                        <button class="btn-primary" onclick="app.openUsuarioModal('add')">+ Nuevo Usuario</button>
                    </div>
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Correo</th>
                                    <th>Teléfono</th>
                                    <th>Rol</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="usuarios-table-body">
                                <tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">Cargando usuarios...</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div id="admin-quejas" class="admin-tab" style="display: none;">
                    <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--gray-light); flex-wrap: wrap;">
                        <h4 id="subtab-quejas-btn" style="margin-bottom: 0; padding-bottom: 0.5rem; border-bottom: 2px solid var(--primary); color: var(--text-color); cursor: pointer; font-size: 1rem;" onclick="app.switchQuejasSubTab('quejas')">Quejas y Sugerencias</h4>
                        <h4 id="subtab-cancelaciones-btn" style="margin-bottom: 0; padding-bottom: 0.5rem; color: var(--gray-dark); cursor: pointer; font-size: 1rem;" onclick="app.switchQuejasSubTab('cancelaciones')">Solicitudes de Cancelación</h4>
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


                </div>
            </div>
        </div>

        <!-- CAJERO VIEW -->
        <div id="cajero-view" class="view">
            <div class="container">
                <div class="view-header" style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
                    <div>
                        <h2 class="view-title" style="margin: 0;">Panel de Taquilla</h2>
                        <p style="margin: 4px 0 0; color: var(--text-gray); font-size: 14px;">Venta directa de boletos y cobro en efectivo en ventanilla</p>
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button id="btn-tab-taquilla-venta" class="taquilla-tab-btn active" onclick="app.switchTaquillaTab('venta')">
                            Venta en Ventanilla
                        </button>
                        <button id="btn-tab-taquilla-pendientes" class="taquilla-tab-btn" onclick="app.switchTaquillaTab('pendientes')">
                            Boletos Pendientes de Cobro (<span id="cajero-pendientes-count">0</span>)
                        </button>
                    </div>
                </div>

                <!-- SUB-TAB 1: VENTA DE BOLETOS EN VENTANILLA (POS) -->
                <div id="taquilla-subtab-venta" class="taquilla-subtab">
                    <div class="taquilla-pos-container">
                        <!-- Formulario de Selección y Pasajero -->
                        <div class="taquilla-card">
                            <h3 style="margin-top: 0; margin-bottom: 1.25rem; color: var(--primary); font-weight: 700; display: flex; align-items: center; gap: 8px;">
                                <span></span> Paso 1: Seleccionar Viaje y Asiento
                            </h3>
                            
                            <div class="input-group-auth" style="margin-bottom: 16px;">
                                <label style="font-weight: 600; color: #1E293B;">Seleccionar Viaje Disponible</label>
                                <select id="taquilla-viaje-select" style="width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 14px; color: var(--text-main); font-weight: 600; background: white;" onchange="app.onTaquillaViajeChange()">
                                    <option value="" disabled selected>Cargando viajes disponibles...</option>
                                </select>
                            </div>

                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px;">
                                <div class="input-group-auth">
                                    <label style="font-weight: 600; color: #1E293B;">Asiento Disponible</label>
                                    <select id="taquilla-asiento-select" style="width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 14px; color: var(--text-main); font-weight: 700; background: white;" onchange="app.actualizarResumenVentaTaquilla()">
                                        <option value="" disabled selected>Elige un viaje primero</option>
                                    </select>
                                </div>
                                <div class="input-group-auth">
                                    <label style="font-weight: 600; color: #1E293B;">Tipo de Pasajero</label>
                                    <select id="taquilla-pasajero-tipo" style="width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 14px; color: var(--text-main); font-weight: 600; background: white;" onchange="app.actualizarResumenVentaTaquilla()">
                                        <option value="Adulto">Adulto (Tarifa regular)</option>
                                        <option value="Estudiante">Estudiante (-50% Descuento)</option>
                                    </select>
                                </div>
                            </div>

                            <h3 style="margin-top: 1.5rem; margin-bottom: 1.25rem; color: var(--primary); font-weight: 700; display: flex; align-items: center; gap: 8px;">
                                <span></span> Paso 2: Datos del Pasajero
                            </h3>

                            <div class="input-group-auth" style="margin-bottom: 14px;">
                                <label style="font-weight: 600; color: #1E293B;">Nombre(s) del Pasajero<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                                <input type="text" id="taquilla-pasajero-nombre" required placeholder="Ej. Juan Carlos" style="text-transform: capitalize;" oninput="app.actualizarResumenVentaTaquilla()" maxlength="40">
                            </div>

                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px;">
                                <div class="input-group-auth">
                                    <label style="font-weight: 600; color: #1E293B;">Apellido Paterno<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                                    <input type="text" id="taquilla-pasajero-apP" required placeholder="Ej. Pérez" style="text-transform: capitalize;" oninput="app.actualizarResumenVentaTaquilla()" maxlength="40">
                                </div>
                                <div class="input-group-auth">
                                    <label style="font-weight: 600; color: #1E293B;">Apellido Materno</label>
                                    <input type="text" id="taquilla-pasajero-apM" placeholder="Ej. Gómez" style="text-transform: capitalize;" oninput="app.actualizarResumenVentaTaquilla()" maxlength="40">
                                </div>
                            </div>

                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                                <div class="input-group-auth">
                                    <label style="font-weight: 600; color: #1E293B;">Teléfono de Contacto</label>
                                    <input type="tel" id="taquilla-pasajero-tel" maxlength="10" placeholder="Ej. 5512345678 (opcional)">
                                </div>
                                <div class="input-group-auth">
                                    <label style="font-weight: 600; color: #1E293B;">Correo (Opcional)</label>
                                    <input type="email" id="taquilla-pasajero-email" placeholder="Ej. pasajero@correo.com" maxlength="100">
                                </div>
                            </div>
                        </div>

                        <!-- Card de Resumen Financiero y Botón de Cobro -->
                        <div class="taquilla-card" style="border: 2px solid var(--border);">
                            <h3 style="margin-top: 0; margin-bottom: 1rem; color: var(--primary); font-weight: 700; border-bottom: 1px solid var(--border); padding-bottom: 10px;">
                                Resumen de Venta
                            </h3>

                            <div style="background: #F8FAFC; border-radius: 8px; padding: 14px; margin-bottom: 16px;">
                                <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
                                    <span style="color: #64748B;">Ruta:</span>
                                    <strong id="taquilla-resumen-ruta" style="color: #1E293B;">Selecciona viaje</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
                                    <span style="color: #64748B;">Fecha y Hora:</span>
                                    <strong id="taquilla-resumen-fecha" style="color: #1E293B;">-</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
                                    <span style="color: #64748B;">Autobús:</span>
                                    <strong id="taquilla-resumen-unidad" style="color: #1E293B;">-</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
                                    <span style="color: #64748B;">Pasajero:</span>
                                    <strong id="taquilla-resumen-pasajero" style="color: #1E293B;">-</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-size: 13px;">
                                    <span style="color: #64748B;">Asiento:</span>
                                    <strong id="taquilla-resumen-asiento" style="color: #2B3B70; font-size: 15px;">-</strong>
                                </div>
                            </div>

                            <div style="border-top: 1px dashed #CBD5E1; padding-top: 12px; margin-bottom: 16px;">
                                <div style="display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 6px;">
                                    <span style="color: #64748B;">Tarifa Base:</span>
                                    <span id="taquilla-resumen-precio-base" style="font-weight: 600;">$0.00</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 6px;">
                                    <span style="color: #64748B;">Descuento (Estudiante):</span>
                                    <span id="taquilla-resumen-descuento" style="font-weight: 600; color: #10B981;">-$0.00</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: 800; color: #2B3B70; margin-top: 10px; padding-top: 10px; border-top: 2px solid #E2E8F0;">
                                    <span>TOTAL:</span>
                                    <span id="taquilla-resumen-total">$0.00</span>
                                </div>
                            </div>

                            <button id="btn-cobrar-taquilla" type="button" class="btn-primary" style="width: 100%; padding: 14px; font-size: 16px; font-weight: 700; background: #10B981; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;" onclick="app.iniciarCobroVentaDirecta()" disabled>
                                Cobrar en Ventanilla
                            </button>
                        </div>
                    </div>
                </div>

                <!-- SUB-TAB 2: BOLETOS PENDIENTES DE PAGO EN EFECTIVO -->
                <div id="taquilla-subtab-pendientes" class="taquilla-subtab" style="display: none;">
                    <div style="background: white; border-radius: 12px; padding: 1.5rem; box-shadow: var(--shadow-sm); border: 1px solid var(--gray-light);">
                        <h3 style="margin-top: 0; margin-bottom: 1.5rem; color: var(--primary); font-weight: 700;">Aprobación de Boletos Reservados (Cobro en Efectivo)</h3>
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
        </div>

        <!-- MODAL DE COBRO EN TAQUILLA -->
        <div id="modal-cobro-taquilla" class="admin-modal" style="display: none;">
            <div class="admin-modal-content" style="max-width: 480px; padding: 24px;">
                <div class="admin-modal-header" style="border-bottom: 1px solid var(--border); padding-bottom: 12px; margin-bottom: 18px;">
                    <h3 style="margin: 0; color: var(--primary); font-weight: 700; display: flex; align-items: center; gap: 8px;">
                        <span></span> Cobro en Efectivo - Ventanilla
                    </h3>
                    <span class="admin-modal-close" onclick="app.cerrarModalCobro()">&times;</span>
                </div>

                <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 12px 16px; margin-bottom: 16px;">
                    <div style="font-size: 13px; color: #64748B; margin-bottom: 4px;">Detalle del Boleto:</div>
                    <div id="cobro-modal-descripcion" style="font-weight: 700; color: #1E293B; font-size: 14px;">-</div>
                </div>

                <!-- Monto a Cobrar -->
                <div style="background: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 10px; padding: 16px; text-align: center; margin-bottom: 18px;">
                    <div style="font-size: 13px; font-weight: 700; color: #1E40AF; text-transform: uppercase; letter-spacing: 0.5px;">Monto Total a Cobrar</div>
                    <div id="cobro-modal-total" style="font-size: 38px; font-weight: 800; color: #1E3A8A; line-height: 1.1; margin-top: 4px;">$0.00</div>
                </div>

                <!-- Campo Dinero Recibido -->
                <div style="margin-bottom: 14px;">
                    <label style="font-weight: 700; color: #1E293B; font-size: 14px; display: block; margin-bottom: 6px;">Dinero en Efectivo Recibido (Paga con):</label>
                    <div style="position: relative;">
                        <span style="position: absolute; left: 14px; top: 10px; font-size: 20px; font-weight: 800; color: #64748B;">$</span>
                        <input type="number" id="cobro-monto-recibido" step="any" min="0" placeholder="0.00" 
                               style="width: 100%; padding: 10px 14px 10px 32px; font-size: 22px; font-weight: 800; color: #1E293B; border: 2px solid #CBD5E1; border-radius: 8px; outline: none; box-sizing: border-box;"
                               oninput="app.calcularCambioCobro()">
                    </div>
                </div>

                <!-- Botones rápidos de denominación -->
                <div style="margin-bottom: 16px;">
                    <div style="font-size: 12px; color: #64748B; margin-bottom: 6px; font-weight: 600;">Billetes rápidos:</div>
                    <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                        <button type="button" class="quick-money-btn" onclick="app.setMontoRecibidoExacto()">Exacto</button>
                        <button type="button" class="quick-money-btn" onclick="app.sumarMontoRecibido(50)">+$50</button>
                        <button type="button" class="quick-money-btn" onclick="app.sumarMontoRecibido(100)">+$100</button>
                        <button type="button" class="quick-money-btn" onclick="app.sumarMontoRecibido(200)">+$200</button>
                        <button type="button" class="quick-money-btn" onclick="app.setMontoRecibido(500)">$500</button>
                        <button type="button" class="quick-money-btn" onclick="app.setMontoRecibido(1000)">$1000</button>
                    </div>
                </div>

                <!-- Resultado de la Operación Matemática (Cambio o Faltante) -->
                <div id="cobro-cambio-resultado" style="padding: 14px; border-radius: 8px; text-align: center; font-weight: 700; font-size: 16px; margin-bottom: 20px; background: #FEF3C7; color: #92400E; border: 1px solid #FCD34D;">
                    Ingresa el efectivo recibido
                </div>

                <!-- Botones de Acción -->
                <div style="display: flex; gap: 10px;">
                    <button type="button" id="btn-confirmar-cobro" class="btn-primary" style="flex: 1.5; padding: 12px; font-size: 15px; font-weight: 700; background: #10B981; border-radius: 8px; opacity: 0.5; cursor: not-allowed;" disabled onclick="app.confirmarCobroTaquilla()">
                        Aceptar y Emitir Comprobante
                    </button>
                    <button type="button" class="btn-back" style="flex: 1; padding: 12px;" onclick="app.cerrarModalCobro()">
                        Cancelar
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL DE COMPROBANTE DE VENTA EN TAQUILLA -->
        <div id="modal-comprobante-taquilla" class="admin-modal" style="display: none;">
            <div class="admin-modal-content" style="max-width: 540px; padding: 24px;">
                <div class="admin-modal-header" style="border-bottom: 1px solid var(--border); padding-bottom: 10px; margin-bottom: 16px;">
                    <h3 style="margin: 0; color: var(--primary); font-weight: 700;">Comprobante de Venta en Taquilla</h3>
                    <span class="admin-modal-close" onclick="app.cerrarModalComprobante()">&times;</span>
                </div>

                <!-- Ticket Imprimible -->
                <div id="ticket-comprobante-print-area" class="ticket-comprobante-card">
                    <div class="ticket-comprobante-header">
                        <div style="font-size: 18px; font-weight: 800; color: #2B3B70; letter-spacing: 0.5px;">AUTOBUSES HALCÓN S.A. DE C.V.</div>
                        <div style="font-size: 12px; color: #64748B; margin-top: 2px;">Comprobante Oficial de Viaje y Pago en Ventanilla</div>
                        <div id="comp-folio" style="font-size: 12px; font-weight: 700; color: #0284C7; margin-top: 4px;">FOLIO: HAL-TAQ-0000</div>
                    </div>

                    <div class="ticket-comprobante-row">
                        <span style="color: #64748B;">Fecha de Emisión:</span>
                        <strong id="comp-fecha-emision">-</strong>
                    </div>
                    <div class="ticket-comprobante-row">
                        <span style="color: #64748B;">Taquilla / Expedidor:</span>
                        <strong id="comp-expedidor">Taquilla Central - Ventanilla 1</strong>
                    </div>

                    <div class="ticket-comprobante-divider"></div>

                    <div style="background: #F8FAFC; border-radius: 6px; padding: 10px; margin-bottom: 12px;">
                        <div style="font-size: 12px; color: #64748B; font-weight: 700; text-transform: uppercase;">Detalle del Servicio</div>
                        <div id="comp-ruta" style="font-size: 15px; font-weight: 800; color: #1E293B; margin-top: 4px;">-</div>
                        <div style="display: flex; justify-content: space-between; font-size: 13px; margin-top: 4px;">
                            <span>Salida: <strong id="comp-salida">-</strong></span>
                            <span>Unidad: <strong id="comp-unidad">-</strong></span>
                        </div>
                    </div>

                    <div class="ticket-comprobante-row">
                        <span style="color: #64748B;">Pasajero:</span>
                        <strong id="comp-pasajero">-</strong>
                    </div>
                    <div class="ticket-comprobante-row">
                        <span style="color: #64748B;">Tipo de Tarifa:</span>
                        <strong id="comp-tipo-pasajero">Adulto</strong>
                    </div>
                    <div class="ticket-comprobante-row">
                        <span style="color: #64748B;">Asiento Asignado:</span>
                        <strong id="comp-asiento" style="font-size: 16px; color: #2B3B70;">#-</strong>
                    </div>

                    <div class="ticket-comprobante-divider"></div>

                    <div class="ticket-comprobante-row" style="font-size: 14px;">
                        <span>Tarifa / Precio:</span>
                        <span id="comp-subtotal">$0.00</span>
                    </div>
                    <div class="ticket-comprobante-row" style="font-size: 14px; color: #166534;">
                        <span>Descuento:</span>
                        <span id="comp-descuento">-$0.00</span>
                    </div>
                    <div class="ticket-comprobante-row" style="font-size: 16px; font-weight: 800; color: #2B3B70; border-top: 1px solid #E2E8F0; padding-top: 6px; margin-top: 6px;">
                        <span>TOTAL PAGADO:</span>
                        <span id="comp-total">$0.00</span>
                    </div>
                    <div class="ticket-comprobante-row" style="font-size: 14px; margin-top: 4px;">
                        <span>Efectivo Recibido:</span>
                        <strong id="comp-recibido">$0.00</strong>
                    </div>
                    <div class="ticket-comprobante-row" style="font-size: 15px; font-weight: 800; color: #15803D;">
                        <span>CAMBIO ENTREGADO:</span>
                        <span id="comp-cambio">$0.00</span>
                    </div>

                    <div class="ticket-comprobante-divider"></div>

                    <div style="font-size: 11px; color: #64748B; text-align: center; line-height: 1.4;">
                        <strong>Política de cancelación:</strong> Toda cancelación o reembolso debe tramitarse en taquilla con un mínimo de <strong>2 horas de anticipación</strong> a la salida del autobús presentado este comprobante.
                    </div>
                    <div style="text-align: center; margin-top: 10px; font-family: monospace; letter-spacing: 4px; color: #94A3B8; font-size: 14px;">
                        ||||| |||| |||||| ||||| |||||||
                    </div>
                </div>

                <!-- Botones de Acción -->
                <div style="display: flex; gap: 8px; margin-top: 20px; flex-wrap: wrap;">
                    <button type="button" class="btn-primary" style="flex: 1; min-width: 110px; padding: 12px; font-weight: 700; background: #2B3B70; display: flex; align-items: center; justify-content: center; gap: 6px;" onclick="app.imprimirComprobanteTaquilla()">
                        Imprimir
                    </button>
                    <button type="button" class="btn-secondary" style="flex: 1; min-width: 120px; padding: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px;" onclick="app.descargarComprobanteTaquillaPDF()">
                        Descargar PDF
                    </button>
                    <button type="button" class="btn-secondary" style="flex: 1; min-width: 140px; padding: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px;" onclick="app.enviarComprobanteTaquillaPorCorreo()">
                        Enviar por Correo
                    </button>
                    <button type="button" class="btn-back" style="flex: 1; min-width: 110px; padding: 12px;" onclick="app.cerrarModalComprobante()">
                        Nueva Venta
                    </button>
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
                        <input type="text" id="socio-id" placeholder="Automático" readonly style="background-color: #F8FAFC; font-weight: 700; color: #2B3B70;">
                        <small id="socio-id-help" style="color: #64748B; font-size: 11px; margin-top: 4px; display: block;">Generado automáticamente</small>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Nombre(s)<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="text" id="socio-nombre" required placeholder="Ej. Roberto" oninput="app.actualizarIdSocioAutomatico()" maxlength="40">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Apellido Paterno</label>
                        <input type="text" id="socio-apellidoP" placeholder="Ej. Sánchez" oninput="app.actualizarIdSocioAutomatico()" maxlength="40">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Apellido Materno</label>
                        <input type="text" id="socio-apellidoM" placeholder="Ej. López" maxlength="40">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Concesiones<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="number" id="socio-concesiones" required min="0" placeholder="Ej. 3">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Participación (%)<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="number" id="socio-participacion" required min="0" max="100" step="0.1" placeholder="Ej. 25.5">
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
                        <label>No. Eco<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="text" id="unidad-eco" required placeholder="Ej. ECO-103">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Placa<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="text" id="unidad-placa" required placeholder="Ej. AAA-123">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Capacidad<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="number" id="unidad-capacidad" required min="1" placeholder="Ej. 40">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Servicio<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <select id="unidad-servicio" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="Local">Local</option>
                            <option value="División México">División México</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Estado<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <select id="unidad-estado" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="Activo">Activo</option>
                            <option value="En Mantenimiento">En Mantenimiento</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Socio ID<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="number" id="unidad-socio-id" required placeholder="Ej. 1">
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
                        <label>Ruta<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <select id="viaje-ruta-id" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="" disabled selected>Selecciona una ruta</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Unidad (Autobús)<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <select id="viaje-unidad-id" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="" disabled selected>Selecciona una unidad</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Conductor<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <select id="viaje-conductor-id" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="" disabled selected>Selecciona un conductor</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Fecha de Salida<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="date" id="viaje-fecha" required>
                    </div>
                    <div style="display: flex; gap: 10px;" class="mt-3">
                        <div class="input-group-auth" style="flex: 1;">
                            <label>Hora de Salida<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                            <input type="time" id="viaje-hora-salida" required>
                        </div>
                        <div class="input-group-auth" style="flex: 1;">
                            <label>Hora de Llegada<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                            <input type="time" id="viaje-hora-llegada" required>
                        </div>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Tipo de Servicio<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <select id="viaje-servicio" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;" onchange="app.onViajeServicioChange(this.value)">
                            <option value="Local">Local</option>
                            <option value="División México">División México</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Precio ($)<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="number" id="viaje-precio" required min="0" step="0.01" placeholder="Ej. 450.00">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Estado<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <select id="viaje-estado" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="Disponible">Disponible</option>
                            <option value="Completo">Completo</option>
                            <option value="Cancelado">Cancelado</option>
                        </select>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Capacidad (asientos)<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="number" id="viaje-capacidad" required min="1" placeholder="Ej. 40" value="40">
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 24px;">
                        <button type="submit" class="btn-primary" style="flex: 1;">Guardar</button>
                        <button type="button" class="btn-back" style="flex: 1;" onclick="app.closeAdminModal('modal-viaje')">Cancelar</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- MODAL USUARIO INTERNO (HU-24) -->
        <div id="modal-usuario" class="admin-modal">
            <div class="admin-modal-content">
                <div class="admin-modal-header">
                    <h3 id="modal-usuario-title">Agregar Usuario</h3>
                    <span class="admin-modal-close" onclick="app.closeAdminModal('modal-usuario')">&times;</span>
                </div>
                <form id="form-usuario" onsubmit="event.preventDefault(); app.saveUsuario();">
                    <input type="hidden" id="usuario-mode" value="add">
                    <input type="hidden" id="usuario-id" value="">
                    <div class="input-group-auth">
                        <label>Nombre Completo<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="text" id="usuario-nombre" required placeholder="Ej. Laura Gómez" maxlength="60">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Correo Electrónico<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="email" id="usuario-email" required placeholder="Ej. laura@halcon.com" maxlength="100">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Teléfono (10 dígitos)</label>
                        <input type="tel" id="usuario-telefono" maxlength="10" placeholder="Ej. 5512345678">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Contraseña<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <div class="password-wrapper">
                            <input type="password" id="usuario-password" placeholder="Ej. Halcon#2026" maxlength="32">
                            <button type="button" class="toggle-pass-btn" onclick="app.togglePasswordVisibility('usuario-password', this)" title="Ver contraseña"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
                        </div>
                        <small id="usuario-pass-help" style="color: #64748B; font-size: 11px; margin-top: 4px; display: none;">Dejar vacío para conservar la contraseña actual.</small>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Rol / Perfil<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <select id="usuario-rol" required style="border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; width: 100%; outline: none; font-size: 14px; color: var(--text-main); font-weight: 600;">
                            <option value="cajero">Taquillero / Cajero</option>
                            <option value="admin">Administrador</option>
                        </select>
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 24px;">
                        <button type="submit" class="btn-primary" style="flex: 1;">Guardar</button>
                        <button type="button" class="btn-back" style="flex: 1;" onclick="app.closeAdminModal('modal-usuario')">Cancelar</button>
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
                        <input type="text" id="conductor-id" placeholder="Automático" readonly style="background-color: #F8FAFC; font-weight: 700; color: #2B3B70;">
                        <small id="conductor-id-help" style="color: #64748B; font-size: 11px; margin-top: 4px; display: block;">Generado automáticamente</small>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Nombre(s)<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="text" id="conductor-nombre" required placeholder="Ej. Carlos" oninput="app.actualizarIdConductorAutomatico()" maxlength="40">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Apellido Paterno</label>
                        <input type="text" id="conductor-apellidoP" placeholder="Ej. Ramírez" oninput="app.actualizarIdConductorAutomatico()" maxlength="40">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Apellido Materno</label>
                        <input type="text" id="conductor-apellidoM" placeholder="Ej. Torres" maxlength="40">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Licencia<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="text" id="conductor-licencia" required placeholder="Ej. LIC-12345">
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Vencimiento de Licencia<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
                        <input type="date" id="conductor-vencimiento" required>
                    </div>
                    <div class="input-group-auth mt-3">
                        <label>Estado<span class="req-star" tabindex="0" title="Campo obligatorio" aria-label="Campo obligatorio">*</span></label>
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
    <script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js"></script>
    <script src="app.js?v=4"></script>
    <script src="rastreo.js?v=1"></script>
</body>
</html>
