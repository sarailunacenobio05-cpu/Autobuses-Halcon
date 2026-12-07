import os

html_path = 'web/index.html'
jsp_path = 'web/index.jsp'
js_path = 'web/app.js'

def patch_html(path):
    if not os.path.exists(path): return
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Patch 1: Currency dropdown
    old_curr = '''<div class="dropdown" onclick="app.toggleDropdown('curr-menu')">
                        MXN <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                    <div class="dropdown-menu" id="curr-menu">
                        <a href="#">MXN - Peso Mexicano</a>
                        <a href="#">USD - US Dollar</a>
                    </div>'''
    new_curr = '''<div class="dropdown" onclick="app.toggleDropdown('curr-menu')">
                        <span id="current-curr-text">MXN</span> <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                    <div class="dropdown-menu" id="curr-menu">
                        <a href="#" onclick="event.preventDefault(); app.setCurrency('MXN')">MXN - Peso Mexicano</a>
                        <a href="#" onclick="event.preventDefault(); app.setCurrency('USD')">USD - US Dollar</a>
                    </div>'''
    content = content.replace(old_curr, new_curr)
    
    # Patch 2: Price header
    content = content.replace('<th>Precio (MXN)</th>', '<th id="th-price">Precio (MXN)</th>')
    
    # Patch 3: Prices in table
    content = content.replace('<td><strong>$450.00</strong></td>', '<td><strong class="price-display" data-base-price="450">$450.00</strong></td>')
    content = content.replace('<td><strong>$380.00</strong></td>', '<td><strong class="price-display" data-base-price="380">$380.00</strong></td>')
    content = content.replace('<td class="text-gray"><strong>$450.00</strong></td>', '<td class="text-gray"><strong class="price-display" data-base-price="450">$450.00</strong></td>')
    
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

patch_html(html_path)
patch_html(jsp_path)

# Generate new app.js
with open(js_path, 'r', encoding='utf-8') as f:
    js_content = f.read()

new_js = '''class AppState {
    constructor() {
        this.currentView = 'home';
        this.isAdmin = false;
        this.tripDetails = {
            origen: 'Oaxaca, Oax.',
            destino: 'Ciudad de México',
            fecha: '2026-04-14',
            pasajeros: 1,
            time: null,
            basePrice: 0
        };
        this.selectedSeat = null;
        this.currentLang = 'es';
        this.currentCurrency = 'MXN';
        
        this.textTranslations = {
            en: {
                "Autobuses": "Buses",
                "Rutas": "Routes",
                "Destinos": "Destinations",
                "Ayuda": "Help",
                "Iniciar sesión": "Log in",
                "Admin Panel": "Admin Panel",
                "Encuentra\\nboletos de\\nautobús\\nseguros para\\ntu próximo\\nviaje": "Find\\nsecure bus\\ntickets for\\nyour next\\ntrip",
                "Busca y compra fácilmente tu próximo boleto de autobús con Autobuses Halcón.": "Easily search and buy your next bus ticket with Halcon Buses.",
                "ORIGEN": "ORIGIN",
                "DESTINO": "DESTINATION",
                "FECHA": "DATE",
                "FECHA DE REGRESO": "RETURN DATE",
                "PASAJEROS": "PASSENGERS",
                "Búsqueda": "Search",
                "Viajes 100% Seguros": "100% Secure Trips",
                "Reserva con confianza. Todas nuestras unidades monitoreadas por GPS y con seguro de viajero incluido para todos nuestros destinos.": "Book with confidence. All our units are GPS monitored and include traveler's insurance for all destinations.",
                "Atención Continua": "Continuous Support",
                "Disfruta de nuestro servicio de atención al cliente disponible las 24 horas del día en taquilla y redes sociales para asistirte.": "Enjoy our 24/7 customer service available at the ticket office and social media to assist you.",
                "Flexibilidad en tu Boleto": "Ticket Flexibility",
                "Cancela o cambia de horario tu viaje fácilmente desde nuestro portal web. Mostramos la disponibilidad en tiempo real.": "Easily cancel or reschedule your trip from our web portal. We show real-time availability.",
                "2. Diseño de Interfaz: Resultados de Búsqueda y Horarios": "2. Interface Design: Search Results and Schedules",
                "Hora Salida": "Departure Time",
                "Llegada Estimada": "Estimated Arrival",
                "Tipo de Servicio": "Service Type",
                "Estado": "Status",
                "Precio (MXN)": "Price (MXN)",
                "Acción": "Action",
                "Ejecutivo": "Executive",
                "Económico": "Economy",
                "🛋️ Disponible": "🛋️ Available",
                "🚫 Agotado": "🚫 Sold Out",
                "Seleccionar": "Select",
                "No Disponible": "Unavailable",
                "Selecciona tu Asiento": "Select your Seat",
                "← Regresar": "← Go Back",
                "Frente del Autobús": "Front of Bus",
                "Resumen": "Summary",
                " Disponible": " Available",
                " Seleccionado": " Selected",
                " Ocupado": " Occupied",
                "Asiento seleccionado:": "Selected seat:",
                "Continuar a Pago": "Continue to Payment",
                "3. Pantalla de Checkout y Pagos": "3. Checkout and Payment Screen",
                "Selecciona tu Método de Pago": "Select your Payment Method",
                "Tarjeta Bancaria": "Credit Card",
                "Pago en Efectivo (Taquilla)": "Cash Payment (Box Office)",
                "Resumen del Viaje": "Trip Summary",
                "📍 Ruta:": "📍 Route:",
                "💺 Asiento:": "💺 Seat:",
                "Total a Pagar:": "Total to Pay:",
                "🔒 Confirmar y Pagar": "🔒 Confirm and Pay",
                "4. Pantalla de Confirmación de Compra (Boleto)": "4. Purchase Confirmation Screen (Ticket)",
                "¡Pago Exitoso!": "Successful Payment!",
                "Tu viaje ha sido confirmado y tu boleto generado.": "Your trip has been confirmed and your ticket generated.",
                "Viaje Directo": "Direct Trip",
                "PASAJERO (TIPO)": "PASSENGER (TYPE)",
                "Magali Sarai (Adulto)": "Magali Sarai (Adult)",
                "FECHA DE COMPRA": "PURCHASE DATE",
                "HORA SALIDA": "DEPARTURE TIME",
                "ASIENTO": "SEAT",
                "CANAL VENTA": "SALES CHANNEL",
                "Web": "Web",
                "ESTADO": "STATUS",
                "Pagado": "Paid",
                "CÓDIGO QR": "QR CODE",
                "Folio: HLCN-982374": "Folio: HLCN-982374",
                "📄 Descargar PDF": "📄 Download PDF",
                "✉️ Enviar al correo": "✉️ Send to email",
                "Volver al inicio": "Back to Home",
                "Nuestra Flota": "Our Fleet",
                "🚌 Ejecutivo": "🚌 Executive",
                "Asientos reclinables tipo cama, pantallas individuales y refrigerio incluido.": "Reclining bed-type seats, individual screens, and snacks included.",
                "🚐 Económico": "🚐 Economy",
                "Asientos cómodos, aire acondicionado y la mejor tarifa para tu viaje.": "Comfortable seats, AC, and the best rate for your trip.",
                "Rutas Populares": "Popular Routes",
                "Destinos Destacados": "Featured Destinations",
                "Ciudad de México": "Mexico City",
                "Puebla": "Puebla",
                "Huatulco": "Huatulco",
                "Centro de Ayuda y Quejas": "Help and Complaints Center",
                "¿Cómo puedo cancelar mi boleto?": "How can I cancel my ticket?",
                "Puedes cancelarlo desde nuestro portal web o app con 2 horas de anticipación.": "You can cancel it from our web portal or app 2 hours in advance.",
                "Registrar una Queja o Sugerencia": "Register a Complaint or Suggestion",
                "Tu opinión es importante. Por favor llena el siguiente formulario.": "Your opinion is important. Please fill out the form below.",
                "Tipo de Reporte": "Report Type",
                "Servicio al Cliente": "Customer Service",
                "Retraso de Unidad": "Unit Delay",
                "Limpieza": "Cleanliness",
                "Atención del Conductor": "Driver Attention",
                "Sugerencia General": "General Suggestion",
                "Descripción del incidente": "Incident Description",
                "Enviar Reporte": "Send Report",
                "Iniciar Sesión": "Log in",
                "Registrarse": "Register",
                "Correo Electrónico": "Email Address",
                "Contraseña": "Password",
                "Ingresar": "Enter",
                "Nombre Completo": "Full Name",
                "Teléfono": "Phone",
                "Fecha de Nacimiento": "Date of Birth",
                "Crea una contraseña": "Create a password",
                "Crear Cuenta": "Create Account",
                "Panel de Administración": "Administration Panel",
                "Socios": "Partners",
                "Unidades": "Units",
                "Conductores": "Drivers",
                "Gestión de Socios": "Partner Management",
                "+ Nuevo Socio": "+ New Partner",
                "Concesiones": "Concessions",
                "Participación (%)": "Participation (%)",
                "Acciones": "Actions",
                "Editar": "Edit",
                "Gestión de Unidades": "Unit Management",
                "+ Nueva Unidad": "+ New Unit",
                "No. Eco": "Eco No.",
                "Placa": "License Plate",
                "Capacidad": "Capacity",
                "Servicio": "Service",
                "Socio ID": "Partner ID",
                "Gestión de Conductores": "Driver Management",
                "+ Nuevo Conductor": "+ New Driver",
                "Licencia": "License",
                "Vencimiento": "Expiration",
                "Activo": "Active",
                "1 pasajero": "1 passenger",
                "2 pasajeros": "2 passengers",
                "3 pasajeros": "3 passengers",
                "4 pasajeros": "4 passengers"
            }
        };

        this.placeholders = {
            en: {
                "Ciudad de origen": "Origin city",
                "Ciudad de destino": "Destination city",
                "Opcional": "Optional",
                "tu@correo.com": "you@email.com",
                "Ej. Juan Pérez": "E.g. John Doe",
                "10 dígitos": "10 digits",
                "Crea una contraseña": "Create a password",
                "Describe detalladamente la situación...": "Describe the situation in detail...",
                "Número de Tarjeta": "Card Number"
            }
        };

        this.init();
    }

    init() {
        this.views = document.querySelectorAll('.view');
        this.generateSeats();
        this.setupPaymentMethods();
        
        // Convert hero title to text nodes if needed, or handle it specially
        const heroTitle = document.querySelector('.hero-content h1');
        if (heroTitle) heroTitle.setAttribute('data-html-i18n', 'hero-title');
        
        this.navigate('home');
        this.updatePrices();
    }

    navigate(viewId, data = null) {
        if (viewId === 'admin' && !this.isAdmin) {
            alert(this.currentLang === 'en' ? 'Restricted access: Only authorized administrative personnel can access this section.' : 'Acceso restringido: Solo el personal administrativo autorizado puede acceder a esta sección.');
            this.navigate('login');
            return;
        }

        if (data) {
            if (viewId === 'seats') {
                this.tripDetails.time = data.time;
                this.tripDetails.basePrice = data.price;
                this.selectedSeat = null;
                this.updateSeatSummary();
            }
        }

        this.views.forEach(view => {
            view.classList.remove('active');
        });

        const targetView = document.getElementById(`${viewId}-view`);
        if (targetView) {
            targetView.classList.add('active');
            this.currentView = viewId;
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            if (viewId === 'checkout') this.setupCheckout();
            else if (viewId === 'confirmation') this.setupConfirmation();
        }
    }

    generateSeats() {
        const grid = document.getElementById('seats-grid');
        grid.innerHTML = '';
        const totalRows = 10;
        let seatNum = 1;
        
        for (let row = 0; row < totalRows; row++) {
            for (let i = 0; i < 2; i++) grid.appendChild(this.createSeatElement(seatNum++));
            const aisle = document.createElement('div');
            aisle.className = 'aisle';
            grid.appendChild(aisle);
            for (let i = 0; i < 2; i++) grid.appendChild(this.createSeatElement(seatNum++));
        }
    }

    createSeatElement(number) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.textContent = number;
        if (Math.random() < 0.3) seat.classList.add('occupied');
        else {
            seat.classList.add('available');
            seat.onclick = () => this.selectSeat(seat, number);
        }
        return seat;
    }

    selectSeat(seatElement, number) {
        const prevSelected = document.querySelector('.seat.selected');
        if (prevSelected) prevSelected.classList.remove('selected');
        seatElement.classList.add('selected');
        this.selectedSeat = number;
        this.updateSeatSummary();
    }

    updateSeatSummary() {
        const seatNumEl = document.getElementById('seat-number');
        const btnContinue = document.getElementById('btn-continue-checkout');
        if (this.selectedSeat) {
            seatNumEl.textContent = this.selectedSeat;
            btnContinue.removeAttribute('disabled');
        } else {
            seatNumEl.textContent = '-';
            btnContinue.setAttribute('disabled', 'true');
        }
    }

    setupPaymentMethods() {
        const options = document.querySelectorAll('.payment-option');
        const radios = document.querySelectorAll('input[name="payment"]');
        radios.forEach((radio, index) => {
            radio.addEventListener('change', () => {
                options.forEach(opt => opt.classList.remove('active-option'));
                options[index].classList.add('active-option');
            });
        });
    }

    setupCheckout() {
        document.getElementById('checkout-seat').textContent = this.selectedSeat;
        this.updateCheckoutPrice();
    }

    updateCheckoutPrice() {
        const pasEl = document.getElementById('pasajeros');
        const count = pasEl ? parseInt(pasEl.value) : 1;
        const total = this.tripDetails.basePrice * count;
        
        const rate = this.currentCurrency === 'USD' ? 0.0588 : 1;
        const converted = (total * rate).toFixed(2);
        const symbol = this.currentCurrency === 'USD' ? '$' : '$';
        
        const priceEl = document.getElementById('checkout-price');
        if(priceEl) {
            priceEl.textContent = `${symbol}${converted}`;
            priceEl.setAttribute('data-base-price', total);
        }
    }

    setupConfirmation() {
        document.getElementById('ticket-seat').textContent = this.selectedSeat;
        document.getElementById('ticket-time').textContent = this.tripDetails.time || '08:00 AM';
    }

    toggleDropdown(menuId) {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            if (menu.id !== menuId) menu.classList.remove('show');
        });
        const menu = document.getElementById(menuId);
        if (menu) menu.classList.toggle('show');
    }

    setLanguage(lang) {
        this.currentLang = lang;
        const langTextEl = document.getElementById('current-lang-text');
        if (langTextEl) langTextEl.textContent = lang === 'en' ? 'English (US)' : 'Español (México)';

        // Special HTML block replacements
        const heroTitle = document.querySelector('[data-html-i18n="hero-title"]');
        if (heroTitle) {
            heroTitle.innerHTML = lang === 'en' ? 'Find<br>secure bus<br>tickets for<br>your next<br>trip' : 'Encuentra<br>boletos de<br>autobús<br>seguros para<br>tu próximo<br>viaje';
        }

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement || node.parentElement.tagName === 'SCRIPT' || node.parentElement.tagName === 'STYLE' || node.parentElement.hasAttribute('data-html-i18n')) continue;
            
            let text = node.nodeValue;
            if (!text.trim()) continue;
            
            if (node.originalText === undefined) {
                node.originalText = text;
            }
            
            const orig = node.originalText.trim();
            if (lang === 'en' && this.textTranslations.en[orig]) {
                node.nodeValue = node.originalText.replace(orig, this.textTranslations.en[orig]);
            } else if (lang === 'es') {
                node.nodeValue = node.originalText;
            }
        }

        document.querySelectorAll('input, textarea').forEach(el => {
            if (el.placeholder) {
                if (!el.originalPlaceholder) el.originalPlaceholder = el.placeholder;
                const orig = el.originalPlaceholder;
                if (lang === 'en' && this.placeholders.en[orig]) {
                    el.placeholder = this.placeholders.en[orig];
                } else if (lang === 'es') {
                    el.placeholder = orig;
                }
            }
        });

        // Price Header update depending on currency
        const thPrice = document.getElementById('th-price');
        if (thPrice) {
            thPrice.textContent = lang === 'en' ? `Price (${this.currentCurrency})` : `Precio (${this.currentCurrency})`;
            // Fix originalText so walker doesn't overwrite it
            thPrice.childNodes.forEach(n => { if(n.nodeType === 3) n.originalText = thPrice.textContent; });
        }

        this.toggleDropdown('lang-menu');
    }

    setCurrency(curr) {
        this.currentCurrency = curr;
        const currTextEl = document.getElementById('current-curr-text');
        if (currTextEl) currTextEl.textContent = curr;
        
        const thPrice = document.getElementById('th-price');
        if (thPrice) {
            thPrice.textContent = this.currentLang === 'en' ? `Price (${curr})` : `Precio (${curr})`;
            thPrice.childNodes.forEach(n => { if(n.nodeType === 3) n.originalText = thPrice.textContent; });
        }
        
        this.updatePrices();
        this.toggleDropdown('curr-menu');
    }

    updatePrices() {
        const rate = this.currentCurrency === 'USD' ? 0.0588 : 1;
        const symbol = this.currentCurrency === 'USD' ? '$' : '$';
        
        document.querySelectorAll('.price-display').forEach(el => {
            const base = parseFloat(el.getAttribute('data-base-price'));
            if (!isNaN(base)) {
                const converted = (base * rate).toFixed(2);
                el.textContent = `${symbol}${converted}`;
            }
        });
        
        if (this.currentView === 'checkout') {
            this.updateCheckoutPrice();
        }
    }

    switchAdminTab(tabId, el) {
        document.querySelectorAll('.admin-tab').forEach(tab => tab.style.display = 'none');
        const target = document.getElementById('admin-' + tabId);
        if (target) target.style.display = 'block';
        
        const headers = el.parentElement.children;
        for(let i=0; i<headers.length; i++) {
            headers[i].style.borderBottom = 'none';
            headers[i].style.color = 'var(--gray-dark)';
        }
        el.style.borderBottom = '3px solid var(--primary)';
        el.style.color = 'var(--text-color)';
    }

    handleLogin() {
        const emailInput = document.getElementById('login-email');
        const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
        const passwordInput = document.getElementById('login-password');
        const password = passwordInput ? passwordInput.value : '';
        
        const adminEmails = ['admin@halcon.com', 'gerencia@halcon.com', 'sistemas@halcon.com', 'director@halcon.com'];
        
        if (adminEmails.includes(email) && password !== '') {
            this.isAdmin = true;
            const adminLink = document.getElementById('nav-admin-link');
            if (adminLink) adminLink.style.display = 'inline-block';
            alert(this.currentLang === 'en' ? 'Welcome Admin! Access granted.' : '¡Bienvenido Administrador! Acceso concedido al panel.');
            this.navigate('admin');
        } else if (email !== '' && password !== '') {
            this.isAdmin = false;
            const adminLink = document.getElementById('nav-admin-link');
            if (adminLink) adminLink.style.display = 'none';
            alert(this.currentLang === 'en' ? 'Welcome ' + email + '!' : '¡Bienvenido ' + email + '!');
            this.navigate('home');
        } else {
            alert(this.currentLang === 'en' ? 'Please enter your email and password.' : 'Por favor ingrese su correo electrónico y contraseña.');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new AppState();
    
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown-container')) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('show'));
        }
    });
    
    // Setup listener for passengers change
    const pasEl = document.getElementById('pasajeros');
    if (pasEl) {
        pasEl.addEventListener('change', () => {
            if (window.app.currentView === 'checkout') {
                window.app.updateCheckoutPrice();
            }
        });
    }
});
'''

with open(js_path, 'w', encoding='utf-8') as f:
    f.write(new_js)

