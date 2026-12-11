
// ── EmailJS Configuration ─────────────────────────────────────────────────
const EMAILJS_SERVICE_ID = 'service_a5zpfdr';
const EMAILJS_TICKET_TPL = 'template_gsexsyp';  // boleto confirmado
const EMAILJS_CANCEL_TPL = 'template_j8gqrf2';  // boleto cancelado / devolución
const EMAILJS_ACTIVATION_TPL = 'template_activation'; // código de activación
const EMAILJS_RECOVERY_SERVICE_ID = 'service_xihpge8'; // servicio exclusivo recuperación
const EMAILJS_RECOVERY_TPL = 'template_recovery'; // recuperación de contraseña
const EMAILJS_RECOVERY_PUBLIC_KEY = 'XIRdXoNKAMpOg52hA'; // public key recuperación
const EMAILJS_PUBLIC_KEY = 'Vl1LtIkMXeXRXXslL';
// Initialize EmailJS when script loads
document.addEventListener('DOMContentLoaded', () => {
    if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        console.log('EmailJS initialized');
    }
});
// ─────────────────────────────────────────────────────────────────────────

/*const SUPABASE_URL = "https://agbwxxhhtoalkeinssax.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_UrNM1q1Q4lIupHSoIrnKBg_tPJzBmPd";
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 2. Función de prueba (la dejamos afuera para que la use la clase)
async function probarConexion() {
    console.log("Intentando conectar con Supabase...");
    // Intentará buscar datos en una tabla llamada 'rutas'
    const { data, error } = await supabase.from('rutas').select('*');
    
    if (error) {
        console.error("Error de conexión:", error.message);
    } else {
        console.log("¡Conexión exitosa! Datos recibidos de Supabase:", data);
    }
}*/



// ── SweetAlert2 Notification Helper & Global Alert Override ────────────────
function mostrarSweetAlert(icon, title, text, timer = null) {
    if (typeof Swal !== 'undefined') {
        return Swal.fire({
            icon: icon || 'info',
            title: title || '',
            text: text || '',
            confirmButtonColor: '#2B3B70',
            confirmButtonText: 'Aceptar',
            timer: timer,
            timerProgressBar: Boolean(timer)
        });
    } else {
        alert(title ? `${title}: ${text}` : text);
        return Promise.resolve();
    }
}

if (typeof window !== 'undefined') {
    const _originalAlert = window.alert;
    window.alert = function(msg) {
        if (typeof Swal !== 'undefined') {
            const str = String(msg ?? '');
            const lower = str.toLowerCase();
            let icon = 'info';
            let title = 'Notificación';

            if (lower.includes('error') || lower.includes('falló') || lower.includes('fallo') || lower.includes('incorrect') || lower.includes('denegado') || lower.includes('no disponible')) {
                icon = 'error';
                title = 'Error';
            } else if (lower.includes('bienvenido') || lower.includes('welcome') || lower.includes('éxito') || lower.includes('exitosamente') || lower.includes('creada') || lower.includes('') || lower.includes('') || lower.includes('actualizado') || lower.includes('registrado')) {
                icon = 'success';
                title = '¡Éxito!';
            } else if (lower.includes('por favor') || lower.includes('atención') || lower.includes('restringido') || lower.includes('límite') || lower.includes('inválid') || lower.includes('no puede') || lower.includes('debe')) {
                icon = 'warning';
                title = 'Atención';
            }

            Swal.fire({
                icon: icon,
                title: title,
                text: str,
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
        } else if (_originalAlert) {
            _originalAlert(msg);
        }
    };
}
// ─────────────────────────────────────────────────────────────────────────

// Asegúrate de que al final de tu archivo se esté instanciando la clase, algo como:
// const app = new AppState();
class AppState {
    constructor() {
        this.currentView = 'home';
        this.isAdmin = false;
        this.tripDetails = {
            origen: 'Ciudad de México',
            destino: 'Oaxaca, Oax.',
            fecha: '2026-04-14',
            tipoViaje: 'ida', // 'ida' o 'redondo'
            fechaRegreso: '2026-04-16',
            viajeRegreso_id: null,
            horaRegreso: null,
            precioVuelta: 0,
            pasajeros: 1,
            time: null,
            basePrice: 0,
            passengerInfo: null
        };
        this.viajesEncontradosIda = [];
        this.viajesEncontradosVuelta = [];
        this.currentRoundStep = 'ida';
        this.currentSeatStep = 'ida'; // 'ida' o 'vuelta'
        //probarConexion();
        this.selectedSeats = [];
        this.selectedSeatsIda = [];
        this.selectedSeatsVuelta = [];
        this.currentLang = 'es';
        this.currentCurrency = 'MXN';
        this.pendingSearch = false;
        this.compraGuardada = false; // Flag para evitar duplicar boletos al regresar a confirmación

        this.textTranslations = {
            en: {
                "Autobuses": "Buses",
                "Rutas": "Routes",
                "Destinos": "Destinations",
                "Ayuda": "Help",
                "Iniciar sesión": "Log in",
                "Admin Panel": "Admin Panel",
                "Encuentra\nboletos de\nautobús\nseguros para\ntu próximo\nviaje": "Find\nsecure bus\ntickets for\nyour next\ntrip",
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
                "en App Store": "on App Store",
                "en Play Store": "on Play Store",
                "2.4 k reseñas": "2.4 k reviews",
                "1.4 k reseñas": "1.4 k reviews",
                "2.5 k reseñas": "2.5 k reviews",
                "1.5 k reseñas": "1.5 k reviews",
                "2.4 k reviews": "2.4 k reviews",
                "1.4 k reviews": "1.4 k reviews",
                "2. Diseño de Interfaz: Resultados de Búsqueda y Horarios": "2. Interface Design: Search Results and Schedules",
                "Hora Salida": "Departure Time",
                "Llegada Estimada": "Estimated Arrival",
                "Tipo de Servicio": "Service Type",
                "Estado": "Status",
                "Precio (MXN)": "Price (MXN)",
                "Acción": "Action",
                "División México": "Mexico Division",
                "Local": "Local",
                "Disponible": "Available",
                "Agotado": "Sold Out",
                "Seleccionar": "Select",
                "No Disponible": "Unavailable",
                "Selecciona tu Asiento": "Select your Seat",
                "← Regresar": "← Go Back",
                "Frente del Autobús": "Front of Bus",
                "Resumen": "Summary",
                " Disponible": " Available",
                " Seleccionado": " Selected",
                " Ocupado": " Occupied",
                "Disponible": "Available",
                "Seleccionado": "Selected",
                "Ocupado": "Occupied",
                "Asiento seleccionado:": "Selected seat:",
                "Continuar": "Continue",
                "Continuar a Pago": "Continue to Payment",
                "Datos del Pasajero": "Passenger Data",
                "Ingresa tus datos para el boleto": "Enter your ticket details",
                "Esta información aparecerá en tu boleto y será utilizada para enviarte la confirmación.": "This information will appear on your ticket and will be used to send your confirmation.",
                "Tipo de Pasajero": "Passenger Type",
                "Adulto": "Adult",
                "Niño": "Child",
                "Estudiante": "Student",
                "3. Pantalla de Checkout y Pagos": "3. Checkout and Payment Screen",
                "Selecciona tu Método de Pago": "Select your Payment Method",
                "Tarjeta Bancaria": "Credit Card",
                "Pago en Efectivo (Taquilla)": "Cash Payment (Box Office)",
                "Resumen del Viaje": "Trip Summary",
                "Ruta:": "Route:",
                "Asiento:": "Seat:",
                "Total a Pagar:": "Total to Pay:",
                "Confirmar y Pagar": "Confirm and Pay",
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
                "Descargar PDF": "Download PDF",
                "Enviar al correo": "Send to email",
                "Volver al inicio": "Back to Home",
                "← Volver al inicio": "← Back to Home",
                "Nuestra Flota": "Our Fleet",
                "División México": "Mexico Division",
                "Asientos reclinables de lujo, pantallas individuales y refrigerio incluido para viajes de larga distancia.": "Luxury reclining seats, individual screens, and snacks included for long-distance trips.",
                "Local": "Local",
                "Conexiones rápidas locales, asientos cómodos, aire acondicionado y la mejor tarifa para tu viaje.": "Fast local connections, comfortable seats, AC, and the best rate for your trip.",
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
                "Mis viajes": "My Trips",
                "Cerrar sesión": "Log out",
                "Mis Viajes": "My Trips",
                "Activos": "Active",
                "Pasados": "Past",
                "Ruta": "Route",
                "Fecha": "Date",
                "Asiento(s)": "Seat(s)",
                "Ver Boleto": "View Ticket",
                "Finalizado": "Finished",
                "Completado": "Completed",
                "Panel de Administración": "Administration Panel",
                "Socios": "Partners",
                "Unidades": "Units",
                "Conductores": "Drivers",
                "Gestión de Socios": "Partner Management",
                "+ Nuevo Socio": "+ New Partner",
                "Concesiones": "Concesiones",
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
                "4 pasajeros": "4 passengers",
                "5 pasajeros": "5 passengers",
                "6 pasajeros": "6 passengers",
                "7 pasajeros": "7 passengers",
                "8 pasajeros": "8 passengers",
                "9 pasajeros": "9 passengers",
                "10 pasajeros": "10 passengers",
                // Admin modal labels
                "ID Socio": "Partner ID",
                "Nombre(s)": "First Name(s)",
                "Apellido Paterno": "Paternal Surname",
                "Apellido Materno": "Maternal Surname",
                "Concesiones": "Concessions",
                "Participación (%)": "Participation (%)",
                "Agregar Socio": "Add Partner",
                "Editar Socio": "Edit Partner",
                "Guardar": "Save",
                "Cancelar": "Cancel",
                "No. Eco": "Eco No.",
                "Placa": "License Plate",
                "Capacidad": "Capacity",
                "Agregar Unidad": "Add Unit",
                "Editar Unidad": "Edit Unit",
                "Agregar Conductor": "Add Driver",
                "Editar Conductor": "Edit Driver",
                "Fecha Nacimiento": "Date of Birth",
                "Fecha Vencimiento": "Expiration Date",
                "ID Conductor": "Driver ID",
                "Agregar Viaje": "Add Trip",
                "Editar Viaje": "Edit Trip",
                "Fecha Salida": "Departure Date",
                "Hora Salida": "Departure Time",
                "Hora Llegada": "Arrival Time",
                "Tipo Servicio": "Service Type",
                "Precio Base": "Base Price",
                "Asientos Totales": "Total Seats",
                "Seleccionar Ruta": "Select Route",
                "Cargando viajes...": "Loading trips...",
                "Cargando quejas...": "Loading complaints...",
                "Cargando solicitudes de cancelación...": "Loading cancellation requests..."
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
                "Número de Tarjeta": "Card Number",
                // Admin modal placeholders
                "Automático (ej. 2)": "Auto-assigned (e.g. 2)",
                "Nombre(s) del socio": "Partner first name(s)",
                "Apellido paterno": "Paternal surname",
                "Apellido materno": "Maternal surname",
                "Cantidad de concesiones": "Number of concessions",
                "Porcentaje de participación": "Participation percentage",
                "ECO-103": "ECO-103",
                "AAA-123": "AAA-123",
                "Nombre(s) del conductor": "Driver first name(s)",
                "Número de licencia": "License number"
            }
        };

        // Lista inicial de viajes
        this.trips = [
            {
                route: 'Oaxaca CDMX',
                date: '2026-05-15',
                seats: '15',
                status: 'Activo'
            },
            {
                route: 'Oaxaca Puebla',
                date: '2026-04-10',
                seats: '04',
                status: 'Finalizado'
            },
            {
                route: 'Oaxaca CDMX',
                date: '2026-06-05',
                seats: '12',
                status: 'Activo'
            }
        ];

        this.init();
    }
    async handleRegister() {
        const nameEl = document.getElementById('reg-name');
        const nombre = nameEl ? nameEl.value.trim() : '';
        const emailEl = document.getElementById('reg-email');
        const email = emailEl ? emailEl.value.trim().toLowerCase() : '';
        const phoneEl = document.getElementById('reg-phone');
        const telefono = phoneEl ? phoneEl.value.trim() : '';
        const birthdateEl = document.getElementById('reg-birthdate');
        const fecha_nacimiento = birthdateEl ? birthdateEl.value : null;
        const passwordEl = document.getElementById('reg-password');
        const password = passwordEl ? passwordEl.value : '';

        if (!nombre || !email || !password) {
            Swal.fire({
                icon: 'warning',
                title: this.currentLang === 'en' ? 'Missing Fields' : 'Campos Incompletos',
                text: this.currentLang === 'en' ? 'Please fill in required fields.' : 'Por favor llene los campos obligatorios.',
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }

        // 1. Nombre Completo: no emojis, no caracteres raros (solo letras, espacios, acentos)
        const nameRegex = /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s]+$/;
        if (!nameRegex.test(nombre)) {
            Swal.fire({
                icon: 'warning',
                title: this.currentLang === 'en' ? 'Invalid Name' : 'Nombre Inválido',
                text: this.currentLang === 'en'
                    ? 'Please enter a valid name (only letters and spaces, no emojis or special characters).'
                    : 'Por favor, ingresa un nombre válido (solo letras y espacios, sin emojis ni caracteres especiales).',
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }

        // 2. Correo Electrónico: validación estricta de formato
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Swal.fire({
                icon: 'warning',
                title: this.currentLang === 'en' ? 'Invalid Email' : 'Correo Inválido',
                text: this.currentLang === 'en'
                    ? 'Please enter a valid email address.'
                    : 'Por favor, ingresa un correo electrónico válido (ejemplo@correo.com).',
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }

        // 3. Teléfono: validar exactamente 10 dígitos (si es provisto)
        if (telefono) {
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(telefono)) {
                Swal.fire({
                    icon: 'warning',
                    title: this.currentLang === 'en' ? 'Invalid Phone' : 'Teléfono Inválido',
                    text: this.currentLang === 'en'
                        ? 'Please enter a valid 10-digit phone number.'
                        : 'Por favor, ingresa un número de teléfono válido de 10 dígitos.',
                    confirmButtonColor: '#2B3B70',
                    confirmButtonText: 'Aceptar'
                });
                return;
            }
        }

        // 4. Fecha de Nacimiento: estrictamente años después de 1900, no en el futuro y edad mínima 12 años
        if (fecha_nacimiento) {
            const parts = fecha_nacimiento.split('-');
            const birthYear = parseInt(parts[0], 10);
            const birthDate = new Date(birthYear, parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            let edad = today.getFullYear() - birthDate.getFullYear();
            const mDiff = today.getMonth() - birthDate.getMonth();
            if (mDiff < 0 || (mDiff === 0 && today.getDate() < birthDate.getDate())) {
                edad--;
            }

            if (isNaN(birthYear) || birthYear <= 1900 || birthDate >= today || edad < 12) {
                Swal.fire({
                    icon: 'warning',
                    title: this.currentLang === 'en' ? 'Invalid Birthdate' : 'Fecha de Nacimiento Inválida',
                    text: this.currentLang === 'en'
                        ? 'Please enter a valid birthdate (cannot be today or a future date; minimum age 12).'
                        : 'Ingresa una fecha de nacimiento válida (no puede ser hoy ni una fecha futura; edad mínima 12 años).',
                    confirmButtonColor: '#2B3B70',
                    confirmButtonText: 'Aceptar'
                });
                return;
            }
        }

        // 4b. Validar contraseña segura
        const checkPass = this.validarContrasenaSegura(password);
        if (!checkPass.valid) {
            Swal.fire({
                icon: 'warning',
                title: this.currentLang === 'en' ? 'Weak Password' : 'Contraseña Insegura',
                html: this.currentLang === 'en'
                    ? `Your password must include:<br><b>${checkPass.missingEn.join(', ')}</b>`
                    : `Por tu seguridad, la contraseña debe incluir:<br><b>${checkPass.missingEs.join(', ')}</b>`,
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }

        // 5. Verificar duplicidad de Nombre o Correo en Base de Datos (Seguridad y Unicidad)
        const { data: existingUser, error: checkError } = await supabaseClient
            .from('usuarios')
            .select('nombre, email')
            .or(`email.eq.${email},nombre.eq.${nombre}`);

        if (checkError) {
            console.error("Error al verificar duplicados:", checkError);
        } else if (existingUser && existingUser.length > 0) {
            const hasSameEmail = existingUser.some(u => u.email.toLowerCase() === email.toLowerCase());
            const hasSameName = existingUser.some(u => u.nombre.toLowerCase() === nombre.toLowerCase());

            if (hasSameEmail) {
                Swal.fire({
                    icon: 'warning',
                    title: this.currentLang === 'en' ? 'Email Registered' : 'Correo Registrado',
                    text: this.currentLang === 'en'
                        ? 'The email address is already registered.'
                        : 'El correo electrónico ya está registrado en el sistema.',
                    confirmButtonColor: '#2B3B70',
                    confirmButtonText: 'Aceptar'
                });
                return;
            }
            if (hasSameName) {
                Swal.fire({
                    icon: 'warning',
                    title: this.currentLang === 'en' ? 'Name Registered' : 'Nombre Registrado',
                    text: this.currentLang === 'en'
                        ? 'The name is already registered.'
                        : 'El nombre ya está registrado en el sistema.',
                    confirmButtonColor: '#2B3B70',
                    confirmButtonText: 'Aceptar'
                });
                return;
            }
        }

        try {
            console.log("Guardando nuevo usuario directamente...");
            const { data, error } = await supabaseClient
                .from('usuarios')
                .insert([
                    { 
                        nombre: nombre, 
                        email: email, 
                        telefono: telefono ? telefono : null, 
                        fecha_nacimiento: fecha_nacimiento ? fecha_nacimiento : null,
                        password: password,
                        rol: 'user'
                    }
                ])
                .select();

            if (error) {
                console.error("Error al registrar en Supabase:", error);
                Swal.fire({
                    icon: 'error',
                    title: this.currentLang === 'en' ? 'Registration Error' : 'Error al registrar',
                    text: this.currentLang === 'en' ? 'Error creating account: ' + error.message : 'Error al crear la cuenta: ' + error.message,
                    confirmButtonColor: '#2B3B70',
                    confirmButtonText: 'Aceptar'
                });
            } else {
                console.log("Usuario registrado exitosamente:", data);
                
                // Limpiar campos
                if (nameEl) nameEl.value = '';
                if (emailEl) emailEl.value = '';
                if (phoneEl) phoneEl.value = '';
                if (birthdateEl) birthdateEl.value = '';
                if (passwordEl) passwordEl.value = '';
                if (typeof this.syncRegisterSequence === 'function') this.syncRegisterSequence();

                // Auto login
                const usuarioRegistrado = (data && data.length > 0) ? data[0] : null;
                if (usuarioRegistrado) {
                    localStorage.setItem('usuario_id_activo', usuarioRegistrado.id);
                    localStorage.setItem('usuario_nombre_activo', usuarioRegistrado.nombre);
                    localStorage.setItem('usuario_rol_activo', usuarioRegistrado.rol || 'pasajero');
                }

                this.isAdmin = false;
                this.isLoggedIn = true;
                this.toggleNavForLogin(true);

                Swal.fire({
                    icon: 'success',
                    title: this.currentLang === 'en' ? 'Account Created!' : '¡Cuenta Creada!',
                    text: this.currentLang === 'en' ? 'Account created successfully!' : '¡Cuenta creada exitosamente!',
                    confirmButtonColor: '#2B3B70',
                    confirmButtonText: 'Aceptar',
                    timer: 2000,
                    showConfirmButton: false
                });

                if (this.pendingSearch) {
                    this.pendingSearch = false;
                    await this.buscarViajesEnBaseDeDatos();
                    this.navigate('results');
                } else {
                    this.navigate('home');
                }
            }
        } catch (e) {
            console.error("Error inesperado al guardar:", e);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: "Error: " + e.message,
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
        }
    }
 async handleLogin() {
     const emailInput = document.getElementById('login-email');
     const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
     const passwordInput = document.getElementById('login-password');
     const password = passwordInput ? passwordInput.value : '';
 
     const adminEmails = ['admin@halcon.com', 'gerencia@halcon.com', 'sistemas@halcon.com', 'director@halcon.com'];
     const en = this.currentLang === 'en';

     if (email === '' || password === '') {
         Swal.fire({
             icon: 'warning',
             title: en ? 'Required Fields' : 'Campos requeridos',
             text: en ? 'Please enter your email and password.' : 'Por favor ingrese su correo electrónico y contraseña.',
             confirmButtonColor: '#2B3B70',
             confirmButtonText: 'Aceptar'
         });
         return;
     }

     // Control de bloqueo temporal tras 3 intentos fallidos por correo
     const LOCK_STORAGE_KEY = 'login_intentos_bloqueo';
     const MAX_INTENTOS = 3;
     const LOCK_MS = 5 * 60 * 1000; // 5 minutos
     let lockMap = {};
     try {
         lockMap = JSON.parse(localStorage.getItem(LOCK_STORAGE_KEY) || '{}');
     } catch (e) {
         lockMap = {};
     }
     const entry = lockMap[email] || { count: 0, lockedUntil: 0 };
     if (entry.lockedUntil && Date.now() < entry.lockedUntil) {
         const segs = Math.ceil((entry.lockedUntil - Date.now()) / 1000);
         const mins = Math.floor(segs / 60);
         const remSegs = segs % 60;
         const tiempoTxt = mins > 0 ? `${mins} min ${remSegs} s` : `${remSegs} s`;
         Swal.fire({
             icon: 'error',
             title: en ? 'Account Temporarily Locked' : 'Cuenta Bloqueada Temporalmente',
             text: en
                 ? `Too many failed login attempts. Please try again in ${tiempoTxt}.`
                 : `Has superado los ${MAX_INTENTOS} intentos fallidos. Intenta nuevamente en ${tiempoTxt}.`,
             confirmButtonColor: '#2B3B70',
             confirmButtonText: 'Aceptar'
         });
         return;
     }
     if (entry.lockedUntil && Date.now() >= entry.lockedUntil) {
         entry.count = 0;
         entry.lockedUntil = 0;
         delete lockMap[email];
         localStorage.setItem(LOCK_STORAGE_KEY, JSON.stringify(lockMap));
     }
 
     // Caso A: Es un Administrador estático
     if (adminEmails.includes(email) && password !== '') {
         this.isAdmin = true;
         this.isCajero = false;
         this.isLoggedIn = true;
         localStorage.setItem('usuario_id_activo', '1');
         localStorage.setItem('usuario_nombre_activo', 'Administrador');
         localStorage.setItem('usuario_rol_activo', 'admin');
         const adminLink = document.getElementById('nav-admin-link');
         if (adminLink) adminLink.style.display = 'inline-block';
         const cajeroLink = document.getElementById('nav-cajero-link');
        const monitoreoLink = document.getElementById('nav-monitoreo-link');
         if (cajeroLink) cajeroLink.style.display = 'none';
         if (monitoreoLink) monitoreoLink.style.display = 'inline-block';
         this.toggleNavForLogin(true);
         Swal.fire({
             icon: 'success',
             title: this.currentLang === 'en' ? 'Welcome Admin!' : '¡Bienvenido Administrador!',
             text: this.currentLang === 'en' ? 'Access granted to the control panel.' : 'Acceso concedido al panel administrativo.',
             confirmButtonColor: '#2B3B70',
             confirmButtonText: 'Aceptar',
             timer: 2000,
             showConfirmButton: false
         });
         
         // Limpiamos los campos tras iniciar sesión con éxito
         if (emailInput) emailInput.value = '';
         if (passwordInput) passwordInput.value = '';
 
         if (this.pendingSearch) {
             this.pendingSearch = false;
             await this.buscarViajesEnBaseDeDatos();
             this.navigate('results');
         } else {
             this.navigate('admin');
         }
     } 
     // Caso B: Es un usuario normal -> Buscamos con los nombres exactos de tus columnas
     else {
         const { data, error } = await supabaseClient
             .from('usuarios')
             .select('*')
             .eq('email', email)
             .eq('password', password); // Ambos campos en minúscula, tal como en tu CREATE TABLE
 
         console.log("Diagnóstico - Datos:", data, "Error:", error);
 
         if (error || !data || data.length === 0) {
             entry.count = (entry.count || 0) + 1;
             if (entry.count >= MAX_INTENTOS) {
                 entry.lockedUntil = Date.now() + LOCK_MS;
                 entry.count = 0;
                 lockMap[email] = entry;
                 localStorage.setItem(LOCK_STORAGE_KEY, JSON.stringify(lockMap));
                 await this.registrarBitacora('BLOQUEO_LOGIN', 'usuarios', `Cuenta bloqueada 5 min tras ${MAX_INTENTOS} intentos fallidos: ${email}`);
                 Swal.fire({
                     icon: 'error',
                     title: en ? 'Account Locked' : 'Cuenta Bloqueada',
                     text: en
                         ? `Maximum of ${MAX_INTENTOS} failed attempts reached. Access for this email is locked for 5 minutes.`
                         : `Se alcanzó el límite de ${MAX_INTENTOS} intentos fallidos. Por seguridad, el acceso para este correo quedó bloqueado durante 5 minutos.`,
                     confirmButtonColor: '#2B3B70',
                     confirmButtonText: 'Aceptar'
                 });
             } else {
                 lockMap[email] = entry;
                 localStorage.setItem(LOCK_STORAGE_KEY, JSON.stringify(lockMap));
                 const restantes = MAX_INTENTOS - entry.count;
                 Swal.fire({
                     icon: 'error',
                     title: en ? 'Access Denied' : 'Acceso Denegado',
                     text: en
                         ? `Invalid credentials. ${restantes} attempt(s) remaining before temporary lock.`
                         : `Correo o contraseña incorrectos. Te quedan ${restantes} intento(s) antes del bloqueo temporal.`,
                     confirmButtonColor: '#2B3B70',
                     confirmButtonText: 'Aceptar'
                 });
             }
         } else {
             // Limpiar contador de intentos fallidos al iniciar sesión con éxito
             if (lockMap[email]) {
                 delete lockMap[email];
                 localStorage.setItem(LOCK_STORAGE_KEY, JSON.stringify(lockMap));
             }
             const usuarioLogueado = data[0];
             if ((usuarioLogueado.rol && usuarioLogueado.rol.startsWith('Inactivo')) || usuarioLogueado.estado === 'Inactivo') {
                 Swal.fire({
                     icon: 'error',
                     title: this.currentLang === 'en' ? 'Account Deactivated' : 'Cuenta Desactivada',
                     text: this.currentLang === 'en'
                         ? 'This account has been deactivated. Contact the administrator if you need to reactivate it.'
                         : 'Esta cuenta ha sido desactivada. Contacta al administrador si requieres reactivarla.',
                     confirmButtonColor: '#2B3B70',
                     confirmButtonText: 'Aceptar'
                 });
                 return;
             }
             // --- LIMPIEZA Y SOBREESCRITURA ---
             localStorage.removeItem('usuario_id_activo');
             localStorage.removeItem('usuario_nombre_activo');
             localStorage.removeItem('usuario_rol_activo');
             
             // Ahora guardamos la identidad del usuario nuevo
             localStorage.setItem('usuario_id_activo', usuarioLogueado.id);
             localStorage.setItem('usuario_nombre_activo', usuarioLogueado.nombre);
             localStorage.setItem('usuario_rol_activo', usuarioLogueado.rol || 'pasajero');
             // ---------------------------------
             
             // Evaluamos el rol guardado en Supabase
             this.isAdmin = (usuarioLogueado.rol === 'admin');
             this.isCajero = (usuarioLogueado.rol === 'cajero');
             this.isLoggedIn = true;
             
             const adminLink = document.getElementById('nav-admin-link');
             if (adminLink) {
                 adminLink.style.display = this.isAdmin ? 'inline-block' : 'none';
             }
             const cajeroLink = document.getElementById('nav-cajero-link');
        const monitoreoLink = document.getElementById('nav-monitoreo-link');
             if (cajeroLink) {
                 cajeroLink.style.display = this.isCajero ? 'inline-block' : 'none';
             }
             
             this.toggleNavForLogin(true);
             Swal.fire({
                 icon: 'success',
                 title: this.currentLang === 'en' ? 'Welcome ' + usuarioLogueado.nombre + '!' : '¡Bienvenido ' + usuarioLogueado.nombre + '!',
                 text: this.currentLang === 'en' ? 'Login successful.' : 'Inicio de sesión exitoso.',
                 confirmButtonColor: '#2B3B70',
                 confirmButtonText: 'Aceptar',
                 timer: 2000,
                 showConfirmButton: false
             });
             
             // Limpiamos los campos tras iniciar sesión con éxito
             if (emailInput) emailInput.value = '';
             if (passwordInput) passwordInput.value = '';
             
             if (this.isCajero) {
                 this.navigate('cajero');
             } else if (this.pendingSearch) {
                 this.pendingSearch = false;
                 await this.buscarViajesEnBaseDeDatos();
                 this.navigate('results');
             } else {
                 this.navigate('home');
             }
         }
     }
  }
/*async handleLogin() {
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    // 1. Usamos el sistema real de Auth de Supabase
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        alert("Error: " + error.message);
        return;
    }

    // 2. Si es exitoso, Supabase guarda la sesión automáticamente
    // y ahora 'supabaseClient.auth.getUser()' SÍ funcionará.
    this.isLoggedIn = true;
    alert("¡Bienvenido!");
    this.navigate('home');
}*/

    openAdminModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
            this.translateAdminModals(this.currentLang);
        }
    }

    closeAdminModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.style.display = 'none';
    }

    translateAdminModals(lang) {
        const en = lang === 'en';

        // ── MODAL SOCIO ────────────────────────────────────────────────────────
        const socioTitle = document.getElementById('modal-socio-title');
        // Title is set dynamically by openSocioModal, so only translate if it matches known values
        if (socioTitle) {
            if (socioTitle.textContent === 'Agregar Socio' || socioTitle.textContent === 'Add Partner') {
                socioTitle.textContent = en ? 'Add Partner' : 'Agregar Socio';
            } else if (socioTitle.textContent === 'Editar Socio' || socioTitle.textContent === 'Edit Partner') {
                socioTitle.textContent = en ? 'Edit Partner' : 'Editar Socio';
            }
        }
        const socioLabels = document.querySelectorAll('#form-socio .input-group-auth label');
        const socioLabelTexts = en
            ? ['Partner ID', 'First Name(s)', 'Paternal Surname', 'Maternal Surname', 'Concessions', 'Participation (%)']
            : ['ID Socio', 'Nombre(s)', 'Apellido Paterno', 'Apellido Materno', 'Concesiones', 'Participación (%)'];
        socioLabels.forEach((lbl, i) => { if (socioLabelTexts[i]) lbl.textContent = socioLabelTexts[i]; });
        const socioInputs = ['socio-id', 'socio-nombre', 'socio-apellidoP', 'socio-apellidoM', 'socio-concesiones', 'socio-participacion'];
        const socioPlaceholders = en
            ? ['Auto-assigned (e.g. 2)', 'Partner first name(s)', 'Paternal surname', 'Maternal surname', 'Number of concessions', 'Participation percentage']
            : ['Automático (ej. 2)', 'Nombre(s) del socio', 'Apellido paterno', 'Apellido materno', 'Cantidad de concesiones', 'Porcentaje de participación'];
        socioInputs.forEach((id, i) => {
            const el = document.getElementById(id);
            if (el && socioPlaceholders[i] !== undefined) el.placeholder = socioPlaceholders[i];
        });
        document.querySelectorAll('#form-socio button[type="submit"]').forEach(btn => btn.textContent = en ? 'Save' : 'Guardar');
        document.querySelectorAll('#form-socio button[type="button"]').forEach(btn => btn.textContent = en ? 'Cancel' : 'Cancelar');

        // ── MODAL UNIDAD ───────────────────────────────────────────────────────
        const unidadTitle = document.getElementById('modal-unidad-title');
        if (unidadTitle) {
            if (unidadTitle.textContent === 'Agregar Unidad' || unidadTitle.textContent === 'Add Unit') {
                unidadTitle.textContent = en ? 'Add Unit' : 'Agregar Unidad';
            } else if (unidadTitle.textContent === 'Editar Unidad' || unidadTitle.textContent === 'Edit Unit') {
                unidadTitle.textContent = en ? 'Edit Unit' : 'Editar Unidad';
            }
        }
        const unidadLabels = document.querySelectorAll('#form-unidad .input-group-auth label');
        const unidadLabelTexts = en
            ? ['Eco No.', 'License Plate', 'Capacity', 'Service', 'Status', 'Partner']
            : ['No. Eco', 'Placa', 'Capacidad', 'Servicio', 'Estado', 'Socio'];
        unidadLabels.forEach((lbl, i) => { if (unidadLabelTexts[i]) lbl.textContent = unidadLabelTexts[i]; });
        const unidadEco = document.getElementById('unidad-eco');
        if (unidadEco) unidadEco.placeholder = en ? 'e.g. ECO-103' : 'ECO-103';
        const unidadPlaca = document.getElementById('unidad-placa');
        if (unidadPlaca) unidadPlaca.placeholder = en ? 'e.g. AAA-123' : 'AAA-123';
        const unidadCap = document.getElementById('unidad-capacidad');
        if (unidadCap) unidadCap.placeholder = en ? 'e.g. 40' : 'Ej. 40';
        // Servicio select
        const unidadServicio = document.getElementById('unidad-servicio');
        if (unidadServicio && unidadServicio.options.length >= 2) {
            unidadServicio.options[0].text = en ? 'Local' : 'Local';
            unidadServicio.options[1].text = en ? 'Mexico Division' : 'División México';
        }
        // Estado select
        const unidadEstado = document.getElementById('unidad-estado');
        if (unidadEstado && unidadEstado.options.length >= 2) {
            unidadEstado.options[0].text = en ? 'Active' : 'Activo';
            unidadEstado.options[0].value = 'Activo';
            unidadEstado.options[1].text = en ? 'In Maintenance' : 'En Mantenimiento';
            unidadEstado.options[1].value = 'En Mantenimiento';
        }
        document.querySelectorAll('#form-unidad button[type="submit"]').forEach(btn => btn.textContent = en ? 'Save' : 'Guardar');
        document.querySelectorAll('#form-unidad button[type="button"]').forEach(btn => btn.textContent = en ? 'Cancel' : 'Cancelar');

        // ── MODAL CONDUCTOR ────────────────────────────────────────────────────
        const conductorTitle = document.getElementById('modal-conductor-title');
        if (conductorTitle) {
            if (conductorTitle.textContent === 'Agregar Conductor' || conductorTitle.textContent === 'Add Driver') {
                conductorTitle.textContent = en ? 'Add Driver' : 'Agregar Conductor';
            } else if (conductorTitle.textContent === 'Editar Conductor' || conductorTitle.textContent === 'Edit Driver') {
                conductorTitle.textContent = en ? 'Edit Driver' : 'Editar Conductor';
            }
        }
        const conductorLabels = document.querySelectorAll('#form-conductor .input-group-auth label');
        const conductorLabelTexts = en
            ? ['Driver ID', 'First Name(s)', 'Paternal Surname', 'Maternal Surname', 'License', 'License Expiration', 'Status']
            : ['ID Conductor', 'Nombre(s)', 'Apellido Paterno', 'Apellido Materno', 'Licencia', 'Vencimiento de Licencia', 'Estado'];
        conductorLabels.forEach((lbl, i) => { if (conductorLabelTexts[i]) lbl.textContent = conductorLabelTexts[i]; });
        const condId = document.getElementById('conductor-id');
        if (condId) condId.placeholder = en ? 'e.g. 102' : 'Ej. 102';
        const condNombre = document.getElementById('conductor-nombre');
        if (condNombre) condNombre.placeholder = en ? 'Driver first name(s)' : 'Nombre(s) del conductor';
        const condApP = document.getElementById('conductor-apellidoP');
        if (condApP) condApP.placeholder = en ? 'Paternal surname' : 'Apellido paterno';
        const condApM = document.getElementById('conductor-apellidoM');
        if (condApM) condApM.placeholder = en ? 'Maternal surname' : 'Apellido materno';
        const condLic = document.getElementById('conductor-licencia');
        if (condLic) condLic.placeholder = en ? 'e.g. LIC-12345' : 'Ej. LIC-12345';
        const condEstado = document.getElementById('conductor-estado');
        if (condEstado && condEstado.options.length >= 2) {
            condEstado.options[0].text = en ? 'Active' : 'Activo';
            condEstado.options[1].text = en ? 'Inactive' : 'Inactivo';
        }
        document.querySelectorAll('#form-conductor button[type="submit"]').forEach(btn => btn.textContent = en ? 'Save' : 'Guardar');
        document.querySelectorAll('#form-conductor button[type="button"]').forEach(btn => btn.textContent = en ? 'Cancel' : 'Cancelar');

        // ── MODAL VIAJE ────────────────────────────────────────────────────────
        const viajeTitle = document.getElementById('modal-viaje-title');
        if (viajeTitle) {
            if (viajeTitle.textContent === 'Agregar Viaje' || viajeTitle.textContent === 'Add Trip') {
                viajeTitle.textContent = en ? 'Add Trip' : 'Agregar Viaje';
            } else if (viajeTitle.textContent === 'Editar Viaje' || viajeTitle.textContent === 'Edit Trip') {
                viajeTitle.textContent = en ? 'Edit Trip' : 'Editar Viaje';
            }
        }
        const viajeLabels = document.querySelectorAll('#form-viaje .input-group-auth label');
        const viajeLabelTexts = en
            ? ['Route', 'Unit (Bus)', 'Driver', 'Departure Date', 'Departure Time', 'Arrival Time', 'Service Type', 'Price ($)', 'Status', 'Capacity (seats)']
            : ['Ruta', 'Unidad (Autobús)', 'Conductor', 'Fecha de Salida', 'Hora de Salida', 'Hora de Llegada', 'Tipo de Servicio', 'Precio ($)', 'Estado', 'Capacidad (asientos)'];
        viajeLabels.forEach((lbl, i) => { if (viajeLabelTexts[i]) lbl.textContent = viajeLabelTexts[i]; });
        // Viaje selects – route placeholder
        const viajeRuta = document.getElementById('viaje-ruta-id');
        if (viajeRuta && viajeRuta.options[0]) viajeRuta.options[0].text = en ? 'Select a route' : 'Selecciona una ruta';
        const viajeUnidad = document.getElementById('viaje-unidad-id');
        if (viajeUnidad && viajeUnidad.options[0]) viajeUnidad.options[0].text = en ? 'Select a unit' : 'Selecciona una unidad';
        const viajeConductor = document.getElementById('viaje-conductor-id');
        if (viajeConductor && viajeConductor.options[0]) viajeConductor.options[0].text = en ? 'Select a driver' : 'Selecciona un conductor';
        const viajeServicio = document.getElementById('viaje-servicio');
        if (viajeServicio && viajeServicio.options.length >= 2) {
            viajeServicio.options[0].text = en ? 'Local' : 'Local';
            viajeServicio.options[1].text = en ? 'Mexico Division' : 'División México';
        }
        const viajeEstado = document.getElementById('viaje-estado');
        if (viajeEstado && viajeEstado.options.length >= 3) {
            viajeEstado.options[0].text = en ? 'Available' : 'Disponible';
            viajeEstado.options[1].text = en ? 'Full' : 'Completo';
            viajeEstado.options[2].text = en ? 'Cancelled' : 'Cancelado';
        }
        const viajePrecio = document.getElementById('viaje-precio');
        if (viajePrecio) viajePrecio.placeholder = en ? 'e.g. 450.00' : 'Ej. 450.00';
        const viajeCapacidad = document.getElementById('viaje-capacidad');
        if (viajeCapacidad) viajeCapacidad.placeholder = en ? 'e.g. 40' : 'Ej. 40';
        document.querySelectorAll('#form-viaje button[type="submit"]').forEach(btn => btn.textContent = en ? 'Save' : 'Guardar');
        document.querySelectorAll('#form-viaje button[type="button"]').forEach(btn => btn.textContent = en ? 'Cancel' : 'Cancelar');
    }
    editarRegistro(tbodyId, id) {
    console.log("Editando:", tbodyId, "con ID:", id);
    
    // Pasamos el ID directamente, no el botón
    if(tbodyId.includes('socios')) this.openSocioModal('edit', id);
    if(tbodyId.includes('unidades')) this.openUnidadModal('edit', id);
    if(tbodyId.includes('conductores')) this.openConductorModal('edit', id);
 }

  obtenerCodigoLetra(texto) {
      if (!texto || typeof texto !== 'string') return '00';
      const limpio = texto.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
      if (limpio.length === 0) return '00';
      const char = limpio.charAt(0);
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) { // A=1, B=2, ..., Z=26
          const num = code - 64;
          return num < 10 ? '0' + num : String(num);
      }
      return '00';
  }

  actualizarIdSocioAutomatico() {
      const mode = document.getElementById('socio-mode')?.value;
      if (mode !== 'add') return;
      const idInput = document.getElementById('socio-id');
      if (!idInput) return;

      const nombre = document.getElementById('socio-nombre')?.value || '';
      const apellidoP = document.getElementById('socio-apellidoP')?.value || '';

      if (!this._socioIdSuffix) {
          this._socioIdSuffix = Math.floor(100 + Math.random() * 900);
      }

      const c1 = this.obtenerCodigoLetra(nombre);
      const c2 = this.obtenerCodigoLetra(apellidoP);
      idInput.value = parseInt(`1${c1}${c2}${this._socioIdSuffix}`, 10);
  }

  openSocioModal(mode, btn = null) {
     this.openAdminModal('modal-socio');
     
     const modeInput = document.getElementById('socio-mode');
     const titleEl = document.getElementById('modal-socio-title');
     const idInput = document.getElementById('socio-id');
     const nombreInput = document.getElementById('socio-nombre');
     const apellidoPInput = document.getElementById('socio-apellidoP');
     const apellidoMInput = document.getElementById('socio-apellidoM');
     const concesionesInput = document.getElementById('socio-concesiones');
     const participacionInput = document.getElementById('socio-participacion');
     const idHelp = document.getElementById('socio-id-help');
     
     if (modeInput) modeInput.value = mode;

     if (mode === 'add') {
         if (titleEl) titleEl.textContent = this.currentLang === 'en' ? 'Add Partner' : 'Agregar Socio';
         document.getElementById('form-socio')?.reset();

         // Generar ID único automático inicial
         this._socioIdSuffix = Math.floor(100 + Math.random() * 900);
         if (idInput) {
             idInput.setAttribute('readonly', 'true');
             idInput.value = parseInt(`10000${this._socioIdSuffix}`, 10);
         }
         if (idHelp) {
             idHelp.textContent = this.currentLang === 'en' ? 'Generated automatically' : 'Generado automáticamente con iniciales y código';
             idHelp.style.display = 'block';
         }

         // Habilitar todos los campos para nuevo socio
         [nombreInput, apellidoPInput, apellidoMInput, concesionesInput, participacionInput].forEach(el => {
             if (el) {
                 el.removeAttribute('disabled');
                 el.removeAttribute('readonly');
                 el.style.backgroundColor = '';
                 el.style.cursor = '';
                 el.title = '';
             }
         });
     } else if (mode === 'edit' && btn) {
         if (titleEl) titleEl.textContent = this.currentLang === 'en' ? 'Edit Partner' : 'Editar Socio';
         
         // ID bloqueado (inmutable)
         if (idInput) idInput.setAttribute('readonly', 'true');
         if (idHelp) {
             idHelp.textContent = this.currentLang === 'en' ? 'Immutable ID' : 'ID no modificable';
             idHelp.style.display = 'block';
         }

         // En modo edición: DESHABILITAR campos de identidad (no es necesario ni permitido cambiarlos)
         const motivoBloqueo = this.currentLang === 'en'
             ? 'Identity cannot be modified. Only concessions and shares can be updated.'
             : 'La identidad del socio no se puede modificar. Solo se pueden actualizar concesiones y participación.';

         [nombreInput, apellidoPInput, apellidoMInput].forEach(el => {
             if (el) {
                 el.setAttribute('disabled', 'true');
                 el.style.backgroundColor = '#F1F5F9';
                 el.style.cursor = 'not-allowed';
                 el.title = motivoBloqueo;
             }
         });

         // Concesiones y participación sí son editables
         [concesionesInput, participacionInput].forEach(el => {
             if (el) {
                 el.removeAttribute('disabled');
                 el.style.backgroundColor = '';
                 el.style.cursor = '';
                 el.title = '';
             }
         });

         let id = null;
         if (btn instanceof HTMLElement) {
             const row = btn.closest('tr');
             if (row) id = row.cells[0].textContent.trim();
         } else {
             id = btn;
         }

         if (id) {
             if (idInput) idInput.value = id;
             supabaseClient
                 .from('socios')
                 .select('*')
                 .eq('id', id)
                 .single()
                 .then(({ data, error }) => {
                     if (!error && data) {
                         if (nombreInput) nombreInput.value = data.nombre || '';
                         if (apellidoPInput) apellidoPInput.value = data.ApellidoP || '';
                         if (apellidoMInput) apellidoMInput.value = data.ApellidoM || '';
                         if (concesionesInput) concesionesInput.value = data.concesiones || '';
                         if (participacionInput) participacionInput.value = data.participacion || '';
                     } else {
                         console.error("Error al cargar datos del socio:", error);
                     }
                 });
         }
     }
 }
    // --- GESTIÓN DE VIAJES DE IDA Y VUELTA (REDONDOS) ---
    setTipoViaje(tipo) {
        this.tripDetails.tipoViaje = tipo;
        const btnIda = document.getElementById('btn-tipo-ida');
        const btnRedondo = document.getElementById('btn-tipo-redondo');
        const fieldRegreso = document.getElementById('field-fecha-regreso');
        const labelSalida = document.getElementById('label-fecha-salida');
        const fechaSalidaInput = document.getElementById('fecha');
        const fechaRegresoInput = document.getElementById('fecha-regreso');

        if (tipo === 'redondo') {
            if (btnIda) btnIda.classList.remove('active');
            if (btnRedondo) btnRedondo.classList.add('active');
            if (fieldRegreso) fieldRegreso.style.display = 'flex';
            if (labelSalida) labelSalida.textContent = this.currentLang === 'en' ? 'DEPARTURE DATE' : 'FECHA SALIDA';
            if (fechaSalidaInput && fechaRegresoInput) {
                fechaRegresoInput.min = fechaSalidaInput.value;
                if (!fechaRegresoInput.value || fechaRegresoInput.value < fechaSalidaInput.value) {
                    fechaRegresoInput.value = fechaSalidaInput.value;
                }
            }
        } else {
            if (btnIda) btnIda.classList.add('active');
            if (btnRedondo) btnRedondo.classList.remove('active');
            if (fieldRegreso) fieldRegreso.style.display = 'none';
            if (labelSalida) labelSalida.textContent = this.currentLang === 'en' ? 'DATE' : 'FECHA';
            this.tripDetails.viajeRegreso_id = null;
            this.tripDetails.horaRegreso = null;
            this.tripDetails.precioVuelta = 0;
            this.currentRoundStep = 'ida';
            this.currentSeatStep = 'ida';
            this.selectedSeatsIda = [];
            this.selectedSeatsVuelta = [];
        }
    }

    onFechaSalidaChange() {
        const fechaSalidaInput = document.getElementById('fecha');
        const fechaRegresoInput = document.getElementById('fecha-regreso');
        if (fechaSalidaInput && fechaRegresoInput) {
            fechaRegresoInput.min = fechaSalidaInput.value;
            if (fechaRegresoInput.value && fechaRegresoInput.value < fechaSalidaInput.value) {
                fechaRegresoInput.value = fechaSalidaInput.value;
            }
        }
    }

    switchRoundTripStep(step) {
        this.currentRoundStep = step;
        const tabIda = document.getElementById('step-tab-ida');
        const tabVuelta = document.getElementById('step-tab-vuelta');
        const instrEl = document.getElementById('round-trip-instruction');

        if (step === 'vuelta') {
            if (tabIda) tabIda.classList.remove('active');
            if (tabVuelta) tabVuelta.classList.add('active');
            if (instrEl) instrEl.textContent = this.currentLang === 'en'
                ? 'Select departure time for your RETURN trip:'
                : 'Selecciona el horario para tu viaje de REGRESO:';
        } else {
            if (tabIda) tabIda.classList.add('active');
            if (tabVuelta) tabVuelta.classList.remove('active');
            if (instrEl) instrEl.textContent = this.currentLang === 'en'
                ? 'Select departure time for your OUTBOUND trip:'
                : 'Selecciona el horario para tu viaje de IDA:';
        }
        this.renderResultadosViajes();
    }

    // --- REGISTRO EN BITÁCORA ---
    async registrarBitacora(accion, tablaAfectada, detalles = '') {
        try {
            const rawUserId = localStorage.getItem('usuario_id_activo');
            const uid = rawUserId ? parseInt(rawUserId, 10) : 1;
            const logEntry = {
                usuario_id: isNaN(uid) ? 1 : uid,
                accion: String(accion),
                tabla_afectada: String(tablaAfectada),
                detalles: typeof detalles === 'object' ? JSON.stringify(detalles) : String(detalles),
                fecha_hora: new Date().toISOString()
            };
            const { error } = await supabaseClient.from('bitacora').insert([logEntry]);
            if (error) {
                console.warn("[Bitacora] Aviso al registrar log:", error.message);
            } else {
                console.log("[Bitacora] Registrado:", accion, tablaAfectada);
            }
        } catch (e) {
            console.warn("[Bitacora] Excepción al registrar log:", e);
        }
    }

    // --- GUARDAR SOCIO ---
  async saveSocio() {
     const mode = document.getElementById('socio-mode')?.value; // 'add' o 'edit'
     const idVal = document.getElementById('socio-id')?.value;
     const nombre = (document.getElementById('socio-nombre')?.value || '').trim();
     const apellidoP = (document.getElementById('socio-apellidoP')?.value || '').trim();
     const apellidoM = (document.getElementById('socio-apellidoM')?.value || '').trim();
     const concesiones = parseInt(document.getElementById('socio-concesiones')?.value || 0, 10);
     const participacion = parseFloat(document.getElementById('socio-participacion')?.value || 0);

     if (mode === 'add') {
         if (!nombre) {
             Swal.fire({
                 icon: 'warning',
                 title: this.currentLang === 'en' ? 'Name Required' : 'Nombre requerido',
                 text: this.currentLang === 'en' ? 'Please enter the partner name.' : 'Por favor ingresa el nombre del socio.',
                 confirmButtonColor: '#2B3B70'
             });
             return;
         }

         // --- VALIDACIÓN DE DUPLICADOS EN SOCIOS ---
         const { data: sociosExistentes, error: errCheck } = await supabaseClient
             .from('socios')
             .select('id, nombre, ApellidoP, ApellidoM');

         if (!errCheck && sociosExistentes) {
             const normalizar = (str) => (str || '').trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
             const nNombre = normalizar(nombre);
             const nPaterno = normalizar(apellidoP);
             const nMaterno = normalizar(apellidoM);

             const duplicado = sociosExistentes.find(s => {
                 const sNom = normalizar(s.nombre);
                 const sPat = normalizar(s.ApellidoP);
                 const sMat = normalizar(s.ApellidoM);
                 if (nMaterno && sMat) {
                     return sNom === nNombre && sPat === nPaterno && sMat === nMaterno;
                 }
                 return sNom === nNombre && sPat === nPaterno;
             });

             if (duplicado) {
                 Swal.fire({
                     icon: 'warning',
                     title: this.currentLang === 'en' ? 'Duplicate Partner' : 'Socio ya registrado',
                     text: this.currentLang === 'en'
                         ? `A partner with the name "${nombre} ${apellidoP} ${apellidoM}" (ID: #${duplicado.id}) is already registered. Duplicates are not allowed.`
                         : `Ya existe un socio registrado con el nombre "${nombre} ${apellidoP} ${apellidoM}" (ID: #${duplicado.id}). No se permite registrar a la misma persona dos veces.`,
                     confirmButtonColor: '#2B3B70'
                 });
                 return;
             }
         }

         // Generar ID único numérico automático
         let finalId = parseInt(idVal, 10);
         if (isNaN(finalId) || finalId <= 0) {
             const c1 = this.obtenerCodigoLetra(nombre);
             const c2 = this.obtenerCodigoLetra(apellidoP);
             finalId = parseInt(`1${c1}${c2}${this._socioIdSuffix || Math.floor(100 + Math.random() * 900)}`, 10);
         }

         // Garantizar unicidad de ID en la BD
         let idValido = false;
         let intentos = 0;
         while (!idValido && intentos < 10) {
             intentos++;
             const { data: existeId } = await supabaseClient.from('socios').select('id').eq('id', finalId).limit(1);
             if (!existeId || existeId.length === 0) {
                 idValido = true;
             } else {
                 this._socioIdSuffix = Math.floor(100 + Math.random() * 900);
                 const c1 = this.obtenerCodigoLetra(nombre);
                 const c2 = this.obtenerCodigoLetra(apellidoP);
                 finalId = parseInt(`1${c1}${c2}${this._socioIdSuffix}`, 10);
             }
         }

         const nuevoSocio = {
             id: finalId,
             nombre,
             ApellidoP: apellidoP,
             ApellidoM: apellidoM,
             concesiones,
             participacion
         };

         const { error: errInsert } = await supabaseClient.from('socios').insert([nuevoSocio]);
         if (errInsert) {
             Swal.fire({
                 icon: 'error',
                 title: 'Error',
                 text: "Error al registrar socio: " + errInsert.message,
                 confirmButtonColor: '#2B3B70'
             });
             return;
         }

         Swal.fire({
             icon: 'success',
             title: this.currentLang === 'en' ? 'Partner Registered' : 'Socio Registrado',
             text: this.currentLang === 'en' ? `Partner registered with ID #${finalId}.` : `Socio registrado exitosamente con ID #${finalId}.`,
             confirmButtonColor: '#2B3B70',
             timer: 2000,
             showConfirmButton: false
         });
         await this.registrarBitacora('INSERT', 'socios', `Registro de nuevo socio ID ${finalId}: ${nombre} ${apellidoP}`);

     } else if (mode === 'edit') {
         const id = parseInt(idVal, 10);
         if (isNaN(id)) {
             Swal.fire({
                 icon: 'error',
                 title: 'Error',
                 text: 'ID de socio no válido para actualización.',
                 confirmButtonColor: '#2B3B70'
             });
             return;
         }

         // En modo edición SOLO se actualizan los campos operativos (concesiones y participación)
         const datosActualizables = {
             concesiones,
             participacion
         };

         const { error: errUpdate } = await supabaseClient
             .from('socios')
             .update(datosActualizables)
             .eq('id', id);

         if (errUpdate) {
             console.error("Error al actualizar:", errUpdate);
             Swal.fire({
                 icon: 'error',
                 title: 'Error',
                 text: "Error al actualizar: " + errUpdate.message,
                 confirmButtonColor: '#2B3B70'
             });
             return;
         }

         Swal.fire({
             icon: 'success',
             title: this.currentLang === 'en' ? 'Partner Updated' : 'Socio Actualizado',
             text: this.currentLang === 'en' ? 'Concessions and shares updated successfully.' : 'Concesiones y participación actualizadas exitosamente.',
             confirmButtonColor: '#2B3B70',
             timer: 1800,
             showConfirmButton: false
         });
         await this.registrarBitacora('UPDATE', 'socios', `Actualización de concesiones/participación de socio ID ${id}`);
     }

     this.closeAdminModal('modal-socio');
     this.cargarDatosAdmin();
  }
  async cargarSociosEnSelect() {
     const { data, error } = await supabaseClient.from('socios').select('id, nombre, ApellidoP, ApellidoM');
     const select = document.getElementById('unidad-socio-id');
     
     if (data) {
         select.innerHTML = '<option value="" disabled>Selecciona un socio</option>' + 
                            data.map(s => {
                                let full = s.nombre || '';
                                if (s.ApellidoP) full += ' ' + s.ApellidoP;
                                if (s.ApellidoM) full += ' ' + s.ApellidoM;
                                return `<option value="${s.id}">${full}</option>`;
                            }).join('');
     }
  }

 async openUnidadModal(mode, btn = null) {
    this.openAdminModal('modal-unidad');
    
    // 1. Cargamos socios para el select
    await this.cargarSociosEnSelect();
    
    const modeInput = document.getElementById('unidad-mode');
    const titleEl = document.getElementById('modal-unidad-title');
    
    modeInput.value = mode;

    if (mode === 'add') {
        titleEl.textContent = 'Agregar Unidad';
        document.getElementById('form-unidad').reset();
        const estadoEl = document.getElementById('unidad-estado');
        if (estadoEl) estadoEl.value = 'Activo';
    } else if (mode === 'edit' && btn) {
        titleEl.textContent = 'Editar Unidad';
        
        const row = btn.closest('tr');
        if (row) {
            // Mapeo según: ['numero_eco', 'placa', 'capacidad', 'servicio', 'estado', 'socio_id']
            const eco = row.cells[0].textContent.trim();
            document.getElementById('unidad-eco').value = eco;
            document.getElementById('original-eco').value = eco; // Necesario para el update
            
            document.getElementById('unidad-placa').value = row.cells[1].textContent.trim();
            document.getElementById('unidad-capacidad').value = row.cells[2].textContent.trim();
            document.getElementById('unidad-servicio').value = row.cells[3].textContent.trim();
            
            const rawEstado = row.cells[4].textContent.trim();
            const estadoFinal = (rawEstado.includes('Mantenimiento') || rawEstado.includes('Inactivo')) ? 'En Mantenimiento' : 'Activo';
            document.getElementById('unidad-estado').value = estadoFinal;

            document.getElementById('unidad-socio-id').value = row.cells[5].textContent.trim();
        }
    }
}
 async saveUnidad() {
        console.log("Guardando unidad en Supabase...");
    
    // 1. Obtenemos valores de tus inputs
    const mode = document.getElementById('unidad-mode').value;
    const numero_eco = document.getElementById('unidad-eco').value;
    const placa = document.getElementById('unidad-placa').value;
    const capacidad = parseInt(document.getElementById('unidad-capacidad').value);
    const servicio = document.getElementById('unidad-servicio').value;
    const estado = document.getElementById('unidad-estado').value;
    const socio_id = parseInt(document.getElementById('unidad-socio-id').value);

    // 2. Preparamos el objeto para Supabase
    const datosUnidad = { numero_eco, placa, capacidad, servicio, estado, socio_id };

    try {
        let error;
        if (mode === 'add') {
            // INSERT
            const res = await supabaseClient.from('unidades').insert([datosUnidad]);
            error = res.error;
        } else {
            // UPDATE (si el modo es edit)
            const originalEco = document.getElementById('original-eco').value;
            const res = await supabaseClient
                .from('unidades')
                .update(datosUnidad)
                .eq('numero_eco', originalEco);
            error = res.error;
        }

        if (error) throw error;

        alert(mode === 'add' ? "Unidad agregada con éxito." : "Unidad actualizada.");
        await this.registrarBitacora(
            mode === 'add' ? 'INSERT' : 'UPDATE',
            'unidades',
            mode === 'add' ? `Registro de nueva unidad Eco ${numero_eco}` : `Actualización de unidad Eco ${numero_eco}`
        );
        
        // Limpiamos y cerramos
        document.getElementById('form-unidad').reset();
        this.closeAdminModal('modal-unidad');
        
        // Aquí podrías llamar a tu función que refresca la tabla de unidades si la tienes
        // this.loadUnidades(); 
        this.cargarDatosAdmin();

    } catch (err) {
        console.error("Error al guardar unidad:", err.message);
        alert("Error: " + err.message);
    }
    }

 

    init() {
        console.log("App iniciada, cargando datos...");
        this.views = document.querySelectorAll('.view');

        // Restaurar viaje_id y selectedSeats desde localStorage si existen
        const viajeIdRespaldo = localStorage.getItem('viaje_id_respaldo');
        if (viajeIdRespaldo) {
            this.tripDetails.viaje_id = parseInt(viajeIdRespaldo, 10);
            console.log("[Init] viaje_id restaurado:", this.tripDetails.viaje_id);
        }

        const asientosRespaldo = localStorage.getItem('asiento_respaldo');
        if (asientosRespaldo) {
            try {
                this.selectedSeats = JSON.parse(asientosRespaldo);
                console.log("[Init] selectedSeats restaurados:", this.selectedSeats);
            } catch (e) {
                console.error("Error al parsear asiento_respaldo en init:", e);
            }
        }

        this.generateSeats();
        this.setupPaymentMethods();

        // Restaurar sesión activa si existe en localStorage
        const activeUserId = localStorage.getItem('usuario_id_activo');
        const activeUserRol = localStorage.getItem('usuario_rol_activo') || 'pasajero';
        if (activeUserId) {
            this.isLoggedIn = true;
            this.isAdmin = (activeUserRol === 'admin');
            this.isCajero = (activeUserRol === 'cajero');
            this.toggleNavForLogin(true);
        } else {
            this.isLoggedIn = false;
            this.isAdmin = false;
            this.isCajero = false;
            this.toggleNavForLogin(false);
        }

        // Convert hero title to text nodes if needed, or handle it specially
        const heroTitle = document.querySelector('.hero-content h1');
        if (heroTitle) heroTitle.setAttribute('data-html-i18n', 'hero-title');

        const savedView = localStorage.getItem('vista_activa_respaldo');
        const safeViews = ['home', 'admin', 'cajero', 'trips', 'perfil', 'ayuda', 'monitoreo', 'rutas', 'destinos'];
        let initialView = 'home';
        if (this.isLoggedIn) {
            if (this.isCajero) {
                initialView = 'cajero';
            } else if (savedView && safeViews.includes(savedView)) {
                initialView = savedView;
            } else if (this.isAdmin) {
                initialView = 'admin';
            }
        }

        this.navigate(initialView);
        this.updatePrices();
        this.setupSequentialRegisterAndButtonGuards();
    }

    setupSequentialRegisterAndButtonGuards() {
        const setHint = (id, msg) => {
            const el = document.getElementById(id);
            if (el) el.textContent = msg || '';
        };

        // 1. Validación secuencial y de estructura en Registro (#register-form)
        const regName = document.getElementById('reg-name');
        const regEmail = document.getElementById('reg-email');
        const regPhone = document.getElementById('reg-phone');
        const regBirth = document.getElementById('reg-birthdate');
        const regPass = document.getElementById('reg-password');
        const btnReg = document.getElementById('btn-register');

        const syncRegisterSequence = () => {
            if (!regName || !regEmail || !regPhone || !regBirth || !regPass || !btnReg) return;

            const nameVal = regName.value.trim();
            const nameOk = /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s]{3,60}$/.test(nameVal);
            setHint('err-reg-name', nameVal && !nameOk ? 'Usa solo letras y espacios (3 a 60 caracteres).' : '');

            regEmail.disabled = !nameOk;
            const emailVal = regEmail.value.trim();
            const emailOk = nameOk && emailVal.length <= 100 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
            setHint('err-reg-email', !nameOk ? 'Completa primero tu nombre completo.' : (emailVal && !emailOk ? 'Ingresa un correo válido de máximo 100 caracteres (ej. correo@ejemplo.com).' : ''));

            regPhone.disabled = !emailOk;
            if (regPhone.value) regPhone.value = regPhone.value.replace(/\D/g, '').slice(0, 10);
            const phoneVal = regPhone.value.trim();
            const phoneOk = emailOk && /^\d{10}$/.test(phoneVal);
            setHint('err-reg-phone', !emailOk ? 'Completa primero tu correo electrónico.' : (phoneVal && !phoneOk ? 'Debe tener exactamente 10 dígitos numéricos.' : ''));

            regBirth.disabled = !phoneOk;
            const birthVal = regBirth.value;
            let birthOk = false;
            let birthMsg = '';
            if (!phoneOk) {
                birthMsg = 'Completa primero tu teléfono de 10 dígitos.';
            } else if (birthVal) {
                const parts = birthVal.split('-');
                const by = parseInt(parts[0], 10);
                const bd = new Date(birthVal + 'T00:00:00');
                const hoy = new Date();
                hoy.setHours(0, 0, 0, 0);
                let edad = hoy.getFullYear() - bd.getFullYear();
                const mDiff = hoy.getMonth() - bd.getMonth();
                if (mDiff < 0 || (mDiff === 0 && hoy.getDate() < bd.getDate())) edad--;
                if (isNaN(bd.getTime()) || by <= 1900 || bd >= hoy) {
                    birthMsg = 'Ingresa una fecha de nacimiento pasada válida (después de 1900).';
                } else if (edad < 12) {
                    birthMsg = 'Debes tener al menos 12 años para registrarte.';
                } else {
                    birthOk = true;
                }
            }
            setHint('err-reg-birthdate', birthMsg);

            regPass.disabled = !birthOk;
            const passVal = regPass.value;
            const passCheck = this.validarContrasenaSegura(passVal);
            const passOk = birthOk && passCheck.valid;
            setHint('err-reg-password', !birthOk ? 'Selecciona primero tu fecha de nacimiento.' : (passVal && !passCheck.valid ? `Falta: ${passCheck.missingEs.join(', ')}.` : ''));

            btnReg.disabled = !(nameOk && emailOk && phoneOk && birthOk && passOk);
        };
        this.syncRegisterSequence = syncRegisterSequence;

        [regName, regEmail, regPhone, regBirth, regPass].forEach(el => {
            if (el) {
                el.addEventListener('input', syncRegisterSequence);
                el.addEventListener('change', syncRegisterSequence);
            }
        });
        syncRegisterSequence();

        // 2. Habilitar botones únicamente cuando todos los campos obligatorios estén llenos
        const bindGuard = (inputs, btnOrFn) => {
            const sync = () => {
                const btn = typeof btnOrFn === 'function' ? btnOrFn() : btnOrFn;
                if (!btn) return;
                const allFilled = inputs.every(el => {
                    if (!el) return true;
                    return (el.value || '').trim() !== '';
                });
                btn.disabled = !allFilled;
            };
            inputs.forEach(el => {
                if (el) {
                    el.addEventListener('input', sync);
                    el.addEventListener('change', sync);
                }
            });
            sync();
            return sync;
        };

        // Login
        bindGuard(
            [document.getElementById('login-email'), document.getElementById('login-password')],
            () => document.getElementById('btn-login')
        );

        // Recuperar contraseña paso 1 y paso 2
        bindGuard(
            [document.getElementById('recover-email')],
            () => document.getElementById('btn-recover-send')
        );
        bindGuard(
            [document.getElementById('recover-code'), document.getElementById('recover-new-password'), document.getElementById('recover-confirm-password')],
            () => document.getElementById('btn-recover-confirm')
        );

        // Mi Perfil
        bindGuard(
            [document.getElementById('perfil-nombre'), document.getElementById('perfil-fecha-nacimiento')],
            () => document.querySelector('#perfil-view button[type="submit"]')
        );

        // Ayuda / Quejas
        bindGuard(
            [document.getElementById('queja-descripcion')],
            () => document.querySelector('#ayuda-view .btn-primary')
        );

        // Taquilla (Cajero)
        const syncTaquillaBtn = () => {
            const btn = document.getElementById('btn-cobrar-taquilla');
            if (!btn) return;
            const viaje = document.getElementById('taquilla-viaje-select')?.value || '';
            const asiento = document.getElementById('taquilla-asiento-select')?.value || '';
            const nom = (document.getElementById('taquilla-pasajero-nombre')?.value || '').trim();
            const apP = (document.getElementById('taquilla-pasajero-apP')?.value || '').trim();
            btn.disabled = !(viaje && asiento && asiento !== '-' && nom && apP);
        };
        this.syncTaquillaBtn = syncTaquillaBtn;
        ['taquilla-viaje-select', 'taquilla-asiento-select', 'taquilla-pasajero-nombre', 'taquilla-pasajero-apP', 'taquilla-pasajero-apM', 'taquilla-pasajero-tel', 'taquilla-pasajero-email']
            .forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.addEventListener('input', () => {
                        if (id === 'taquilla-pasajero-tel') el.value = el.value.replace(/\D/g, '').slice(0, 10);
                        syncTaquillaBtn();
                    });
                    el.addEventListener('change', syncTaquillaBtn);
                }
            });
        syncTaquillaBtn();

        // Checkout (Tarjeta vs Efectivo)
        const syncCheckoutBtn = () => {
            const btn = document.getElementById('btn-confirm-payment');
            if (!btn) return;
            const radios = document.querySelectorAll('input[name="payment"]');
            const esEfectivo = radios.length >= 2 && radios[1].checked;
            if (esEfectivo) {
                btn.disabled = false;
                return;
            }
            const cNum = (document.getElementById('card-number')?.value || '').replace(/\D/g, '');
            const cExp = (document.getElementById('card-expiry')?.value || '').trim();
            const cCvc = (document.getElementById('card-cvc')?.value || '').replace(/\D/g, '');
            btn.disabled = !(cNum.length === 16 && cExp.length === 5 && cCvc.length >= 3);
        };
        this.syncCheckoutBtn = syncCheckoutBtn;
        ['card-number', 'card-expiry', 'card-cvc'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('input', syncCheckoutBtn);
        });
        document.querySelectorAll('input[name="payment"]').forEach(r => r.addEventListener('change', syncCheckoutBtn));
        document.querySelectorAll('.payment-option').forEach(opt => opt.addEventListener('click', () => setTimeout(syncCheckoutBtn, 20)));
        syncCheckoutBtn();

        // Modales Admin (habilitar submit cuando todos los [required] estén llenos)
        ['form-socio', 'form-unidad', 'form-viaje', 'form-usuario', 'form-conductor'].forEach(formId => {
            const form = document.getElementById(formId);
            if (!form) return;
            const syncForm = () => {
                const submitBtn = form.querySelector('button[type="submit"]');
                if (!submitBtn) return;
                const reqs = Array.from(form.querySelectorAll('[required]'));
                const ok = reqs.every(el => (el.value || '').trim() !== '');
                submitBtn.disabled = !ok;
            };
            form.addEventListener('input', syncForm);
            form.addEventListener('change', syncForm);
            syncForm();
        });
    }
    navigate(viewId, data = null) {
    console.log("Navegando a:", viewId);

    // 1. Validaciones de Acceso
    if (viewId === 'admin' && !this.isAdmin) {
        Swal.fire({
            icon: 'warning',
            title: this.currentLang === 'en' ? 'Restricted Access' : 'Acceso Restringido',
            text: this.currentLang === 'en' ? 'Restricted access: Only administrative staff.' : 'Acceso restringido: Solo personal administrativo.',
            confirmButtonColor: '#2B3B70',
            confirmButtonText: 'Aceptar'
        });
        this.navigate('login');
        return;
    }
    if (viewId === 'cajero' && !this.isCajero) {
        Swal.fire({
            icon: 'warning',
            title: this.currentLang === 'en' ? 'Restricted Access' : 'Acceso Restringido',
            text: this.currentLang === 'en' ? 'Restricted access: Cashiers only.' : 'Acceso restringido: Solo cajeros.',
            confirmButtonColor: '#2B3B70',
            confirmButtonText: 'Aceptar'
        });
        this.navigate('login');
        return;
    }
    if (this.isCajero && viewId !== 'cajero' && viewId !== 'login') {
        this.navigate('cajero');
        return;
    }
    if (viewId === 'trips' && !this.isLoggedIn) {
        Swal.fire({
            icon: 'info',
            title: this.currentLang === 'en' ? 'Login Required' : 'Iniciar Sesión',
            text: this.currentLang === 'en' ? 'Please log in to view your trips.' : 'Por favor inicie sesión para ver sus viajes.',
            confirmButtonColor: '#2B3B70',
            confirmButtonText: 'Aceptar'
        });
        this.navigate('login');
        return;
    }

    // Guardar vista segura actual para mantenerla al recargar la página
    const safeSaveViews = ['home', 'admin', 'cajero', 'trips', 'perfil', 'ayuda', 'monitoreo', 'rutas', 'destinos'];
    if (safeSaveViews.includes(viewId)) {
        localStorage.setItem('vista_activa_respaldo', viewId);
    }

    // 2. Lógica específica de carga antes de mostrar la vista
    if (viewId === 'admin') {
        this.cargarDatosAdmin(); // Ahora sí se llamará correctamente
    }
    if (viewId === 'cajero') {
        this.cargarDatosCajero();
    }
    if (viewId === 'ayuda') {
        this.cargarAyudaView();
    }
    if (viewId === 'monitoreo') {
        this.initMonitoreo();
    }
    
    if (viewId === 'results') {
        const pasEl = document.getElementById('pasajeros');
        if (pasEl) {
            let val = parseInt(pasEl.value, 10);
            this.tripDetails.pasajeros = (!isNaN(val) && val > 0) ? val : 1;
        }
    }

    if (data && viewId === 'seats') {
        if (data.step === 'vuelta') {
            this.tripDetails.horaRegreso = data.time || this.tripDetails.horaRegreso;
            this.tripDetails.precioVuelta = data.price || this.tripDetails.precioVuelta;
            this.currentSeatStep = 'vuelta';
            this.selectedSeats = (this.selectedSeatsVuelta && this.selectedSeatsVuelta.length > 0) ? [...this.selectedSeatsVuelta] : [];
        } else {
            this.tripDetails.time = data.time || this.tripDetails.time;
            this.tripDetails.basePrice = data.price || this.tripDetails.basePrice;
            this.currentSeatStep = 'ida';
            this.selectedSeats = (this.selectedSeatsIda && this.selectedSeatsIda.length > 0) ? [...this.selectedSeatsIda] : [];
        }
        this.compraGuardada = false;
        this.updateSeatSummary();
    }

    // 3. Cambio de vista en el DOM
    this.views.forEach(view => {
        view.classList.remove('active');
    });

    const targetView = document.getElementById(`${viewId}-view`);
    if (targetView) {
        targetView.classList.add('active');
        this.currentView = viewId;
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // 4. Inicialización de componentes según vista
        if (viewId === 'checkout') this.setupCheckout(); 
        else if (viewId === 'confirmation') this.setupConfirmation();
        else if (viewId === 'passenger-info') this.setupPassengerForms();
        //else if (viewId === 'trips') this.renderTrips();
        else if (viewId === 'results') this.renderResultadosViajes();
        else if (viewId === 'perfil') this.cargarPerfil();
        else if (viewId === 'trips') {
            // cargarMisViajes es async y llama renderTrips() internamente al terminar
            this.cargarMisViajes();
        }
    }
 }
    /*navigate(viewId, data = null) {
        if (viewId === 'admin' && !this.isAdmin) {
            alert(this.currentLang === 'en' ? 'Restricted access: Only authorized administrative personnel can access this section.' : 'Acceso restringido: Solo el personal administrativo autorizado puede acceder a esta sección.');
            this.navigate('login');
            return;
        }
        if (viewId === 'trips' && !this.isLoggedIn) {
            alert(this.currentLang === 'en' ? 'Please log in to view your trips.' : 'Por favor inicie sesión para ver sus viajes.');
            this.navigate('login');
            return;
        }

        if (viewId === 'results') {
            const pasEl = document.getElementById('pasajeros');
            if (pasEl) {
                let val = parseInt(pasEl.value, 10);
                this.tripDetails.pasajeros = (!isNaN(val) && val > 0) ? val : 1;
            }
        }

        if (data) {
            if (viewId === 'seats') {
                this.tripDetails.time = data.time;
                this.tripDetails.basePrice = data.price;
                this.selectedSeats = [];
                document.querySelectorAll('.seat.selected').forEach(el => el.classList.remove('selected'));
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
            else if (viewId === 'passenger-info') this.setupPassengerForms();
            else if (viewId === 'trips') this.renderTrips();
            else if (viewId === 'results') this.renderResultadosViajes();
        }
    }*/

    /*generateSeats() {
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
    }*/
   async cargarDatosParaEdicion(tabla, id, mapeoCampos) {
    // 1. Traer datos
    const { data, error } = await supabaseClient
        .from(tabla)
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error("Error al cargar datos:", error);
        return;
    }

    // 2. Rellenar los inputs de forma segura
    // mapeoCampos será un objeto: { 'nombre_columna_db': 'id_input_html' }
    // Ejemplo: { 'nombre': 'socio-nombre', 'concesiones': 'socio-concesiones' }
    
    Object.keys(mapeoCampos).forEach(columnaDb => {
        const inputId = mapeoCampos[columnaDb];
        const input = document.getElementById(inputId);
        if (input && data[columnaDb] !== undefined) {
            input.value = data[columnaDb];
        }
    });
 }
  async generateSeats() {
      const grid = document.getElementById('seats-grid');
      if (!grid) return;
      grid.innerHTML = '';

      // SOPORTE DE RESPALDO DE VIAJE Y ASIENTOS: 
      // Si viaje_id o selectedSeats no están en memoria (ej. por refresco de página),
      // los recuperamos del almacenamiento local de forma transparente para asegurar que
      // la validación de ocupación en tiempo real y la selección de asientos se mantengan alineadas.
      const isVuelta = this.tripDetails.tipoViaje === 'redondo' && this.currentSeatStep === 'vuelta';
      let viajeId = isVuelta ? this.tripDetails.viajeRegreso_id : this.tripDetails.viaje_id;
      if (!viajeId) {
          const respaldoId = isVuelta ? localStorage.getItem('viaje_regreso_id_respaldo') : localStorage.getItem('viaje_id_respaldo');
          if (respaldoId) {
              viajeId = parseInt(respaldoId, 10);
              if (isVuelta) this.tripDetails.viajeRegreso_id = viajeId;
              else this.tripDetails.viaje_id = viajeId;
              console.log(`[Seats Grid] viajeId (${isVuelta ? 'vuelta' : 'ida'}) recuperado de localStorage:`, viajeId);
          }
      }

      if (!this.selectedSeats || this.selectedSeats.length === 0) {
          const respKey = isVuelta ? 'asientos_vuelta_respaldo' : 'asientos_ida_respaldo';
          const respaldoAsientos = localStorage.getItem(respKey) || (!isVuelta ? localStorage.getItem('asiento_respaldo') : null);
          if (respaldoAsientos) {
              try {
                  this.selectedSeats = JSON.parse(respaldoAsientos);
                  console.log("[Seats Grid] selectedSeats recuperados de localStorage:", this.selectedSeats);
              } catch (e) {
                  console.error("Error al parsear asiento_respaldo:", e);
              }
          }
      }

      let asientosOcupados = [];
      let viajeCapacity = 40; // Default fallback

      console.log(`[Seats Grid] Iniciando generación de asientos para viaje ID: ${viajeId}`);

      if (viajeId) {
          try {
              let asientosRes = { data: [] };
              try {
                  asientosRes = await supabaseClient.from('asientos').select('numero_asiento, estado').eq('viaje_id', viajeId);
              } catch (eAs) {
                  console.warn("[Seats Grid] Consulta tabla asientos:", eAs);
              }

              const [boletosRes, viajeRes] = await Promise.all([
                  supabaseClient.from('boletos').select('asiento, estado').eq('viaje_id', viajeId),
                  supabaseClient.from('viajes').select('unidad_id, capacidad').eq('id', viajeId).maybeSingle()
              ]);

              const ocupadosSet = new Set();
              if (boletosRes.data && Array.isArray(boletosRes.data)) {
                  boletosRes.data
                      .filter(b => b.estado !== 'Cancelado')
                      .forEach(b => { if (b.asiento) ocupadosSet.add(parseInt(b.asiento, 10)); });
              }
              if (asientosRes && asientosRes.data && Array.isArray(asientosRes.data)) {
                  asientosRes.data
                      .filter(a => a.estado === 'Ocupado')
                      .forEach(a => { if (a.numero_asiento) ocupadosSet.add(parseInt(a.numero_asiento, 10)); });
              }
              if (boletosRes.error) {
                  console.error("[Seats Grid] Error al traer asientos ocupados:", boletosRes.error.message);
              } else {
                  asientosOcupados = Array.from(ocupadosSet);
              }
                  console.log("[Seats Grid] Asientos ocupados reales en este viaje:", asientosOcupados);

              if (viajeRes.error) {
                  console.error("[Seats Grid] Error al traer información del viaje:", viajeRes.error.message);
              }

              if (viajeRes.data) {
                  console.log("[Seats Grid] Datos del viaje recuperados:", viajeRes.data);
                  
                  // Intentamos consultar la capacidad real de la unidad asignada
                  if (viajeRes.data.unidad_id) {
                      try {
                          const { data: unidadRes, error: unidadErr } = await supabaseClient
                              .from('unidades')
                              .select('capacidad')
                              .eq('id', viajeRes.data.unidad_id)
                              .maybeSingle();
                              
                          if (unidadErr) {
                              console.error("[Seats Grid] Error al traer unidad:", unidadErr.message);
                          }
                          
                          if (unidadRes && unidadRes.capacidad !== undefined && unidadRes.capacidad !== null) {
                              viajeCapacity = parseInt(unidadRes.capacidad, 10);
                              console.log(`[Seats Grid] Capacidad de la unidad (${viajeRes.data.unidad_id}) recuperada de la tabla unidades: ${viajeCapacity}`);
                          } else if (viajeRes.data.capacidad !== undefined && viajeRes.data.capacidad !== null) {
                              viajeCapacity = parseInt(viajeRes.data.capacidad, 10);
                              console.log(`[Seats Grid] Usando capacidad del viaje como respaldo: ${viajeCapacity}`);
                          }
                      } catch (e) {
                          console.error("[Seats Grid] Excepción al consultar capacidad de unidad:", e);
                          if (viajeRes.data.capacidad !== undefined && viajeRes.data.capacidad !== null) {
                              viajeCapacity = parseInt(viajeRes.data.capacidad, 10);
                          }
                      }
                  } else if (viajeRes.data.capacidad !== undefined && viajeRes.data.capacidad !== null) {
                      viajeCapacity = parseInt(viajeRes.data.capacidad, 10);
                      console.log(`[Seats Grid] No hay unidad_id, usando capacidad del viaje: ${viajeCapacity}`);
                  }
              }
          } catch (err) {
              console.error("[Seats Grid] Error crítico en generateSeats:", err);
          }
      }

      // Asegurarse de que viajeCapacity sea un número válido y mayor que 0
      if (isNaN(viajeCapacity) || viajeCapacity <= 0) {
          viajeCapacity = 40;
      }

      // Limpiar cualquier asiento seleccionado que ahora figure como ocupado en BD
      if (this.selectedSeats && this.selectedSeats.length > 0 && asientosOcupados.length > 0) {
          const occSet = new Set(asientosOcupados.map(Number));
          this.selectedSeats = this.selectedSeats.filter(s => !occSet.has(Number(s)));
      }

      // Limpiar el grid justo antes de renderizar (evita duplicados por llamadas async concurrentes)
      grid.innerHTML = '';

      console.log(`[Seats Grid] Renderizando un total de ${viajeCapacity} asientos.`);
      const totalSeats = viajeCapacity;
     const totalRows = Math.ceil(totalSeats / 4);
     let seatNum = 1;

     for (let row = 0; row < totalRows; row++) {
         // Lado izquierdo del pasillo (2 asientos)
         for (let i = 0; i < 2; i++) {
             if (seatNum <= totalSeats) {
                 grid.appendChild(this.createSeatElement(seatNum++, asientosOcupados));
             } else {
                 const spacer = document.createElement('div');
                 spacer.className = 'seat spacer';
                 spacer.style.visibility = 'hidden';
                 grid.appendChild(spacer);
             }
         }
         // Pasillo
         const aisle = document.createElement('div');
         aisle.className = 'aisle';
         grid.appendChild(aisle);
         // Lado derecho del pasillo (2 asientos)
         for (let i = 0; i < 2; i++) {
             if (seatNum <= totalSeats) {
                 grid.appendChild(this.createSeatElement(seatNum++, asientosOcupados));
             } else {
                 const spacer = document.createElement('div');
                 spacer.className = 'seat spacer';
                 spacer.style.visibility = 'hidden';
                 grid.appendChild(spacer);
             }
         }
     }
     this.updateSeatSummary();
  }

 createSeatElement(number, asientosOcupados) {
    const seat = document.createElement('div');
    seat.className = 'seat';
    seat.textContent = number;

    // 1. Control Real de Supabase: Si el número de asiento ya está registrado en la BD, lo bloqueamos
    if (asientosOcupados && asientosOcupados.includes(number)) {
        seat.classList.add('occupied');
    } 
    // 2. Si está libre, le damos el comportamiento de tu método original
    else {
        seat.classList.add('available');
        
        // Si el asiento ya estaba seleccionado previamente por el usuario, lo marcamos como seleccionado
        if (this.selectedSeats && this.selectedSeats.map(Number).includes(Number(number))) {
            seat.classList.add('selected');
        }
        
        // Usamos tu función flecha que amarra de forma indestructible el 'number' al hacer click
        seat.onclick = () => this.selectSeat(seat, number);
    }

    return seat;
 }

   /* createSeatElement(number) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.textContent = number;
        if (Math.random() < 0.3) seat.classList.add('occupied');
        else {
            seat.classList.add('available');
            seat.onclick = () => this.selectSeat(seat, number);
        }
        return seat;
    }*/
 async seleccionarViajeReal(viajeId, hora, precio) {
    let idFinal = viajeId;

    if (!idFinal || idFinal === 'undefined' || typeof idFinal === 'object') {
        idFinal = localStorage.getItem('viaje_id_respaldo');
    }

    const isRedondo = this.tripDetails.tipoViaje === 'redondo';
    const listaActual = (isRedondo && this.currentRoundStep === 'vuelta')
        ? (this.viajesEncontradosVuelta || [])
        : (this.viajesEncontradosIda || this.viajesEncontrados || []);

    if (idFinal) {
        const viaje = listaActual.find(v => v.id === parseInt(idFinal, 10));
        if (viaje) {
            let haPasadoHora = false;
            if (viaje.fecha_salida && viaje.hora_salida) {
                const [yyyy, mm, dd] = viaje.fecha_salida.split('-');
                const [hour, min] = viaje.hora_salida.split(':');
                const tripDate = new Date(parseInt(yyyy, 10), parseInt(mm, 10) - 1, parseInt(dd, 10), parseInt(hour, 10), parseInt(min, 10), 0);
                haPasadoHora = tripDate < new Date();
            }
            
            const esNoDisponible = viaje.estado === 'No Disponible' || viaje.estado === 'Agotado' || viaje.capacidad <= 0 || haPasadoHora;
            if (esNoDisponible) {
                alert(this.currentLang === 'en' ? 'This trip is no longer available.' : 'Este viaje ya no se encuentra disponible.');
                return;
            }
        }
    }

    // PASO 1 EN VIAJE REDONDO: Selección de Ida (directo a elegir asientos de Ida)
    if (isRedondo && this.currentRoundStep === 'ida') {
        this.tripDetails.time = hora;
        this.tripDetails.basePrice = precio || 450;
        this.tripDetails.viaje_id = idFinal ? parseInt(idFinal, 10) : null;
        if (idFinal) localStorage.setItem('viaje_id_respaldo', idFinal);
        this.currentSeatStep = 'ida';
        this.selectedSeats = (this.selectedSeatsIda && this.selectedSeatsIda.length > 0) ? [...this.selectedSeatsIda] : [];

        try {
            await this.generateSeats();
        } catch (e) {
            console.error("Error al generar asientos de ida:", e);
        }

        this.navigate('seats', { time: hora, price: precio, step: 'ida' });
        return;
    }

    // PASO 2 EN VIAJE REDONDO: Selección de Regreso (directo a elegir asientos de Regreso)
    if (isRedondo && this.currentRoundStep === 'vuelta') {
        this.tripDetails.horaRegreso = hora;
        this.tripDetails.precioVuelta = precio || 450;
        this.tripDetails.viajeRegreso_id = idFinal ? parseInt(idFinal, 10) : null;
        if (idFinal) localStorage.setItem('viaje_regreso_id_respaldo', idFinal);
        this.currentSeatStep = 'vuelta';
        this.selectedSeats = (this.selectedSeatsVuelta && this.selectedSeatsVuelta.length > 0) ? [...this.selectedSeatsVuelta] : [];

        try {
            await this.generateSeats();
        } catch (e) {
            console.error("Error al generar asientos de regreso:", e);
        }

        this.navigate('seats', { time: hora, price: precio, step: 'vuelta' });
        return;
    }

    // Viaje de solo ida tradicional
    const prevViajeId = localStorage.getItem('viaje_id_respaldo');
    if (idFinal && prevViajeId && String(prevViajeId) !== String(idFinal)) {
        localStorage.removeItem('asiento_respaldo');
        localStorage.removeItem('asientos_ida_respaldo');
        this.selectedSeatsIda = [];
    }
    this.tripDetails.time = hora;
    this.tripDetails.basePrice = precio || 450;
    this.tripDetails.viaje_id = idFinal ? parseInt(idFinal, 10) : null;
    if (idFinal) localStorage.setItem('viaje_id_respaldo', idFinal);
    this.currentSeatStep = 'ida';
    this.selectedSeats = (this.selectedSeatsIda && this.selectedSeatsIda.length > 0) ? [...this.selectedSeatsIda] : [];

    try {
        await this.generateSeats();
    } catch (e) {
        console.error("Error al generar asientos:", e);
    }

    this.navigate('seats', { time: hora, price: precio, step: 'ida' });
 }

 updateSeatsCount() {
    if (!this.selectedSeats) {
        this.selectedSeats = [];
    }

    console.log("Sincronizando asientos con la pantalla... Asientos seleccionados:", this.selectedSeats);

    // 1. FORZAMOS A LA INTERFAZ: Nos aseguramos de que la sección de asientos esté visible primero
    if (typeof this.showSection === 'function') {
        // Si tu función de cambiar de pantalla se llama diferente (ej: switchSection), cámbialo aquí
        this.showSection('seats'); 
    }

    // 2. EL TRUCO DEL RELOJ: Le damos 50 milisegundos al navegador para que dibuje el HTML en la pantalla
    setTimeout(() => {
        // Ahora sí, buscamos los elementos cuando ya están bien despiertos y visibles
        const listEl = document.getElementById('selected-seats'); 
        const priceEl = document.getElementById('total-price');    

        // Buscamos el botón por su ID del JSP o por sus clases
        let nextBtn = document.getElementById('next-to-checkout') || 
                      document.getElementById('btn-next-seats') || 
                      document.querySelector('.btn-primary.w-100');

        // Plan de respaldo extremo por texto si sigue escondido
        if (!nextBtn) {
            const todosLosBotones = document.querySelectorAll('button');
            for (let boton of todosLosBotones) {
                if (boton.textContent.includes('Continuar') || boton.textContent.includes('Checkout') || boton.textContent.includes('Pago')) {
                    nextBtn = boton;
                    break;
                }
            }
        }

        // --- ACTUALIZAMOS LOS VALORES EN LA INTERFAZ ---

        // Actualizamos la lista de asientos (ej: "2")
        if (listEl) {
            listEl.textContent = this.selectedSeats.length > 0 
                ? this.selectedSeats.join(', ') 
                : (this.currentLang === 'en' ? 'None' : 'Ninguno');
        }

        // Calculamos y actualizamos el precio total
        if (priceEl) {
            // Buscamos el precio base. Si se llama diferente en tu tripDetails, cámbialo aquí (ej: precio)
            const basePrice = parseFloat(this.tripDetails.precio) || parseFloat(this.tripDetails.basePrice) || 0;
            const total = this.selectedSeats.length * basePrice;
            
            if (typeof this.formatCurrency === 'function') {
                priceEl.textContent = this.formatCurrency(total);
            } else {
                priceEl.textContent = `$${total.toFixed(2)} MXN`;
            }
        }

        // --- CONTROL DEL ACCESO (DESBLOQUEO) ---
        if (nextBtn) {
            // Si seleccionó al menos 1 asiento, se enciende el botón (disabled = false)
            nextBtn.disabled = this.selectedSeats.length === 0;
            console.log(`¡BOTÓN DETECTADO CON ÉXITO! Estado disabled: ${nextBtn.disabled}`);
        } else {
            console.error("Definitivamente el botón no está cargado en el DOM todavía.");
        }
    }, 50); // Fin del retraso de 50 milisegundos
 }
    updateSeatSummary() {
        const seatNumEl = document.getElementById('seat-number');
        const btnContinue = document.getElementById('btn-continue-checkout');
        const maxSeats = parseInt(this.tripDetails.pasajeros, 10) || 1;
        const en = this.currentLang === 'en';
        const isRedondo = this.tripDetails.tipoViaje === 'redondo';
        const isVuelta = isRedondo && this.currentSeatStep === 'vuelta';

        // Actualizar título y subtítulo en seats-view
        const titleEl = document.getElementById('seats-view-title');
        const subtitleEl = document.getElementById('seats-view-subtitle');

        if (titleEl) {
            if (isVuelta) {
                titleEl.textContent = en ? 'Select Return Seat(s)' : 'Selecciona tu Asiento de Regreso';
            } else if (isRedondo) {
                titleEl.textContent = en ? 'Select Outbound Seat(s)' : 'Selecciona tu Asiento de Ida';
            } else {
                titleEl.textContent = en ? 'Select your Seat(s)' : 'Selecciona tu Asiento';
            }
        }

        if (subtitleEl) {
            if (isVuelta) {
                const fechaVueltaFormat = this.tripDetails.fechaRegreso ? this.formatTripDate(this.tripDetails.fechaRegreso, this.currentLang) : '';
                const horaVuelta = this.tripDetails.horaRegreso ? this.tripDetails.horaRegreso.slice(0, 5) : '';
                subtitleEl.textContent = `${this.tripDetails.destino} ${this.tripDetails.origen} | ${fechaVueltaFormat} | Salida: ${horaVuelta} hrs`;
            } else {
                const fechaIdaFormat = this.tripDetails.fecha ? this.formatTripDate(this.tripDetails.fecha, this.currentLang) : '';
                const horaIda = this.tripDetails.time ? this.tripDetails.time.slice(0, 5) : '';
                subtitleEl.textContent = `${this.tripDetails.origen} ${this.tripDetails.destino} | ${fechaIdaFormat} | Salida: ${horaIda} hrs`;
            }
        }

        // Actualizar texto del botón de continuación
        if (btnContinue) {
            if (isRedondo && !isVuelta) {
                btnContinue.textContent = en ? 'Continue to Return Selection ' : 'Continuar a Selección de Regreso ';
            } else {
                btnContinue.textContent = en ? 'Continue to Passenger Info ' : 'Continuar con Pasajeros ';
            }
        }
        
        if (this.selectedSeats.length > 0) {
            if (seatNumEl) seatNumEl.textContent = this.selectedSeats.join(', ');
            if (this.selectedSeats.length === maxSeats) {
                if (btnContinue) btnContinue.removeAttribute('disabled');
            } else {
                if (btnContinue) btnContinue.setAttribute('disabled', 'true');
            }
        } else {
            if (seatNumEl) seatNumEl.textContent = '-';
            if (btnContinue) btnContinue.setAttribute('disabled', 'true');
        }
    }

    continuarDesdeAsientos() {
        const maxSeats = parseInt(this.tripDetails.pasajeros, 10) || 1;
        if (!this.selectedSeats || this.selectedSeats.length !== maxSeats) {
            Swal.fire({
                icon: 'warning',
                title: this.currentLang === 'en' ? 'Incomplete Selection' : 'Selección Incompleta',
                text: this.currentLang === 'en' 
                    ? `Please select all ${maxSeats} seat(s) before continuing.` 
                    : `Por favor selecciona los ${maxSeats} asiento(s) requeridos antes de continuar.`,
                confirmButtonColor: '#2B3B70'
            });
            return;
        }

        const isRedondo = this.tripDetails.tipoViaje === 'redondo';

        // 1. Si terminó de elegir asientos de Ida en viaje redondo
        if (isRedondo && this.currentSeatStep === 'ida') {
            this.selectedSeatsIda = [...this.selectedSeats];
            localStorage.setItem('asientos_ida_respaldo', JSON.stringify(this.selectedSeatsIda));
            localStorage.setItem('asiento_respaldo', JSON.stringify(this.selectedSeatsIda));

            // Actualizar stepper visual de Ida con hora y asientos
            const checkIda = document.getElementById('step-ida-check');
            const tabIda = document.getElementById('step-tab-ida');
            const textIda = document.getElementById('step-ida-text');
            if (checkIda) checkIda.style.display = 'inline';
            if (tabIda) tabIda.classList.add('completed');
            if (textIda) {
                const horaFmt = this.tripDetails.time ? this.tripDetails.time.slice(0, 5) : '';
                textIda.innerHTML = `${this.tripDetails.origen} ${this.tripDetails.destino} <span style="color:#0f766e;font-weight:700;">(${horaFmt} - Asientos: #${this.selectedSeatsIda.join(', #')})</span>`;
            }

            // Cambiar a la selección de viaje de regreso
            this.switchRoundTripStep('vuelta');
            this.navigate('results');
            return;
        }

        // 2. Si terminó de elegir asientos de Regreso en viaje redondo
        if (isRedondo && this.currentSeatStep === 'vuelta') {
            this.selectedSeatsVuelta = [...this.selectedSeats];
            localStorage.setItem('asientos_vuelta_respaldo', JSON.stringify(this.selectedSeatsVuelta));

            const checkVuelta = document.getElementById('step-vuelta-check');
            const tabVuelta = document.getElementById('step-tab-vuelta');
            const textVuelta = document.getElementById('step-vuelta-text');
            if (checkVuelta) checkVuelta.style.display = 'inline';
            if (tabVuelta) tabVuelta.classList.add('completed');
            if (textVuelta) {
                const horaFmt = this.tripDetails.horaRegreso ? this.tripDetails.horaRegreso.slice(0, 5) : '';
                textVuelta.innerHTML = `${this.tripDetails.destino} ${this.tripDetails.origen} <span style="color:#0f766e;font-weight:700;">(${horaFmt} - Asientos: #${this.selectedSeatsVuelta.join(', #')})</span>`;
            }

            this.navigate('passenger-info');
            return;
        }

        // 3. Viaje sencillo de solo ida
        this.selectedSeatsIda = [...this.selectedSeats];
        localStorage.setItem('asientos_ida_respaldo', JSON.stringify(this.selectedSeatsIda));
        localStorage.setItem('asiento_respaldo', JSON.stringify(this.selectedSeatsIda));
        this.navigate('passenger-info');
    }

    regresarDeAsientos() {
        const isRedondo = this.tripDetails.tipoViaje === 'redondo';
        if (isRedondo && this.currentSeatStep === 'vuelta') {
            this.switchRoundTripStep('vuelta');
            this.navigate('results');
        } else {
            if (isRedondo) this.switchRoundTripStep('ida');
            this.navigate('results');
        }
    }

    setupPaymentMethods() {
        const options = document.querySelectorAll('.payment-option');
        const radios = document.querySelectorAll('input[name="payment"]');
        const syncCardVisibility = () => {
            const cardForm = document.getElementById('card-payment-form') || document.querySelector('.card-form');
            if (!cardForm) return;
            const esEfectivo = radios.length >= 2 && radios[1].checked;
            cardForm.style.display = esEfectivo ? 'none' : 'block';
        };
        this.syncCardVisibility = syncCardVisibility;

        radios.forEach((radio, index) => {
            radio.addEventListener('change', () => {
                options.forEach(opt => opt.classList.remove('active-option'));
                options[index].classList.add('active-option');
                syncCardVisibility();
                if (typeof this.syncCardVisibility === 'function') this.syncCardVisibility();
        if (typeof this.syncCheckoutBtn === 'function') this.syncCheckoutBtn();
        this.updatePaymentButtonText();
            });
        });
        options.forEach((opt, index) => {
            opt.addEventListener('click', (e) => {
                if (e.target.tagName !== 'INPUT' && radios[index] && !radios[index].disabled) {
                    radios[index].checked = true;
                    options.forEach(o => o.classList.remove('active-option'));
                    opt.classList.add('active-option');
                    syncCardVisibility();
                    if (typeof this.syncCardVisibility === 'function') this.syncCardVisibility();
        if (typeof this.syncCheckoutBtn === 'function') this.syncCheckoutBtn();
        this.updatePaymentButtonText();
                }
            });
        });

        // Formateo automático de campos de tarjeta
        const cardNumEl = document.getElementById('card-number');
        if (cardNumEl) {
            cardNumEl.addEventListener('input', (e) => {
                const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
                e.target.value = digits.replace(/(.{4})/g, '$1 ').trim();
            });
        }
        const cardExpEl = document.getElementById('card-expiry');
        if (cardExpEl) {
            cardExpEl.addEventListener('input', (e) => {
                const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                e.target.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
            });
        }
        const cardCvcEl = document.getElementById('card-cvc');
        if (cardCvcEl) {
            cardCvcEl.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
            });
        }

        syncCardVisibility();
        if (typeof this.syncCardVisibility === 'function') this.syncCardVisibility();
        if (typeof this.syncCheckoutBtn === 'function') this.syncCheckoutBtn();
        this.updatePaymentButtonText();
    }

    updatePaymentButtonText() {
        const btn = document.getElementById('btn-confirm-payment') || document.querySelector('#checkout-view .btn-primary');
        if (!btn) return;
        const radios = document.querySelectorAll('input[name="payment"]');
        const esEfectivo = radios.length >= 2 && radios[1].checked;
        const en = this.currentLang === 'en';
        
        if (esEfectivo) {
            btn.innerHTML = en ? 'Confirm' : 'Confirmar';
        } else {
            btn.innerHTML = en ? 'Confirm & Pay' : 'Confirmar y Pagar';
        }
    }

    setupPassengerForms() {
        const container = document.getElementById('passenger-forms-container');
        if (!container) return;
        
        container.innerHTML = '';
        const count = this.tripDetails.pasajeros || 1;
        const en = this.currentLang === 'en';
        const passengerList = this.tripDetails.passengerInfo || [];

        // Obtener correo previo si existe (para aplicar a todos los pasajeros)
        let sharedEmailVal = this.tripDetails.contactoEmail || '';
        if (!sharedEmailVal && passengerList.length > 0 && passengerList[0].email) {
            sharedEmailVal = passengerList[0].email;
        }
        if (!sharedEmailVal && this.currentUser && this.currentUser.email) {
            sharedEmailVal = this.currentUser.email;
        }

        console.log("[Passenger Forms] Re-renderizando formularios para asientos:", this.selectedSeats);
        console.log("[Passenger Forms] Fichas en memoria para auto-rellenar:", passengerList);
        
        // 1. Tarjeta de Correo Compartido (un solo correo aplica para todos los pasajeros)
        const sharedEmailHtml = `
            <div class="shared-contact-card">
                <h4>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                    ${en ? 'Contact Email & Ticket Delivery' : 'Correo de Contacto y Envío de Boletos'}
                </h4>
                <p>${en ? 'This email will be applied to all passengers in this purchase. All tickets and receipts will be sent here.' : 'Este correo se aplicará a todos los pasajeros de esta compra. Aquí se enviarán las confirmaciones y los boletos con código QR.'}</p>
                <div class="input-group-auth">
                    <label for="pass-shared-email">${en ? 'Email Address *' : 'Correo Electrónico *'}</label>
                    <input type="email" id="pass-shared-email" maxlength="100" placeholder="${en ? 'e.g. name@example.com' : 'Ej. correo@ejemplo.com'}" value="${sharedEmailVal}" required autocomplete="email">
                    <span class="field-error-msg" id="err-shared-email" style="display: none;"></span>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', sharedEmailHtml);

        // 2. Tarjetas de datos para cada pasajero
        for (let i = 0; i < count; i++) {
            const num = i + 1;
            const seatNum = this.selectedSeats[i] || 'N/A';
            
            // Buscar si ya tenemos datos guardados para este asiento o índice
            const existingPas = passengerList.find(p => Number(p.seat) === Number(seatNum)) || passengerList[i] || {};
            
            const nameVal = existingPas.name || '';
            const apellidoPVal = existingPas.ApellidoP || '';
            const apellidoMVal = existingPas.ApellidoM || '';
            const phoneVal = existingPas.phone || '';
            const typeVal = existingPas.type || 'Adulto';
            
            const html = `
                <div class="passenger-form-group" style="margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1.5rem;">
                    <h4 style="margin-bottom: 1rem; color: var(--primary); display: flex; align-items: center; justify-content: space-between;">
                        <span>${en ? `Passenger ${num} (Seat #${seatNum})` : `Pasajero ${num} (Asiento #${seatNum})`}</span>
                        <span style="font-size: 12px; color: var(--text-gray); font-weight: normal;">${en ? 'Seat' : 'Asiento'}: #${seatNum}</span>
                    </h4>
                    
                    <div class="input-group-auth">
                        <label for="pass-name-${i}">${en ? 'First Name(s) *' : 'Nombre(s) *'}</label>
                        <input type="text" id="pass-name-${i}" maxlength="40" style="text-transform: capitalize;" placeholder="${en ? 'e.g. John' : 'Ej. Juan Carlos'}" value="${nameVal}" required autocomplete="given-name">
                        <span class="field-error-msg" id="err-name-${i}" style="display: none;"></span>
                    </div>

                    <div class="input-group-auth mt-3">
                        <label for="pass-apellidoP-${i}">${en ? 'Paternal Surname *' : 'Apellido Paterno *'}</label>
                        <input type="text" id="pass-apellidoP-${i}" maxlength="40" style="text-transform: capitalize;" placeholder="${en ? 'e.g. Smith' : 'Ej. Pérez'}" value="${apellidoPVal}" required autocomplete="family-name">
                        <span class="field-error-msg" id="err-apellidoP-${i}" style="display: none;"></span>
                    </div>

                    <div class="input-group-auth mt-3">
                        <label for="pass-apellidoM-${i}">${en ? 'Maternal Surname *' : 'Apellido Materno *'}</label>
                        <input type="text" id="pass-apellidoM-${i}" maxlength="40" style="text-transform: capitalize;" placeholder="${en ? 'e.g. Brown' : 'Ej. Gómez'}" value="${apellidoMVal}" required autocomplete="additional-name">
                        <span class="field-error-msg" id="err-apellidoM-${i}" style="display: none;"></span>
                    </div>

                    <div class="input-group-auth mt-3">
                        <label for="pass-phone-${i}">${en ? 'Phone (10 digits) *' : 'Teléfono de Contacto (10 dígitos) *'}</label>
                        <input type="tel" id="pass-phone-${i}" placeholder="${en ? '10 digits' : '10 dígitos (ej: 9511234567)'}" value="${phoneVal}" maxlength="10" required autocomplete="tel">
                        <span class="field-error-msg" id="err-phone-${i}" style="display: none;"></span>
                    </div>

                    <div class="input-group-auth mt-3">
                        <label for="pass-type-${i}">${en ? 'Passenger Type' : 'Tipo de Pasajero'}</label>
                        <select id="pass-type-${i}" style="width: 100%; padding: 0.8rem; border: 1px solid var(--border); border-radius: 8px; font-family: inherit;" onchange="if(window.app && window.app.currentView === 'checkout') window.app.updateCheckoutPrice()">
                            <option value="Adulto" ${typeVal === 'Adulto' ? 'selected' : ''}>${en ? 'Adult (Regular fare)' : 'Adulto (Tarifa regular)'}</option>
                            <option value="Estudiante" ${typeVal === 'Estudiante' ? 'selected' : ''}>${en ? 'Student (50% off)' : 'Estudiante (50% de descuento)'}</option>
                            <option value="Niño" ${typeVal === 'Niño' ? 'selected' : ''}>${en ? 'Child (Regular fare)' : 'Niño (Tarifa regular)'}</option>
                            <option value="INAPAM" ${typeVal === 'INAPAM' ? 'selected' : ''}>${en ? 'Senior / INAPAM (Regular fare)' : 'Adulto Mayor / INAPAM (Tarifa regular)'}</option>
                        </select>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
        }

        // 3. Activar validaciones en tiempo real
        this.asociarValidacionesPasajeros(count);
    }

    // Capitaliza nombres y apellidos asegurando primera letra mayúscula y el resto minúscula en cada palabra
    formatearNombrePropio(texto) {
        if (!texto || typeof texto !== 'string') return '';
        return texto
            .trim()
            .replace(/\s+/g, ' ')
            .toLowerCase()
            .split(' ')
            .map(palabra => palabra ? palabra.charAt(0).toUpperCase() + palabra.slice(1) : '')
            .join(' ');
    }

    // --- MÉTODOS DE VALIDACIÓN EN TIEMPO REAL ---
    asociarValidacionesPasajeros(count) {
        // Validación del correo compartido
        const sharedEmailEl = document.getElementById('pass-shared-email');
        const errSharedEmailEl = document.getElementById('err-shared-email');
        if (sharedEmailEl) {
            sharedEmailEl.addEventListener('input', () => {
                this.validarCampoEmail(sharedEmailEl, errSharedEmailEl);
            });
            sharedEmailEl.addEventListener('blur', () => {
                this.validarCampoEmail(sharedEmailEl, errSharedEmailEl);
            });
        }

        // Validación en tiempo real para cada pasajero
        for (let i = 0; i < count; i++) {
            const nameEl = document.getElementById(`pass-name-${i}`);
            const errNameEl = document.getElementById(`err-name-${i}`);
            const apPEl = document.getElementById(`pass-apellidoP-${i}`);
            const errApPEl = document.getElementById(`err-apellidoP-${i}`);
            const apMEl = document.getElementById(`pass-apellidoM-${i}`);
            const errApMEl = document.getElementById(`err-apellidoM-${i}`);
            const phoneEl = document.getElementById(`pass-phone-${i}`);
            const errPhoneEl = document.getElementById(`err-phone-${i}`);

            if (nameEl) {
                nameEl.addEventListener('input', () => {
                    this.validarCampoTexto(nameEl, errNameEl, 'nombre', 2);
                });
                nameEl.addEventListener('blur', () => {
                    if (nameEl.value.trim()) {
                        nameEl.value = this.formatearNombrePropio(nameEl.value);
                    }
                    this.validarCampoTexto(nameEl, errNameEl, 'nombre', 2);
                });
            }

            if (apPEl) {
                apPEl.addEventListener('input', () => {
                    this.validarCampoTexto(apPEl, errApPEl, 'apellido paterno', 2);
                });
                apPEl.addEventListener('blur', () => {
                    if (apPEl.value.trim()) {
                        apPEl.value = this.formatearNombrePropio(apPEl.value);
                    }
                    this.validarCampoTexto(apPEl, errApPEl, 'apellido paterno', 2);
                });
            }

            if (apMEl) {
                apMEl.addEventListener('input', () => {
                    this.validarCampoTexto(apMEl, errApMEl, 'apellido materno', 2);
                });
                apMEl.addEventListener('blur', () => {
                    if (apMEl.value.trim()) {
                        apMEl.value = this.formatearNombrePropio(apMEl.value);
                    }
                    this.validarCampoTexto(apMEl, errApMEl, 'apellido materno', 2);
                });
            }

            if (phoneEl) {
                phoneEl.addEventListener('input', () => {
                    this.validarCampoTelefono(phoneEl, errPhoneEl);
                });
                phoneEl.addEventListener('blur', () => {
                    this.validarCampoTelefono(phoneEl, errPhoneEl);
                });
            }
        }
    }

    validarCampoTexto(inputEl, errorEl, nombreCampo, minLongitud = 2) {
        if (!inputEl) return false;
        // Sanitización en tiempo real: remover números y caracteres que no sean letras, acentos o espacios
        inputEl.value = inputEl.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, '');
        const val = inputEl.value.trim();
        const en = this.currentLang === 'en';

        if (!val) {
            this.mostrarErrorCampo(inputEl, errorEl, en ? `The ${nombreCampo} is required.` : `El ${nombreCampo} es obligatorio.`);
            return false;
        }
        if (val.length < minLongitud) {
            this.mostrarErrorCampo(inputEl, errorEl, en ? `Must be at least ${minLongitud} characters.` : `Debe contener al menos ${minLongitud} letras.`);
            return false;
        }
        this.limpiarErrorCampo(inputEl, errorEl);
        return true;
    }

    validarCampoTelefono(inputEl, errorEl) {
        if (!inputEl) return false;
        // Sanitización en tiempo real: no permitir más de 10 dígitos y solo números
        inputEl.value = inputEl.value.replace(/\D/g, '').slice(0, 10);
        const val = inputEl.value;
        const en = this.currentLang === 'en';

        if (!val) {
            this.mostrarErrorCampo(inputEl, errorEl, en ? 'Phone number is required.' : 'El número telefónico es obligatorio.');
            return false;
        }
        if (val.length < 10) {
            this.mostrarErrorCampo(inputEl, errorEl, en 
                ? `Must be exactly 10 digits (missing ${10 - val.length}).` 
                : `Debe contener exactamente 10 dígitos (faltan ${10 - val.length}).`);
            return false;
        }
        this.limpiarErrorCampo(inputEl, errorEl);
        return true;
    }

    validarCampoEmail(inputEl, errorEl) {
        if (!inputEl) return false;
        const val = inputEl.value.trim();
        const en = this.currentLang === 'en';
        const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!val) {
            this.mostrarErrorCampo(inputEl, errorEl, en ? 'Email address is required.' : 'El correo electrónico es obligatorio.');
            return false;
        }
        if (!regexEmail.test(val)) {
            this.mostrarErrorCampo(inputEl, errorEl, en ? 'Please enter a valid email address (e.g. user@email.com).' : 'Ingresa un correo electrónico válido (ejemplo: usuario@correo.com).');
            return false;
        }
        this.limpiarErrorCampo(inputEl, errorEl);
        return true;
    }

    mostrarErrorCampo(inputEl, errorEl, mensaje) {
        if (inputEl) {
            inputEl.classList.add('input-error');
            inputEl.classList.remove('input-success');
        }
        if (errorEl) {
            errorEl.textContent = mensaje;
            errorEl.style.display = 'block';
        }
    }

    limpiarErrorCampo(inputEl, errorEl) {
        if (inputEl) {
            inputEl.classList.remove('input-error');
            inputEl.classList.add('input-success');
        }
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.style.display = 'none';
        }
    }

    /*setupCheckout() {
        document.getElementById('checkout-seat').textContent = this.selectedSeats.join(', ');
        this.updateCheckoutPrice();
    }*/
   setupCheckout() {
    console.log("Ejecutando setupCheckout...");

    // Si las variables de asientos se vaciaron, las rescatamos del guardado seguro
    if (!this.selectedSeatsIda || this.selectedSeatsIda.length === 0) {
        const respIda = localStorage.getItem('asientos_ida_respaldo') || localStorage.getItem('asiento_respaldo');
        if (respIda) {
            try { this.selectedSeatsIda = JSON.parse(respIda); } catch(e){}
        }
    }
    if (!this.selectedSeatsVuelta || this.selectedSeatsVuelta.length === 0) {
        const respVuelta = localStorage.getItem('asientos_vuelta_respaldo');
        if (respVuelta) {
            try { this.selectedSeatsVuelta = JSON.parse(respVuelta); } catch(e){}
        }
    }
    if (!this.selectedSeats || this.selectedSeats.length === 0) {
        this.selectedSeats = this.selectedSeatsIda || [1];
    }

    // Esperamos 60ms para asegurar renderizado en DOM
    setTimeout(() => {
        const en = this.currentLang === 'en';
        const isRedondo = this.tripDetails.tipoViaje === 'redondo' && this.tripDetails.viajeRegreso_id;
        const count = parseInt(this.tripDetails.pasajeros, 10) || 1;

        const seatsIda = (this.selectedSeatsIda && this.selectedSeatsIda.length > 0)
            ? this.selectedSeatsIda
            : (this.selectedSeats || [1]);

        const seatsVuelta = (this.selectedSeatsVuelta && this.selectedSeatsVuelta.length > 0)
            ? this.selectedSeatsVuelta
            : seatsIda;

        const baseIda = parseFloat(this.tripDetails.basePrice) || 450;
        const baseVuelta = parseFloat(this.tripDetails.precioVuelta) || baseIda;

        const fechaSalidaFormat = this.tripDetails.fecha ? this.formatTripDate(this.tripDetails.fecha, this.currentLang) : '';
        const horaSalida = this.tripDetails.time ? this.tripDetails.time.slice(0, 5) : '08:00';

        const fechaRegresoFormat = this.tripDetails.fechaRegreso ? this.formatTripDate(this.tripDetails.fechaRegreso, this.currentLang) : '';
        const horaRegreso = this.tripDetails.horaRegreso ? this.tripDetails.horaRegreso.slice(0, 5) : '08:00';

        const passengerList = (this.tripDetails.passengerInfo && this.tripDetails.passengerInfo.length > 0)
            ? this.tripDetails.passengerInfo
            : Array.from({ length: count }, (_, i) => ({
                name: `${en ? 'Passenger' : 'Pasajero'} ${i + 1}`,
                type: 'Adulto',
                seat: seatsIda[i] || (i + 1),
                seatVuelta: seatsVuelta[i] || (i + 1)
            }));

        const detailsContainer = document.getElementById('checkout-summary-details');
        if (detailsContainer) {
            let breakdownHtml = `
                <!-- TARJETA VIAJE DE IDA -->
                <div style="background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 8px; padding: 12px; margin-bottom: 12px; text-align: left;">
                    <div style="font-weight: 700; color: #2B3B70; font-size: 14px; margin-bottom: 4px; display: flex; align-items: center; justify-content: space-between;">
                        <span>${en ? 'Outbound Trip' : 'Viaje de Ida'}</span>
                        <span style="font-size: 11px; background: #EEF2FF; color: #4338CA; padding: 2px 8px; border-radius: 4px; font-weight: 700;">${count} ${en ? 'ticket(s)' : 'boleto(s)'}</span>
                    </div>
                    <div style="font-size: 13px; color: #1E293B; font-weight: 700; margin-bottom: 4px;">
                        <span id="checkout-ruta">${this.tripDetails.origen || 'Origen'} ${this.tripDetails.destino || 'Destino'}</span>
                    </div>
                    <div style="font-size: 12px; color: #64748B; margin-bottom: 6px;">
                        ${fechaSalidaFormat} | ${en ? 'Departure' : 'Salida'}: <strong>${horaSalida} hrs</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 12px; border-top: 1px dashed #CBD5E1; padding-top: 6px;">
                        <span>${en ? 'Seat(s)' : 'Asiento(s)'}: <strong style="color: #2B3B70;">#<span id="checkout-seat">${seatsIda.join(', #')}</span></strong></span>
                        <span>${en ? 'Fare each' : 'Tarifa unit.'}: <strong>$${baseIda.toFixed(2)}</strong></span>
                    </div>
                </div>
            `;

            if (isRedondo) {
                breakdownHtml += `
                    <!-- TARJETA VIAJE DE REGRESO -->
                    <div style="background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 8px; padding: 12px; margin-bottom: 12px; text-align: left;">
                        <div style="font-weight: 700; color: #166534; font-size: 14px; margin-bottom: 4px; display: flex; align-items: center; justify-content: space-between;">
                            <span>${en ? 'Return Trip' : 'Viaje de Regreso'}</span>
                            <span style="font-size: 11px; background: #DCFCE7; color: #15803D; padding: 2px 8px; border-radius: 4px; font-weight: 700;">${count} ${en ? 'ticket(s)' : 'boleto(s)'}</span>
                        </div>
                        <div style="font-size: 13px; color: #1E293B; font-weight: 700; margin-bottom: 4px;">
                            ${this.tripDetails.destino || 'Destino'} ${this.tripDetails.origen || 'Origen'}
                        </div>
                        <div style="font-size: 12px; color: #64748B; margin-bottom: 6px;">
                            ${fechaRegresoFormat} | ${en ? 'Departure' : 'Salida'}: <strong>${horaRegreso} hrs</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 12px; border-top: 1px dashed #A7F3D0; padding-top: 6px;">
                            <span>${en ? 'Seat(s)' : 'Asiento(s)'}: <strong style="color: #166534;">#${seatsVuelta.join(', #')}</strong></span>
                            <span>${en ? 'Fare each' : 'Tarifa unit.'}: <strong>$${baseVuelta.toFixed(2)}</strong></span>
                        </div>
                    </div>
                `;
            }

            // Desglose del costo de cada boleto por pasajero
            breakdownHtml += `
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 12px; margin-bottom: 6px; text-align: left;">
                    <div style="font-size: 12px; font-weight: 700; color: #475569; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.5px; display: flex; align-items: center; gap: 6px;">
                        <span></span> ${en ? 'Ticket Cost Breakdown per Passenger' : 'Desglose del Costo de Cada Boleto'}
                    </div>
            `;

            passengerList.forEach((p, idx) => {
                const sIda = seatsIda[idx] || (idx + 1);
                const sVuelta = seatsVuelta[idx] || (idx + 1);
                const tipo = p.type || 'Adulto';
                const esEstudiante = ['Estudiante', 'Student'].includes(tipo);
                const precioIda = esEstudiante ? (baseIda * 0.5) : baseIda;
                const precioVuelta = esEstudiante ? (baseVuelta * 0.5) : baseVuelta;
                const totalPasajero = isRedondo ? (precioIda + precioVuelta) : precioIda;
                const badgeDesc = esEstudiante ? ' <span style="background:#DCFCE7; color:#15803D; font-size:10px; padding:1px 6px; border-radius:3px; font-weight:700;">-50% desc.</span>' : '';
                const nombrePas = [p.name, p.ApellidoP, p.ApellidoM].filter(Boolean).join(' ') || `${en ? 'Passenger' : 'Pasajero'} ${idx + 1}`;

                breakdownHtml += `
                    <div style="padding: 8px 0; border-bottom: ${idx < passengerList.length - 1 ? '1px dashed #E2E8F0' : 'none'}; font-size: 12px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; font-weight: 700; color: #1E293B;">
                            <span>${idx + 1}. ${nombrePas}</span>
                            <span style="color: #2B3B70; font-size: 13px;">$${totalPasajero.toFixed(2)} MXN</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; color: #64748B; font-size: 11px; margin-top: 3px;">
                            <span>Tarifa: <strong>${tipo}</strong>${badgeDesc}</span>
                            <span>${isRedondo ? `Ida: $${precioIda.toFixed(2)} + Regreso: $${precioVuelta.toFixed(2)}` : `Boleto: $${precioIda.toFixed(2)}`}</span>
                        </div>
                        <div style="color: #64748B; font-size: 11px; margin-top: 2px;">
                            ${isRedondo 
                                ? `Asiento Ida: <strong style="color:#2B3B70;">#${sIda}</strong> | Asiento Regreso: <strong style="color:#166534;">#${sVuelta}</strong>`
                                : `Asiento: <strong style="color:#2B3B70;">#${sIda}</strong>`
                            }
                        </div>
                    </div>
                `;
            });

            breakdownHtml += `</div>`;
            detailsContainer.innerHTML = breakdownHtml;
        }

        // ENFORZAR PAGO EN EFECTIVO PARA PASAJEROS CON DESCUENTO
        // Solo Estudiante tiene 50% de descuento
        const tieneDescuento = (this.tripDetails.passengerInfo || []).some(p => 
            ['Estudiante', 'Student'].includes(p.type)
        );

        const radios = document.querySelectorAll('input[name="payment"]');
        const options = document.querySelectorAll('.payment-option');

        if (tieneDescuento) {
            console.log("Pasajeros con descuento detectados. Forzando pago en efectivo en taquilla.");
            
            // 1. Forzar selección de Efectivo (índice 1)
            if (radios.length >= 2) {
                radios[0].checked = false;
                radios[0].disabled = true; // Deshabilitar Tarjeta
                radios[1].checked = true;
                radios[1].disabled = false;
            }

            // 2. Ajustar clases de estilos visuales
            if (options.length >= 2) {
                options[0].classList.remove('active-option');
                options[0].style.opacity = '0.5';
                options[0].style.pointerEvents = 'none'; // Evitar clicks
                options[1].classList.add('active-option');
                options[1].style.opacity = '1';
                options[1].style.pointerEvents = 'auto';
            }

            // 3. Agregar un aviso explicativo en la opción de tarjeta
            let notice = document.getElementById('discount-payment-notice');
            if (!notice && options.length > 0) {
                notice = document.createElement('div');
                notice.id = 'discount-payment-notice';
                notice.style.color = '#ef4444';
                notice.style.fontSize = '13.5px';
                notice.style.marginTop = '8px';
                notice.style.fontWeight = '600';
                notice.textContent = en 
                    ? 'Discounted tickets can only be paid in cash at the box office with valid credentials.' 
                    : 'Boletos con descuento solo admiten pago en efectivo en taquilla presentando credencial vigente.';
                options[0].appendChild(notice);
            }
        } else {
            // Habilitar ambas opciones normalmente
            if (radios.length >= 2) {
                radios[0].disabled = false;
            }
            if (options.length >= 2) {
                options[0].style.opacity = '1';
                options[0].style.pointerEvents = 'auto';
            }
            const notice = document.getElementById('discount-payment-notice');
            if (notice) notice.remove();
        }

        if (typeof this.syncCardVisibility === 'function') this.syncCardVisibility();
        if (typeof this.syncCheckoutBtn === 'function') this.syncCheckoutBtn();
        this.updatePaymentButtonText();

        if (typeof this.updateCheckoutPrice === 'function') {
            this.updateCheckoutPrice();
        }
    }, 60);
 }

    updateCheckoutPrice() {
        const count = parseInt(this.tripDetails.pasajeros, 10) || 1;
        let total = 0;
        const baseIda = parseFloat(this.tripDetails.basePrice) || 450;
        const baseVuelta = parseFloat(this.tripDetails.precioVuelta) || baseIda;
        const isRedondo = this.tripDetails.tipoViaje === 'redondo' && this.tripDetails.viajeRegreso_id;
        
        // Calcular total sumando precio de cada pasajero
        if (this.tripDetails.passengerInfo && Array.isArray(this.tripDetails.passengerInfo)) {
            for (let i = 0; i < count; i++) {
                let finalBasePrice = baseIda;
                const pInfo = this.tripDetails.passengerInfo[i];
                if (pInfo && ['Estudiante', 'Student'].includes(pInfo.type)) {
                    finalBasePrice = baseIda * 0.5;
                }
                total += finalBasePrice;

                if (isRedondo) {
                    let finalVPrice = baseVuelta;
                    if (pInfo && ['Estudiante', 'Student'].includes(pInfo.type)) {
                        finalVPrice = baseVuelta * 0.5;
                    }
                    total += finalVPrice;
                }
            }
        } else {
            total = baseIda * count;
            if (isRedondo) {
                total += baseVuelta * count;
            }
        }

        this.tripDetails.precioTotal = total;

        const rate = this.currentCurrency === 'USD' ? 0.0588 : 1;
        const converted = (total * rate).toFixed(2);
        const symbol = '$';

        const priceEl = document.getElementById('checkout-price');
        if (priceEl) {
            priceEl.textContent = `${symbol}${converted} ${this.currentCurrency === 'USD' ? 'USD' : 'MXN'}`;
            priceEl.setAttribute('data-base-price', total);
        }
    }

    async confirmarPago() {
        console.log("Procesando confirmarPago...");
        const en = this.currentLang === 'en';
        const radios = document.querySelectorAll('input[name="payment"]');
        const esEfectivo = radios.length >= 2 && radios[1].checked;

        // Validar datos de tarjeta cuando el pago es con Tarjeta Bancaria
        if (!esEfectivo) {
            const cardNumEl = document.getElementById('card-number');
            const cardExpEl = document.getElementById('card-expiry');
            const cardCvcEl = document.getElementById('card-cvc');

            const cardDigits = (cardNumEl?.value || '').replace(/\D/g, '');
            const expVal = (cardExpEl?.value || '').trim();
            const cvcVal = (cardCvcEl?.value || '').replace(/\D/g, '');

            if (cardDigits.length !== 16 || /^(\d)\1{15}$/.test(cardDigits)) {
                Swal.fire({
                    icon: 'warning',
                    title: en ? 'Invalid Card Number' : 'Número de Tarjeta Inválido',
                    text: en ? 'Please enter a valid 16-digit card number.' : 'Ingresa un número de tarjeta válido de 16 dígitos.',
                    confirmButtonColor: '#2B3B70'
                });
                if (cardNumEl) cardNumEl.focus();
                return;
            }

            const expMatch = expVal.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
            if (!expMatch) {
                Swal.fire({
                    icon: 'warning',
                    title: en ? 'Invalid Expiration Date' : 'Fecha de Vencimiento Inválida',
                    text: en ? 'Use MM/YY format (e.g., 12/28).' : 'Usa el formato MM/AA (ej. 12/28).',
                    confirmButtonColor: '#2B3B70'
                });
                if (cardExpEl) cardExpEl.focus();
                return;
            }

            const expMonth = parseInt(expMatch[1], 10);
            const expYear = 2000 + parseInt(expMatch[2], 10);
            const now = new Date();
            const curYear = now.getFullYear();
            const curMonth = now.getMonth() + 1;
            if (expYear < curYear || (expYear === curYear && expMonth < curMonth)) {
                Swal.fire({
                    icon: 'warning',
                    title: en ? 'Card Expired' : 'Tarjeta Vencida',
                    text: en ? 'The card expiration date cannot be in the past.' : 'La fecha de vencimiento de la tarjeta ya expiró.',
                    confirmButtonColor: '#2B3B70'
                });
                if (cardExpEl) cardExpEl.focus();
                return;
            }

            if (cvcVal.length < 3 || cvcVal.length > 4) {
                Swal.fire({
                    icon: 'warning',
                    title: en ? 'Invalid CVC' : 'CVC Inválido',
                    text: en ? 'Enter a 3 or 4 digit security code (CVC).' : 'Ingresa un código de seguridad (CVC) de 3 o 4 dígitos.',
                    confirmButtonColor: '#2B3B70'
                });
                if (cardCvcEl) cardCvcEl.focus();
                return;
            }
        }

        // 1. Mostrar estado de carga y deshabilitar botón para evitar clics múltiples
        const btn = document.querySelector('#checkout-view .btn-primary');
        let originalHTML = '';
        if (btn) {
            btn.disabled = true;
            originalHTML = btn.innerHTML;
            btn.textContent = this.currentLang === 'en' ? 'Processing...' : 'Procesando...';
        }

        try {
            // 2. Ejecutar la validación y compra en la base de datos PRIMERO
            // Esto realiza el chequeo de duplicados e inserción segura en Supabase
            const éxito = await this.guardarCompraEnBaseDeDatos();
            
            if (éxito) {
                this.compraGuardada = true; // Evitar que setupConfirmation intente comprar de nuevo
                ['card-number', 'card-expiry', 'card-cvc'].forEach(cid => {
                    const el = document.getElementById(cid);
                    if (el) el.value = '';
                });
                // 3. Si todo sale bien, navegar al boleto
                this.navigate('confirmation');
            } else {
                console.log("La compra no tuvo éxito o fue rechazada por duplicado.");
                // Si no tuvo éxito, la propia función guardarCompraEnBaseDeDatos ya alertó al usuario y lo mandó a 'seats'
            }
        } catch (err) {
            console.error("Error al procesar el pago:", err);
            alert(this.currentLang === 'en' 
                ? 'An error occurred during payment. Please try again.' 
                : 'Ocurrió un error al procesar el pago. Por favor intente nuevamente.');
        } finally {
            if (btn) {
                btn.disabled = false;
                if (typeof this.syncCardVisibility === 'function') this.syncCardVisibility();
        if (typeof this.syncCheckoutBtn === 'function') this.syncCheckoutBtn();
        this.updatePaymentButtonText();
            }
        }
    }

    async setupConfirmation() {
        const en = this.currentLang === 'en';
        const esEfectivo = this.tripDetails.esEfectivo;

        // 1. Estado de Pago / Encabezado
        const successTitleEl = document.querySelector('#confirmation-view .success-title');
        const successSubtitleEl = document.querySelector('#confirmation-view .success-subtitle');
        const successIconEl = document.querySelector('#confirmation-view .success-icon');

        if (successTitleEl && successSubtitleEl) {
            if (esEfectivo) {
                successTitleEl.textContent = en ? 'Reservation Successful!' : '¡Reservación Exitosa!';
                successSubtitleEl.textContent = en 
                    ? 'Your trip has been reserved. Please pay at the box office before boarding.' 
                    : 'Tu viaje ha sido reservado. Por favor realiza tu pago en taquilla antes de abordar.';
                if (successIconEl) {
                    successIconEl.textContent = '';
                    successIconEl.style.background = '#f59e0b';
                }
            } else {
                successTitleEl.textContent = en ? 'Payment Successful!' : '¡Pago Exitoso!';
                successSubtitleEl.textContent = en 
                    ? 'Your trip has been confirmed and your ticket generated.' 
                    : 'Tu viaje ha sido confirmado y tus boletos han sido generados.';
                if (successIconEl) {
                    successIconEl.textContent = '';
                    successIconEl.style.background = '#10b981';
                }
            }
        }

        // 2. Extraer pasajeros y asientos
        const passengers = (this.tripDetails.passengerInfo && this.tripDetails.passengerInfo.length > 0)
            ? this.tripDetails.passengerInfo
            : [{ name: this.tripDetails.pasajeroNombre || (en ? 'Main Passenger' : 'Pasajero Principal'), type: 'Adulto' }];

        const seatsArray = (this.selectedSeatsIda && this.selectedSeatsIda.length > 0)
            ? this.selectedSeatsIda
            : ((this.selectedSeats && this.selectedSeats.length > 0)
                ? this.selectedSeats
                : (JSON.parse(localStorage.getItem('asientos_ida_respaldo')) || JSON.parse(localStorage.getItem('asiento_respaldo')) || [1]));

        const seatsArrayVuelta = (this.selectedSeatsVuelta && this.selectedSeatsVuelta.length > 0)
            ? this.selectedSeatsVuelta
            : (JSON.parse(localStorage.getItem('asientos_vuelta_respaldo')) || seatsArray);

        const baseOutbound = parseFloat(this.tripDetails.basePrice) || 450.00;
        const baseReturn = parseFloat(this.tripDetails.precioVuelta) || baseOutbound;

        const calcTicketPrice = (base, type) => {
            if (['Estudiante', 'Student'].includes(type)) return base * 0.5;
            return base;
        };

        const getAbbreviatedName = (name) => {
            if (!name) return '';
            const lower = name.toLowerCase();
            if (lower.includes('oaxaca')) return 'OAX';
            if (lower.includes('ciudad de') || lower.includes('cdmx')) return 'CDMX';
            if (lower.includes('san pablo')) return 'SPH';
            return name.split(',')[0].trim().toUpperCase().slice(0, 3);
        };

        const origAb = getAbbreviatedName(this.tripDetails.origen);
        const destAb = getAbbreviatedName(this.tripDetails.destino);
        const origName = this.tripDetails.origen || 'Origen';
        const destName = this.tripDetails.destino || 'Destino';
        const fechaSalidaFormat = this.tripDetails.fecha ? this.formatTripDate(this.tripDetails.fecha, this.currentLang) : 'Hoy';
        const horaSalida = this.tripDetails.time || '08:00 AM';

        const isRedondo = this.tripDetails.tipoViaje === 'redondo' && this.tripDetails.viajeRegreso_id;
        const fechaRegresoFormat = this.tripDetails.fechaRegreso ? this.formatTripDate(this.tripDetails.fechaRegreso, this.currentLang) : '';
        const horaRegreso = this.tripDetails.horaRegreso || '08:00 AM';

        // 3. Renderizar cada boleto por separado
        const listContainer = document.getElementById('individual-tickets-list');
        if (listContainer) {
            listContainer.innerHTML = '';

            passengers.forEach((p, idx) => {
                const seatNum = seatsArray[idx] || (idx + 1);
                const nombrePasajero = `${p.name || ''} ${p.ApellidoP || ''} ${p.ApellidoM || ''}`.trim() || p.name || (en ? 'Passenger' : 'Pasajero');
                const tipoPasajero = p.type || 'Adulto';
                const precioOutbound = calcTicketPrice(baseOutbound, tipoPasajero);
                const datePart = (this.tripDetails.fecha || '').replace(/-/g, '');
                const folioOutbound = `HLCN-${origAb}${destAb}-${datePart}-A${seatNum}`;

                const qrTextOutbound = `${folioOutbound} | Asiento: ${seatNum} | ${nombrePasajero}`;
                let qrHtmlOutbound = '';
                if (esEfectivo) {
                    qrHtmlOutbound = `
                        <div style="border: 2px dashed #f59e0b; border-radius: 8px; padding: 6px; background: #fffbeb; color: #d97706; text-align: center; font-size: 10px; font-weight: bold; width: 90px; height: 90px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                            <span style="font-size: 20px;"></span>
                            <span>BLOQUEADO</span>
                            <span style="font-size: 8px; font-weight: normal; margin-top: 2px;">Pago en taquilla</span>
                        </div>
                    `;
                } else {
                    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=90x90&data=${encodeURIComponent(qrTextOutbound)}`;
                    qrHtmlOutbound = `<img src="${qrUrl}" alt="QR Code" style="width: 90px; height: 90px; display: block; border-radius: 4px;">`;
                }

                // Generar tarjeta del viaje de ida
                const ticketCardIda = `
                    <div class="individual-ticket-card">
                        <div class="ticket-card-header">
                            <div class="ticket-card-brand">
                                <img src="logo-halcon.png" alt="Halcón Logo" class="ticket-mini-logo">
                                <span class="ticket-company-name">Autotransportes Halcón</span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <span class="ticket-leg-badge">${isRedondo ? (en ? 'Outbound Trip' : 'Viaje de Ida') : (en ? 'Direct Trip' : 'Viaje Directo')}</span>
                                <span class="badge ${esEfectivo ? 'badge-pending' : 'available'}" style="font-size: 11px; padding: 2px 8px; font-weight: bold; border-radius: 4px; ${esEfectivo ? 'background: #fef3c7; color: #d97706; border: 1px solid #fde68a;' : ''}">
                                    ${esEfectivo ? (en ? 'PENDING' : 'PENDIENTE') : (en ? 'PAID' : 'PAGADO')}
                                </span>
                            </div>
                        </div>
                        <div class="ticket-card-main">
                            <div class="ticket-card-details">
                                <div class="ticket-route-row">
                                    <div class="ticket-city">
                                        <span class="city-code">${origAb}</span>
                                        <span class="city-name">${origName}</span>
                                    </div>
                                    <div class="ticket-path-arrow">
                                        <span style="font-size: 16px;"></span>
                                        <div class="route-line-dashed"></div>
                                    </div>
                                    <div class="ticket-city" style="text-align: right;">
                                        <span class="city-code">${destAb}</span>
                                        <span class="city-name">${destName}</span>
                                    </div>
                                </div>
                                <div class="ticket-meta-grid">
                                    <div class="meta-item">
                                        <span class="meta-label">${en ? 'PASSENGER' : 'PASAJERO'}</span>
                                        <span class="meta-val">${nombrePasajero}</span>
                                    </div>
                                    <div class="meta-item">
                                        <span class="meta-label">${en ? 'TYPE' : 'TIPO'}</span>
                                        <span class="meta-val" style="color: var(--primary); font-weight: 700;">${tipoPasajero}${tipoPasajero === 'Estudiante' ? ' (50% desc.)' : ''}</span>
                                    </div>
                                    <div class="meta-item">
                                        <span class="meta-label">${en ? 'SEAT' : 'ASIENTO'}</span>
                                        <span class="meta-val meta-seat">#${seatNum}</span>
                                    </div>
                                    <div class="meta-item">
                                        <span class="meta-label">${en ? 'DATE' : 'FECHA VIAJE'}</span>
                                        <span class="meta-val">${fechaSalidaFormat}</span>
                                    </div>
                                    <div class="meta-item">
                                        <span class="meta-label">${en ? 'TIME' : 'HORA SALIDA'}</span>
                                        <span class="meta-val">${horaSalida}</span>
                                    </div>
                                    <div class="meta-item">
                                        <span class="meta-label">${en ? 'TICKET PRICE' : 'PRECIO DEL BOLETO'}</span>
                                        <span class="meta-val meta-price">$${precioOutbound.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="ticket-sidebar-info">
                                <div class="ticket-qr-code">${qrHtmlOutbound}</div>
                                <span class="ticket-folio-text">Folio: ${folioOutbound}</span>
                            </div>
                        </div>
                    </div>
                `;
                listContainer.insertAdjacentHTML('beforeend', ticketCardIda);

                // Si es viaje redondo, generar también la tarjeta del viaje de regreso
                if (isRedondo) {
                    const seatNumVuelta = seatsArrayVuelta[idx] || seatNum;
                    const precioReturn = calcTicketPrice(baseReturn, tipoPasajero);
                    const dateRegPart = (this.tripDetails.fechaRegreso || '').replace(/-/g, '');
                    const folioReturn = `HLCN-${destAb}${origAb}-${dateRegPart}-A${seatNumVuelta}`;
                    const qrTextReturn = `${folioReturn} | Asiento: ${seatNumVuelta} | ${nombrePasajero} (Regreso)`;
                    let qrHtmlReturn = '';
                    if (esEfectivo) {
                        qrHtmlReturn = `
                            <div style="border: 2px dashed #f59e0b; border-radius: 8px; padding: 6px; background: #fffbeb; color: #d97706; text-align: center; font-size: 10px; font-weight: bold; width: 90px; height: 90px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                                <span style="font-size: 20px;"></span>
                                <span>BLOQUEADO</span>
                                <span style="font-size: 8px; font-weight: normal; margin-top: 2px;">Pago en taquilla</span>
                            </div>
                        `;
                    } else {
                        const qrUrlRet = `https://api.qrserver.com/v1/create-qr-code/?size=90x90&data=${encodeURIComponent(qrTextReturn)}`;
                        qrHtmlReturn = `<img src="${qrUrlRet}" alt="QR Code" style="width: 90px; height: 90px; display: block; border-radius: 4px;">`;
                    }

                    const ticketCardVuelta = `
                        <div class="individual-ticket-card">
                            <div class="ticket-card-header">
                                <div class="ticket-card-brand">
                                    <img src="logo-halcon.png" alt="Halcón Logo" class="ticket-mini-logo">
                                    <span class="ticket-company-name">Autotransportes Halcón</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <span class="ticket-leg-badge return">${en ? 'Return Trip' : 'Viaje de Regreso'}</span>
                                    <span class="badge ${esEfectivo ? 'badge-pending' : 'available'}" style="font-size: 11px; padding: 2px 8px; font-weight: bold; border-radius: 4px; ${esEfectivo ? 'background: #fef3c7; color: #d97706; border: 1px solid #fde68a;' : ''}">
                                        ${esEfectivo ? (en ? 'PENDING' : 'PENDIENTE') : (en ? 'PAID' : 'PAGADO')}
                                    </span>
                                </div>
                            </div>
                            <div class="ticket-card-main">
                                <div class="ticket-card-details">
                                    <div class="ticket-route-row">
                                        <div class="ticket-city">
                                            <span class="city-code">${destAb}</span>
                                            <span class="city-name">${destName}</span>
                                        </div>
                                        <div class="ticket-path-arrow">
                                            <span style="font-size: 16px;"></span>
                                            <div class="route-line-dashed"></div>
                                        </div>
                                        <div class="ticket-city" style="text-align: right;">
                                            <span class="city-code">${origAb}</span>
                                            <span class="city-name">${origName}</span>
                                        </div>
                                    </div>
                                    <div class="ticket-meta-grid">
                                        <div class="meta-item">
                                            <span class="meta-label">${en ? 'PASSENGER' : 'PASAJERO'}</span>
                                            <span class="meta-val">${nombrePasajero}</span>
                                        </div>
                                        <div class="meta-item">
                                            <span class="meta-label">${en ? 'TYPE' : 'TIPO'}</span>
                                            <span class="meta-val" style="color: var(--primary); font-weight: 700;">${tipoPasajero}${tipoPasajero === 'Estudiante' ? ' (50% desc.)' : ''}</span>
                                        </div>
                                        <div class="meta-item">
                                            <span class="meta-label">${en ? 'SEAT' : 'ASIENTO'}</span>
                                            <span class="meta-val meta-seat">#${seatNumVuelta}</span>
                                        </div>
                                        <div class="meta-item">
                                            <span class="meta-label">${en ? 'DATE' : 'FECHA REGRESO'}</span>
                                            <span class="meta-val">${fechaRegresoFormat}</span>
                                        </div>
                                        <div class="meta-item">
                                            <span class="meta-label">${en ? 'TIME' : 'HORA REGRESO'}</span>
                                            <span class="meta-val">${horaRegreso}</span>
                                        </div>
                                        <div class="meta-item">
                                            <span class="meta-label">${en ? 'TICKET PRICE' : 'PRECIO DEL BOLETO'}</span>
                                            <span class="meta-val meta-price">$${precioReturn.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="ticket-sidebar-info">
                                    <div class="ticket-qr-code">${qrHtmlReturn}</div>
                                    <span class="ticket-folio-text">Folio: ${folioReturn}</span>
                                </div>
                            </div>
                        </div>
                    `;
                    listContainer.insertAdjacentHTML('beforeend', ticketCardVuelta);
                }
            });
        }

        // 4. Historial local de viajes
        const asientosPintar = seatsArray.join(', ');
        if (this.tripDetails.origen && this.tripDetails.destino && this.tripDetails.fecha) {
            const newTrip = {
                route: this.tripDetails.origen + ' -> ' + this.tripDetails.destino,
                date: this.tripDetails.fecha,
                seats: asientosPintar,
                status: 'Activo'
            };
            if (!this.trips.some(t => t.route === newTrip.route && t.date === newTrip.date && t.seats === newTrip.seats)) {
                this.trips.push(newTrip);
            }
        }

        // 5. Guardar en BD una sola vez si no se guardó previamente
        if (!this.compraGuardada) {
            const éxito = await this.guardarCompraEnBaseDeDatos();
            if (!éxito) return;
            this.compraGuardada = true;
        }
    }
    /*async guardarCompraEnBaseDeDatos() {
    // Intentamos jalar el ID buscando en todas las variantes posibles o el respaldo en disco
    const viajeId = this.tripDetails.viaje_id || this.tripDetails.viajeId || localStorage.getItem('viaje_id_respaldo') || 1;
    
    console.log("Enviando registro a Supabase para el viaje ID:", viajeId);

    try {
        // Recuperamos el asiento o el respaldo seguro
        const asientoFinal = (this.selectedSeats && this.selectedSeats.length > 0) 
            ? this.selectedSeats[0] 
            : JSON.parse(localStorage.getItem('asiento_respaldo'))?.[0] || 1;

        // Validamos cuál cliente de Supabase está activo en tu código global
        const clienteActivo = (typeof supabaseClient !== 'undefined') ? supabaseClient : supabase;

        const { data, error } = await clienteActivo
            .from('boletos')
            .insert([
                {
                    viaje_id: parseInt(viajeId, 10), 
                    usuario_id: (this.currentUser ? this.currentUser.id : null) || this.userActualId || null, 
                    asiento: parseInt(asientoFinal, 10),
                    estado: 'Pagado',
                    precio_pagado: parseFloat(this.tripDetails.basePrice) || 450.00
                }
            ])
            .select();

        if (error) {
            console.error("Error de Supabase al insertar el boleto:", error.message);
            alert("No se pudo guardar el boleto: " + error.message);
            return false;
        }

        console.log("¡Boleto registrado con éxito en la base de datos!", data);
        return true;

    } catch (err) {
        console.error("Error inesperado en la petición de guardado:", err);
        return false;
    }
 }*/
 /*medio sirve async guardarCompraEnBaseDeDatos() {
    // 1. Intentamos obtener el usuario de forma segura
    let { data: { user } } = await supabaseClient.auth.getUser();

    // 2. Si el usuario es null, pero la sesión existe (como vimos en tu consola),
    // tomamos el usuario directamente de la sesión.
    if (!user) {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        if (sessionData && sessionData.session) {
            user = sessionData.session.user;
            console.log("Usuario recuperado exitosamente desde la sesión activa.");
        }
    }

    // 3. Si después de esto sigue sin haber usuario, entonces sí salimos
    if (!user) {
        alert("Tu sesión no está activa. Por favor, inicia sesión de nuevo.");
        return false;
    }

    console.log("Usuario confirmado para compra:", user.id);

    // ... el resto de tu código de inserción (usa 'user.id' para el usuario_id)
    const viajeId = this.tripDetails.viaje_id || localStorage.getItem('viaje_id_respaldo') || 1;
    const asientoFinal = (this.selectedSeats && this.selectedSeats.length > 0) ? 
                          this.selectedSeats[0] : (JSON.parse(localStorage.getItem('asiento_respaldo'))?.[0] || 1);
    
    try {
        const { data, error } = await supabaseClient
            .from('boletos')
            .insert([{ 
                viaje_id: parseInt(viajeId, 10), 
                usuario_id: user.id, // <--- AQUÍ USAMOS EL USER.ID RECUPERADO
                asiento: parseInt(asientoFinal, 10), 
                estado: 'Pagado', 
                precio_pagado: parseFloat(this.tripDetails.basePrice) || 450.00 
            }]);

        if (error) throw error;
        
        console.log("¡Boleto registrado exitosamente!");
        return true;
    } catch (err) {
        console.error("Error al guardar:", err);
        return false;
    }
}*/
async guardarCompraEnBaseDeDatos() {
    let userId = localStorage.getItem('usuario_id_activo');
    if (!userId) {
        if (this.isAdmin) {
            userId = '1';
            localStorage.setItem('usuario_id_activo', '1');
            localStorage.setItem('usuario_nombre_activo', 'Administrador');
        } else {
            alert("Tu sesión no está activa. Por favor, inicia sesión de nuevo.");
            return false;
        }
    }

    const viajeId = this.tripDetails.viaje_id || localStorage.getItem('viaje_id_respaldo') || 1;
    const esRedondo = this.tripDetails.tipoViaje === 'redondo' && this.tripDetails.viajeRegreso_id;

    const asientos = (this.selectedSeatsIda && this.selectedSeatsIda.length > 0)
        ? this.selectedSeatsIda
        : ((this.selectedSeats && this.selectedSeats.length > 0)
            ? this.selectedSeats
            : (JSON.parse(localStorage.getItem('asiento_respaldo')) || [1]));

    const asientosVuelta = esRedondo
        ? ((this.selectedSeatsVuelta && this.selectedSeatsVuelta.length > 0)
            ? this.selectedSeatsVuelta
            : (JSON.parse(localStorage.getItem('asientos_vuelta_respaldo')) || asientos))
        : [];
    
    const precioBase = parseFloat(this.tripDetails.basePrice) || 450.00;
    const pasajeros = this.tripDetails.passengerInfo || [];

    // Función para calcular precio con descuento según tipo
    const calcularPrecio = (tipo, base = precioBase) => {
        if (['Estudiante', 'Student'].includes(tipo)) {
            return base * 0.5; // Único con 50% de descuento
        }
        return base; // Adulto, Niño, Adulto Mayor sin descuento
    };

    const abrevs = {
        'Oaxaca, Oax.': 'OAX',
        'Ciudad de México': 'CDMX',
        'San Pablo Huixtepec': 'SPH'
    };

    try {
        // ─── VALIDACIÓN DE CONCURRENCIA EN TIEMPO REAL (VIAJE DE IDA) ───
        const { data: ocupadosData, error: ocupadosError } = await supabaseClient
            .from('boletos')
            .select('asiento')
            .eq('viaje_id', parseInt(viajeId, 10))
            .neq('estado', 'Cancelado');

        if (ocupadosError) throw ocupadosError;

        if (ocupadosData && Array.isArray(ocupadosData)) {
            const ocupadosSet = new Set(ocupadosData.map(b => parseInt(b.asiento, 10)));
            const duplicados = asientos.filter(asiento => ocupadosSet.has(parseInt(asiento, 10)));

            if (duplicados.length > 0) {
                const en = this.currentLang === 'en';
                const msg = en
                    ? `Error: Departure seat(s) ${duplicados.map(s => `#${s}`).join(', ')} have just been purchased by another user. Please choose other seats.`
                    : `Error: El/los asiento(s) de ida ${duplicados.map(s => `#${s}`).join(', ')} acaban de ser adquiridos por otro usuario. Por favor, selecciona otros asientos.`;
                Swal.fire({
                    icon: 'error',
                    title: en ? 'Seat Unavailable' : 'Asiento no disponible',
                    text: msg,
                    confirmButtonColor: '#2B3B70',
                    confirmButtonText: 'Aceptar'
                });

                this.selectedSeatsIda = this.selectedSeatsIda.filter(asiento => !duplicados.map(Number).includes(Number(asiento)));
                this.selectedSeats = [...this.selectedSeatsIda];
                this.currentSeatStep = 'ida';
                this.updateSeatSummary();
                this.navigate('seats', { step: 'ida' });
                await this.generateSeats();
                return false;
            }
        }

        // ─── VALIDACIÓN DE CONCURRENCIA EN TIEMPO REAL (VIAJE DE REGRESO) ───
        if (esRedondo && asientosVuelta.length > 0) {
            const { data: ocupadosVData, error: ocupadosVError } = await supabaseClient
                .from('boletos')
                .select('asiento')
                .eq('viaje_id', parseInt(this.tripDetails.viajeRegreso_id, 10))
                .neq('estado', 'Cancelado');

            if (!ocupadosVError && ocupadosVData && Array.isArray(ocupadosVData)) {
                const ocupadosVSet = new Set(ocupadosVData.map(b => parseInt(b.asiento, 10)));
                const duplicadosV = asientosVuelta.filter(asiento => ocupadosVSet.has(parseInt(asiento, 10)));

                if (duplicadosV.length > 0) {
                    const en = this.currentLang === 'en';
                    const msg = en
                        ? `Error: Return seat(s) ${duplicadosV.map(s => `#${s}`).join(', ')} have just been purchased by another user. Please choose other seats.`
                        : `Error: El/los asiento(s) de regreso ${duplicadosV.map(s => `#${s}`).join(', ')} acaban de ser adquiridos por otro usuario. Por favor, selecciona otros asientos.`;
                    Swal.fire({
                        icon: 'error',
                        title: en ? 'Seat Unavailable' : 'Asiento no disponible',
                        text: msg,
                        confirmButtonColor: '#2B3B70',
                        confirmButtonText: 'Aceptar'
                    });

                    this.selectedSeatsVuelta = this.selectedSeatsVuelta.filter(asiento => !duplicadosV.map(Number).includes(Number(asiento)));
                    this.selectedSeats = [...this.selectedSeatsVuelta];
                    this.currentSeatStep = 'vuelta';
                    this.updateSeatSummary();
                    this.navigate('seats', { step: 'vuelta' });
                    await this.generateSeats();
                    return false;
                }
            }
        }
        // ──────────────────────────────────────────────────

        const radios = document.querySelectorAll('input[name="payment"]');
        const esEfectivo = (radios.length >= 2 && radios[1].checked);
        this.tripDetails.esEfectivo = esEfectivo;
        const estadoPago = esEfectivo ? 'Pendiente' : 'Pagado';

        const boletosIds = [];
        // Un boleto de ida por cada asiento
        const boletos = asientos.map((asiento, idx) => {
            const pasajero = pasajeros[idx] || {};
            const tipo = pasajero.type || 'Adulto';
            const nombre = pasajero.name || 'Pasajero Principal';
            const precio = calcularPrecio(tipo, precioBase);

            const origKey = this.tripDetails.origen || '';
            const destKey = this.tripDetails.destino || '';
            const origAb = abrevs[origKey] || origKey.split(',')[0].trim().toUpperCase().slice(0, 3);
            const destAb = abrevs[destKey] || destKey.split(',')[0].trim().toUpperCase().slice(0, 3);
            
            const routePart = `${origAb}${destAb}`;
            const datePart = (this.tripDetails.fecha || '').replace(/-/g, '');
            const seatPart = String(asiento).replace(/#/g, '').replace(/,\s*/g, '-');
            const randomSuffix = Math.floor(1000 + Math.random() * 9000);
            const dynamicId = `HLCN-${routePart}-${datePart}-A${seatPart}-${randomSuffix}`;
            boletosIds.push(dynamicId);

            return {
                id: dynamicId,
                viaje_id: parseInt(viajeId, 10),
                usuario_id: userId ? parseInt(userId, 10) : null,
                asiento: parseInt(asiento, 10),
                estado: estadoPago,
                precio_pagado: precio,
                nombre_pasajero: nombre,
                ApellidoP: pasajero.ApellidoP || '',
                ApellidoM: pasajero.ApellidoM || '',
                tipo_pasajero: tipo
            };
        });

        console.log(`Guardando ${boletos.length} boleto(s) de ida:`, boletos);

        const { data, error } = await supabaseClient
            .from('boletos')
            .insert(boletos);

        if (error) throw error;
        
        // Si es viaje redondo, registrar también los boletos del viaje de regreso
        let boletosVueltaIds = [];
        let precioTotalVuelta = 0;
        if (esRedondo) {
            try {
                const precioVueltaBase = parseFloat(this.tripDetails.precioVuelta) || precioBase;
                const boletosVuelta = asientosVuelta.map((asientoVuelta, idx) => {
                    const pasajero = pasajeros[idx] || {};
                    const tipo = pasajero.type || 'Adulto';
                    const nombre = pasajero.name || 'Pasajero Principal';
                    const precioV = calcularPrecio(tipo, precioVueltaBase);

                    const origKey = this.tripDetails.destino || '';
                    const destKey = this.tripDetails.origen || '';
                    const origAb = abrevs[origKey] || origKey.split(',')[0].trim().toUpperCase().slice(0, 3);
                    const destAb = abrevs[destKey] || destKey.split(',')[0].trim().toUpperCase().slice(0, 3);
                    const routePart = `${origAb}${destAb}`;
                    const datePart = (this.tripDetails.fechaRegreso || '').replace(/-/g, '');
                    const seatPart = String(asientoVuelta).replace(/#/g, '').replace(/,\s*/g, '-');
                    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
                    const dynamicId = `HLCN-${routePart}-${datePart}-A${seatPart}-${randomSuffix}`;
                    boletosVueltaIds.push(dynamicId);

                    return {
                        id: dynamicId,
                        viaje_id: parseInt(this.tripDetails.viajeRegreso_id, 10),
                        usuario_id: userId ? parseInt(userId, 10) : null,
                        asiento: parseInt(asientoVuelta, 10),
                        estado: estadoPago,
                        precio_pagado: precioV,
                        nombre_pasajero: nombre,
                        ApellidoP: pasajero.ApellidoP || '',
                        ApellidoM: pasajero.ApellidoM || '',
                        tipo_pasajero: tipo
                    };
                });

                const { error: errVuelta } = await supabaseClient.from('boletos').insert(boletosVuelta);
                if (errVuelta) {
                    console.warn("[Boletos Regreso] Aviso al insertar boletos de vuelta:", errVuelta.message);
                } else {
                    console.log(`¡${boletosVuelta.length} boleto(s) de regreso registrados!`);
                }

                precioTotalVuelta = boletosVuelta.reduce((sum, b) => sum + (b.precio_pagado || 0), 0);

                // Sincronizar en tabla 'asientos' para el viaje de regreso
                for (const b of boletosVuelta) {
                    const numAsiento = parseInt(String(b.asiento).replace(/[^0-9]/g, ''), 10);
                    const vId = parseInt(this.tripDetails.viajeRegreso_id, 10);
                    const { data: seatRowsV } = await supabaseClient
                        .from('asientos')
                        .select('id')
                        .eq('viaje_id', vId)
                        .eq('numero_asiento', numAsiento)
                        .limit(1);

                    if (seatRowsV && seatRowsV.length > 0) {
                        await supabaseClient.from('asientos').update({ estado: 'Ocupado' }).eq('id', seatRowsV[0].id);
                    } else {
                        await supabaseClient.from('asientos').insert([{ viaje_id: vId, numero_asiento: numAsiento, estado: 'Ocupado' }]);
                    }
                }
            } catch (eVueltas) {
                console.warn("[Boletos Regreso] Excepción al procesar vuelta:", eVueltas);
            }
        }

        // Guardamos el precio total (la suma de todos los boletos comprados en esta transacción)
        const precioTotalConfirmacion = boletos.reduce((sum, b) => sum + (b.precio_pagado || 0), 0) + precioTotalVuelta;
        this.tripDetails.precioPagado = precioTotalConfirmacion;
        this.tripDetails.folio = [...boletosIds, ...boletosVueltaIds].join(', ');

        // 1. Registrar en tabla 'ordenes_pago'
        try {
            const rawUid = localStorage.getItem('usuario_id_activo');
            const uidNum = rawUid ? parseInt(rawUid, 10) : 1;
            const ordenPago = {
                usuario_id: isNaN(uidNum) ? 1 : uidNum,
                monto_total: precioTotalConfirmacion,
                metodo_pago: esEfectivo ? 'Efectivo' : 'Tarjeta / Digital',
                estado: estadoPago,
                fecha_creacion: new Date().toISOString()
            };
            const { error: errOrden } = await supabaseClient.from('ordenes_pago').insert([ordenPago]);
            if (errOrden) {
                console.warn("[Ordenes de Pago] Aviso al registrar orden:", errOrden.message);
            } else {
                console.log("[Ordenes de Pago] Orden registrada con éxito.");
            }
        } catch (eOrd) {
            console.warn("[Ordenes de Pago] Excepción:", eOrd);
        }

        // 2. Sincronizar en tabla 'asientos'
        try {
            for (const b of boletos) {
                const numAsiento = parseInt(b.asiento, 10);
                const vId = parseInt(viajeId, 10);
                const { data: seatRows } = await supabaseClient
                    .from('asientos')
                    .select('id')
                    .eq('viaje_id', vId)
                    .eq('numero_asiento', numAsiento)
                    .limit(1);

                if (seatRows && seatRows.length > 0) {
                    await supabaseClient
                        .from('asientos')
                        .update({ estado: 'Ocupado' })
                        .eq('id', seatRows[0].id);
                } else {
                    await supabaseClient
                        .from('asientos')
                        .insert([{
                            viaje_id: vId,
                            numero_asiento: numAsiento,
                            estado: 'Ocupado'
                        }]);
                }
            }
            console.log("[Asientos] Sincronizados como Ocupado en tabla 'asientos'.");
        } catch (eAs) {
            console.warn("[Asientos] Aviso al sincronizar asientos:", eAs);
        }

        // 3. Registrar en bitácora
        await this.registrarBitacora('COMPRA_BOLETO', 'boletos', `Compra de ${boletos.length} boleto(s) para viaje #${viajeId}. Asiento(s): ${asientos.join(', ')}. Total: $${precioTotalConfirmacion}`);

        console.log(`¡${boletos.length} boleto(s) registrado(s)!`);
        return true;
    } catch (err) {
        console.error('Error al guardar:', err);
        // Si el error es por columnas que no existen, intentamos sin esos campos
        if (err.message && (err.message.includes('nombre_pasajero') || err.message.includes('tipo_pasajero'))) {
            console.warn('Columnas nombre_pasajero/tipo_pasajero no existen en BD. Guardando sin ellas...');
            return await this.guardarCompraSimple(viajeId, asientos, precioBase, pasajeros, asientosVuelta);
        }
        return false;
    }
}

async guardarCompraSimple(viajeId, asientos, precioBase, pasajeros, asientosVuelta = []) {
    const userId = localStorage.getItem('usuario_id_activo');
    const esRedondo = this.tripDetails.tipoViaje === 'redondo' && this.tripDetails.viajeRegreso_id;
    const precioVueltaBase = parseFloat(this.tripDetails.precioVuelta) || precioBase;

    const calcularPrecio = (tipo, base = precioBase) => {
        if (['Estudiante', 'Student'].includes(tipo)) return base * 0.5;
        return base;
    };
    try {
        const radios = document.querySelectorAll('input[name="payment"]');
        const esEfectivo = (radios.length >= 2 && radios[1].checked);
        this.tripDetails.esEfectivo = esEfectivo;
        const estadoPago = esEfectivo ? 'Pendiente' : 'Pagado';

        const abrevs = {
            'Oaxaca, Oax.': 'OAX',
            'Ciudad de México': 'CDMX',
            'San Pablo Huixtepec': 'SPH'
        };

        const boletosIds = [];
        const boletos = asientos.map((asiento, idx) => {
            const tipo = (pasajeros[idx] || {}).type || 'Adulto';

            const origKey = this.tripDetails.origen || '';
            const destKey = this.tripDetails.destino || '';
            const origAb = abrevs[origKey] || origKey.split(',')[0].trim().toUpperCase().slice(0, 3);
            const destAb = abrevs[destKey] || destKey.split(',')[0].trim().toUpperCase().slice(0, 3);
            
            const routePart = `${origAb}${destAb}`;
            const datePart = (this.tripDetails.fecha || '').replace(/-/g, '');
            const seatPart = String(asiento).replace(/#/g, '').replace(/,\s*/g, '-');
            const randomSuffix = Math.floor(1000 + Math.random() * 9000);
            const dynamicId = `HLCN-${routePart}-${datePart}-A${seatPart}-${randomSuffix}`;
            boletosIds.push(dynamicId);

            return {
                id: dynamicId,
                viaje_id: parseInt(viajeId, 10),
                usuario_id: userId ? parseInt(userId, 10) : null,
                asiento: parseInt(asiento, 10),
                estado: estadoPago,
                precio_pagado: calcularPrecio(tipo, precioBase)
            };
        });
        const { error } = await supabaseClient.from('boletos').insert(boletos);
        if (error) throw error;

        let boletosVueltaIds = [];
        let precioTotalVuelta = 0;
        if (esRedondo && asientosVuelta.length > 0) {
            try {
                const boletosVuelta = asientosVuelta.map((asientoVuelta, idx) => {
                    const tipo = (pasajeros[idx] || {}).type || 'Adulto';
                    const origKey = this.tripDetails.destino || '';
                    const destKey = this.tripDetails.origen || '';
                    const origAb = abrevs[origKey] || origKey.split(',')[0].trim().toUpperCase().slice(0, 3);
                    const destAb = abrevs[destKey] || destKey.split(',')[0].trim().toUpperCase().slice(0, 3);
                    const routePart = `${origAb}${destAb}`;
                    const datePart = (this.tripDetails.fechaRegreso || '').replace(/-/g, '');
                    const seatPart = String(asientoVuelta).replace(/#/g, '').replace(/,\s*/g, '-');
                    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
                    const dynamicId = `HLCN-${routePart}-${datePart}-A${seatPart}-${randomSuffix}`;
                    boletosVueltaIds.push(dynamicId);

                    return {
                        id: dynamicId,
                        viaje_id: parseInt(this.tripDetails.viajeRegreso_id, 10),
                        usuario_id: userId ? parseInt(userId, 10) : null,
                        asiento: parseInt(asientoVuelta, 10),
                        estado: estadoPago,
                        precio_pagado: calcularPrecio(tipo, precioVueltaBase)
                    };
                });
                await supabaseClient.from('boletos').insert(boletosVuelta);
                precioTotalVuelta = boletosVuelta.reduce((sum, b) => sum + (b.precio_pagado || 0), 0);

                for (const b of boletosVuelta) {
                    const numAsiento = parseInt(String(b.asiento).replace(/[^0-9]/g, ''), 10);
                    const vId = parseInt(this.tripDetails.viajeRegreso_id, 10);
                    const { data: seatRowsV } = await supabaseClient.from('asientos').select('id').eq('viaje_id', vId).eq('numero_asiento', numAsiento).limit(1);
                    if (seatRowsV && seatRowsV.length > 0) {
                        await supabaseClient.from('asientos').update({ estado: 'Ocupado' }).eq('id', seatRowsV[0].id);
                    } else {
                        await supabaseClient.from('asientos').insert([{ viaje_id: vId, numero_asiento: numAsiento, estado: 'Ocupado' }]);
                    }
                }
            } catch (eSimpVuelta) {
                console.warn("[Boletos Regreso Simple] Error:", eSimpVuelta);
            }
        }

        const precioTotalConfirmacion = boletos.reduce((sum, b) => sum + (b.precio_pagado || 0), 0) + precioTotalVuelta;
        this.tripDetails.precioPagado = precioTotalConfirmacion;
        this.tripDetails.folio = [...boletosIds, ...boletosVueltaIds].join(', ');

        // 1. Registrar en tabla 'ordenes_pago'
        try {
            const rawUid = localStorage.getItem('usuario_id_activo');
            const uidNum = rawUid ? parseInt(rawUid, 10) : 1;
            await supabaseClient.from('ordenes_pago').insert([{
                usuario_id: isNaN(uidNum) ? 1 : uidNum,
                monto_total: precioTotalConfirmacion,
                metodo_pago: esEfectivo ? 'Efectivo' : 'Tarjeta / Digital',
                estado: estadoPago,
                fecha_creacion: new Date().toISOString()
            }]);
        } catch (eOrd) { console.warn("[Ordenes de Pago] Fallback simple:", eOrd); }

        // 2. Sincronizar en tabla 'asientos'
        try {
            for (const b of boletos) {
                const numAsiento = parseInt(b.asiento, 10);
                const vId = parseInt(viajeId, 10);
                const { data: seatRows } = await supabaseClient.from('asientos').select('id').eq('viaje_id', vId).eq('numero_asiento', numAsiento).limit(1);
                if (seatRows && seatRows.length > 0) {
                    await supabaseClient.from('asientos').update({ estado: 'Ocupado' }).eq('id', seatRows[0].id);
                } else {
                    await supabaseClient.from('asientos').insert([{ viaje_id: vId, numero_asiento: numAsiento, estado: 'Ocupado' }]);
                }
            }
        } catch (eAs) { console.warn("[Asientos] Fallback simple:", eAs); }

        // 3. Registrar en bitácora
        await this.registrarBitacora('COMPRA_BOLETO', 'boletos', `Compra simple de ${boletos.length} boleto(s) para viaje #${viajeId}. Total: $${precioTotalConfirmacion}`);

        console.log(`Boletos guardados (sin nombre/tipo en BD).`);
        return true;
    } catch (err) {
        console.error('Error al guardar (simple):', err);
        alert('Error al registrar: ' + err.message);
        return false;
    }
}
/*tambien medio sirveasync cargarMisViajes() {
    // 1. Obtenemos al usuario logueado
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();

    if (userError || !user) {
        console.log("Usuario no logueado o error al obtenerlo");
        return;
    }

    // 2. Traemos solo los boletos que coinciden con el ID de ese usuario
    const { data, error } = await supabaseClient
        .from('boletos')
        .select('*')
        .eq('usuario_id', user.id); // <--- AQUÍ ES DONDE FILTRAS

    if (error) {
        console.error("Error al cargar boletos:", error);
    } else {
        // 3. Si hay boletos, los mandas a una función que los pinte en el HTML
        this.renderTablaMisViajes(data);
    }
}*/
async cargarMisViajes() {
    const userId = localStorage.getItem('usuario_id_activo');
    if (!userId) return;

    // Aquí tu consulta real a Supabase
    const { data, error } = await supabaseClient
        .from('boletos')
        .select(`
            *,
            viajes (
                fecha_salida,
                hora_salida,
                rutas (
                    origen,
                    destino
                )
            )
        `)
        .eq('usuario_id', userId)
        .neq('estado', 'Cancelado');

    if (!error && data) {
        this.procesarYRenderizarViajes(data);
    }
}
procesarYRenderizarViajes(data) {
    this.trips = data.map(boleto => {
        const viaje = boleto.viajes || {};
        const ruta = viaje.rutas || {};
        
        return {
            id: boleto.id,
            route: `${ruta.origen || 'N/A'} ${ruta.destino || 'N/A'}`,
            date: viaje.fecha_salida || '',
            time: viaje.hora_salida || '00:00:00',
            seats: boleto.asiento,
            status: boleto.estado,
            precio: boleto.precio_pagado || 0,
            // Guardamos origen/destino por separado para viewTicketDetails
            origen: ruta.origen || 'N/A',
            destino: ruta.destino || 'N/A',
            nombre_pasajero: (() => {
                let partes = [];
                if (boleto.nombre_pasajero) partes.push(boleto.nombre_pasajero);
                if (boleto.ApellidoP) partes.push(boleto.ApellidoP);
                if (boleto.ApellidoM) partes.push(boleto.ApellidoM);
                return partes.length > 0 ? partes.join(' ') : 'Pasajero Principal';
            })(),
            tipo_pasajero: boleto.tipo_pasajero || 'Adulto'
        };
    });

    this.renderTrips();
}
   selectSeat(seatEl, number) {
    // Inicializamos el arreglo de forma segura por si acaso
    if (!this.selectedSeats || !Array.isArray(this.selectedSeats)) {
        this.selectedSeats = [];
    }

    if (seatEl.classList.contains('selected')) {
        // Si ya estaba seleccionado, lo quitamos
        seatEl.classList.remove('selected');
        this.selectedSeats = this.selectedSeats.filter(s => s !== number);
    } else {
        // Validamos el límite máximo de pasajeros seleccionados en el inicio
        const maxPasajeros = parseInt(this.tripDetails.pasajeros, 10) || 1;
        
        if (this.selectedSeats.length >= maxPasajeros) {
            Swal.fire({
                icon: 'warning',
                title: this.currentLang === 'en' ? 'Seat Limit Reached' : 'Límite de Asientos',
                text: this.currentLang === 'en' 
                    ? `You can only select up to ${maxPasajeros} seats.` 
                    : `Solo puedes seleccionar hasta ${maxPasajeros} asientos.`,
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }
        // Si tiene permiso, lo pintamos de azul y lo metemos al arreglo
        seatEl.classList.add('selected');
        this.selectedSeats.push(number);
    }

    console.log("Arreglo de asientos seleccionados actual:", this.selectedSeats);

    // Llamamos a la función que creamos en el paso anterior para actualizar la pantalla
    this.updateSeatSummary();
    //this.updateSeatsCount();

    // GUARDADO SEGURO: Guardamos una copia en el navegador para que nadie lo borre
    localStorage.setItem('asiento_respaldo', JSON.stringify(this.selectedSeats));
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

        // IDs of elements that contain dynamic innerHTML - skip them in the walker
        const dynamicHtmlIds = new Set(['ticket-passenger', 'ticket-seat-container', 'cancelacion-boletos-container',
            'trips-activos-body', 'trips-pasados-body', 'socios-table-body', 'unidades-table-body',
            'conductores-table-body', 'boletos-table-body', 'passenger-forms-container']);

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement) continue;
            const el = node.parentElement;
            if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.hasAttribute('data-html-i18n')) continue;
            // Skip elements that are inside dynamic-html containers
            if (el.closest('#ticket-passenger, #ticket-seat-container, #cancelacion-boletos-container, #passenger-forms-container, #trips-activos-body, #trips-pasados-body, #socios-table-body, #unidades-table-body, #conductores-table-body, #boletos-table-body')) continue;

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
            thPrice.childNodes.forEach(n => { if (n.nodeType === 3) n.originalText = thPrice.textContent; });
        }

        // Translate static elements in trips-view
        const tripsTitle = document.querySelector('#trips-view .view-title');
        if (tripsTitle) tripsTitle.textContent = lang === 'en' ? 'My Trips' : 'Mis Viajes';
        const tripsBackBtn = document.querySelector('#trips-view .btn-back');
        if (tripsBackBtn) tripsBackBtn.textContent = lang === 'en' ? '← Back to Home' : '← Volver al inicio';
        // Trips table headers
        const tripsActivos = document.querySelector('#trips-activos thead tr');
        const tripsActTabs = document.querySelectorAll('#trips-view [onclick*="switchTripsTab"]');
        if (tripsActTabs.length >= 2) {
            tripsActTabs[0].childNodes.forEach(n => { if (n.nodeType === 3) n.nodeValue = lang === 'en' ? 'Active' : 'Activos'; });
            tripsActTabs[1].childNodes.forEach(n => { if (n.nodeType === 3) n.nodeValue = lang === 'en' ? 'Past' : 'Pasados'; });
        }
        document.querySelectorAll('#trips-view thead th').forEach((th, idx) => {
            const headers = lang === 'en'
                ? ['Route', 'Passenger', 'Date', 'Seat(s)', 'Status', 'Actions']
                : ['Ruta', 'Pasajero', 'Fecha', 'Asiento(s)', 'Estado', 'Acciones'];
            if (headers[idx] !== undefined) th.textContent = headers[idx];
        });

        // Translate static elements in ayuda-view
        const ayudaTitle = document.querySelector('#ayuda-view .view-title');
        if (ayudaTitle) ayudaTitle.textContent = lang === 'en' ? 'Help and Complaints Center' : 'Centro de Ayuda y Quejas';
        const ayudaBackBtn = document.querySelector('#ayuda-view .btn-back');
        if (ayudaBackBtn) ayudaBackBtn.textContent = lang === 'en' ? '← Back to Home' : '← Volver al inicio';
        const ayudaCancelH3 = document.querySelector('#ayuda-view .help-box h3');
        if (ayudaCancelH3) ayudaCancelH3.textContent = lang === 'en' ? 'How can I cancel my ticket?' : '¿Cómo puedo cancelar mi boleto?';
        const ayudaCancelP = document.querySelector('#ayuda-view .help-box p');
        if (ayudaCancelP) ayudaCancelP.textContent = lang === 'en'
            ? 'You can request cancellation of your active tickets here. The administrator will review and process the cancellation to free your seat.'
            : 'Puedes solicitar la cancelación de tus boletos activos aquí. El administrador revisará y procesará la eliminación del boleto para liberar tu asiento.';
        const ayudaComplaintH3 = document.querySelector('#ayuda-view .login-box h3');
        if (ayudaComplaintH3) ayudaComplaintH3.textContent = lang === 'en' ? 'Register a Complaint or Suggestion' : 'Registrar una Queja o Sugerencia';
        const ayudaComplaintP = document.querySelector('#ayuda-view .login-box p');
        if (ayudaComplaintP) ayudaComplaintP.textContent = lang === 'en'
            ? 'Your opinion is important. Please fill out the form below.'
            : 'Tu opinión es importante. Por favor llena el siguiente formulario.';
        const ayudaTipoLabel = document.querySelector('#ayuda-view label[for="queja-tipo"], #ayuda-view .input-group-auth:first-of-type label');
        // Translate queja-tipo label
        document.querySelectorAll('#ayuda-view .input-group-auth label').forEach((lbl, idx) => {
            if (idx === 0) lbl.textContent = lang === 'en' ? 'Report Type' : 'Tipo de Reporte';
            if (idx === 1) lbl.textContent = lang === 'en' ? 'Incident Description' : 'Descripción del incidente';
        });
        // Translate queja-tipo options
        const quejaSelect = document.getElementById('queja-tipo');
        if (quejaSelect) {
            const opts = lang === 'en'
                ? ['Customer Service', 'Unit Delay', 'Cleanliness', 'Driver Attention', 'General Suggestion']
                : ['Servicio al Cliente', 'Retraso de Unidad', 'Limpieza', 'Atención del Conductor', 'Sugerencia General'];
            [...quejaSelect.options].forEach((opt, idx) => { if (opts[idx]) opt.text = opts[idx]; });
        }
        const quejaSubmitBtn = document.querySelector('#ayuda-view .login-box .btn-primary');
        if (quejaSubmitBtn) quejaSubmitBtn.textContent = lang === 'en' ? 'Send Report' : 'Enviar Reporte';

        // Translate static confirmation labels
        const pasajeroLabel = document.querySelector('#confirmation-view .block-label:first-of-type');
        const labelMap = lang === 'en'
            ? { 'PASAJERO(S) (TIPO)': 'PASSENGER(S) (TYPE)', 'ASIENTO(S)': 'SEAT(S)', 'FECHA DE COMPRA': 'PURCHASE DATE', 'HORA SALIDA': 'DEPARTURE TIME', 'PRECIO TOTAL': 'TOTAL PRICE', 'ESTADO': 'STATUS', 'CÓDIGO QR': 'QR CODE', 'ORIGEN': 'ORIGIN', 'DESTINO': 'DESTINATION' }
            : { 'PASSENGER(S) (TYPE)': 'PASAJERO(S) (TIPO)', 'SEAT(S)': 'ASIENTO(S)', 'PURCHASE DATE': 'FECHA DE COMPRA', 'DEPARTURE TIME': 'HORA SALIDA', 'TOTAL PRICE': 'PRECIO TOTAL', 'STATUS': 'ESTADO', 'QR CODE': 'CÓDIGO QR', 'ORIGIN': 'ORIGEN', 'DESTINATION': 'DESTINO' };
        document.querySelectorAll('#confirmation-view .block-label').forEach(lbl => {
            const t = lbl.textContent.trim();
            if (labelMap[t]) lbl.textContent = labelMap[t];
        });
        document.querySelectorAll('#confirmation-view .point-label').forEach(lbl => {
            const t = lbl.textContent.trim();
            if (labelMap[t]) lbl.textContent = labelMap[t];
        });
        const tripTypeEl = document.querySelector('#confirmation-view .trip-type');
        if (tripTypeEl) tripTypeEl.textContent = lang === 'en' ? 'Direct Trip' : 'Viaje Directo';
        const qrLabel = document.querySelector('#confirmation-view .qr-label');
        if (qrLabel) qrLabel.textContent = lang === 'en' ? 'QR CODE' : 'CÓDIGO QR';
        const dlPdfBtn = document.querySelector('#confirmation-view .btn-secondary.full-width');
        if (dlPdfBtn) dlPdfBtn.textContent = lang === 'en' ? 'Download PDF' : 'Descargar PDF';
        const sendEmailBtn = document.querySelector('#confirmation-view .btn-outline.full-width');
        if (sendEmailBtn) sendEmailBtn.textContent = lang === 'en' ? 'Send to email' : 'Enviar al correo';
        const backHomeBtn = document.querySelector('#confirmation-view .btn-link');
        if (backHomeBtn) backHomeBtn.textContent = lang === 'en' ? 'Back to Home' : 'Volver al inicio';

        // ── Cashier panel translations ──────────────────────────────────────────
        const cajeroTitle = document.querySelector('#cajero-view .view-title');
        if (cajeroTitle) cajeroTitle.textContent = lang === 'en' ? 'Cashier Panel (Ticket Office)' : 'Panel de Caja (Taquilla)';
        const cajeroH3 = document.querySelector('#cajero-view h3');
        if (cajeroH3) cajeroH3.textContent = lang === 'en' ? 'Box Office Ticket Approval' : 'Aprobación de Boletos en Taquilla';

        // Cajero table headers
        document.querySelectorAll('#cajero-view thead th').forEach((th, idx) => {
            const headers = lang === 'en'
                ? ['Ticket ID', 'Passenger', 'Route', 'Trip Date', 'Seat', `Price (${this.currentCurrency})`, 'Actions']
                : ['ID Boleto', 'Pasajero', 'Ruta', 'Fecha Viaje', 'Asiento', `Precio (${this.currentCurrency})`, 'Acciones'];
            if (headers[idx] !== undefined) th.textContent = headers[idx];
        });

        // Re-render cashier table if in cashier view (so button/status labels update)
        if (this.currentView === 'cajero') {
            this.cargarDatosCajero();
        }

        // ── Admin panel translations ──────────────────────────────────────────
        const adminTitle = document.querySelector('#admin-view .view-title');
        if (adminTitle) adminTitle.textContent = lang === 'en' ? 'Administration Panel' : 'Panel de Administración';
        const adminBackBtn = document.querySelector('#admin-view .btn-back');
        if (adminBackBtn) adminBackBtn.textContent = lang === 'en' ? '← Back to Home' : '← Volver al inicio';

        // Admin tabs
        const adminTabLabels = [
            ['socios', lang === 'en' ? 'Partners' : 'Socios'],
            ['unidades', lang === 'en' ? 'Units' : 'Unidades'],
            ['conductores', lang === 'en' ? 'Drivers' : 'Conductores'],
            ['viajes', lang === 'en' ? 'Trips' : 'Viajes'],
            ['quejas', lang === 'en' ? 'Complaints' : 'Quejas']
        ];
        document.querySelectorAll('#admin-view [onclick*="switchAdminTab"]').forEach(tab => {
            const match = adminTabLabels.find(([key]) => tab.getAttribute('onclick')?.includes(`'${key}'`));
            if (match) {
                // Only replace the direct text node (not the badge dot span)
                tab.childNodes.forEach(n => { if (n.nodeType === 3 && n.nodeValue.trim()) n.nodeValue = ' ' + match[1] + ' '; });
            }
        });

        // Admin section headings and action buttons
        const sociosH3 = document.querySelector('#admin-socios > div > h3');
        if (sociosH3) sociosH3.textContent = lang === 'en' ? 'Partner Management' : 'Gestión de Socios';
        const sociosBtn = document.querySelector('#admin-socios > div > button');
        if (sociosBtn) sociosBtn.textContent = lang === 'en' ? '+ New Partner' : '+ Nuevo Socio';

        const unidadesH3 = document.querySelector('#admin-unidades > div > h3');
        if (unidadesH3) unidadesH3.textContent = lang === 'en' ? 'Unit Management' : 'Gestión de Unidades';
        const unidadesBtn = document.querySelector('#admin-unidades > div > button');
        if (unidadesBtn) unidadesBtn.textContent = lang === 'en' ? '+ New Unit' : '+ Nueva Unidad';

        const conductoresH3 = document.querySelector('#admin-conductores > div > h3');
        if (conductoresH3) conductoresH3.textContent = lang === 'en' ? 'Driver Management' : 'Gestión de Conductores';
        const conductoresBtn = document.querySelector('#admin-conductores > div > button');
        if (conductoresBtn) conductoresBtn.textContent = lang === 'en' ? '+ New Driver' : '+ Nuevo Conductor';

        const viajesH3 = document.querySelector('#admin-viajes > div > h3');
        if (viajesH3) viajesH3.textContent = lang === 'en' ? 'Trip Management' : 'Gestión de Viajes';
        const viajesBtn = document.querySelector('#admin-viajes > div > button');
        if (viajesBtn) viajesBtn.textContent = lang === 'en' ? '+ New Trip' : '+ Nuevo Viaje';

        // Admin table headers – Socios
        const sociosThs = document.querySelectorAll('#admin-socios thead th');
        ['ID', lang === 'en' ? 'Name' : 'Nombre', lang === 'en' ? 'Concessions' : 'Concesiones', lang === 'en' ? 'Participation (%)' : 'Participación (%)', lang === 'en' ? 'Actions' : 'Acciones'].forEach((t, i) => { if (sociosThs[i]) sociosThs[i].textContent = t; });

        // Admin table headers – Unidades
        const unidadesThs = document.querySelectorAll('#admin-unidades thead th');
        ['Eco No.', lang === 'en' ? 'License Plate' : 'Placa', lang === 'en' ? 'Capacity' : 'Capacidad', lang === 'en' ? 'Service' : 'Servicio', lang === 'en' ? 'Status' : 'Estado', 'Partner ID', lang === 'en' ? 'Actions' : 'Acciones'].forEach((t, i) => { if (unidadesThs[i]) unidadesThs[i].textContent = t; });

        // Admin table headers – Conductores
        const conductoresThs = document.querySelectorAll('#admin-conductores thead th');
        ['ID', lang === 'en' ? 'Name' : 'Nombre', lang === 'en' ? 'License' : 'Licencia', lang === 'en' ? 'Expiration' : 'Vencimiento', lang === 'en' ? 'Status' : 'Estado', lang === 'en' ? 'Actions' : 'Acciones'].forEach((t, i) => { if (conductoresThs[i]) conductoresThs[i].textContent = t; });

        // Admin table headers – Viajes
        const viajesThs = document.querySelectorAll('#admin-viajes thead th');
        ['ID', lang === 'en' ? 'Route' : 'Ruta', lang === 'en' ? 'Departure Date' : 'Fecha Salida', lang === 'en' ? 'Departure Time' : 'Hora Salida', lang === 'en' ? 'Arrival Time' : 'Hora Llegada', lang === 'en' ? 'Service' : 'Servicio', lang === 'en' ? 'Price' : 'Precio', lang === 'en' ? 'Status' : 'Estado', lang === 'en' ? 'Actions' : 'Acciones'].forEach((t, i) => { if (viajesThs[i]) viajesThs[i].textContent = t; });

        // Admin table headers – Quejas
        const quejasThs = document.querySelectorAll('#quejas-subtab-content thead th');
        ['ID', lang === 'en' ? 'User' : 'Usuario', lang === 'en' ? 'Report Type' : 'Tipo Reporte', lang === 'en' ? 'Description' : 'Descripción', lang === 'en' ? 'Date' : 'Fecha', lang === 'en' ? 'Status' : 'Estado', lang === 'en' ? 'Actions' : 'Acciones'].forEach((t, i) => { if (quejasThs[i]) quejasThs[i].textContent = t; });

        // Admin table headers – Cancelaciones
        const cancelThs = document.querySelectorAll('#cancelaciones-subtab-content thead th');
        [lang === 'en' ? 'Ticket ID' : 'ID Boleto', lang === 'en' ? 'Passenger' : 'Pasajero', lang === 'en' ? 'Route' : 'Ruta', lang === 'en' ? 'Trip Date' : 'Fecha Viaje', lang === 'en' ? 'Seat' : 'Asiento', lang === 'en' ? 'Price' : 'Precio', lang === 'en' ? 'Actions' : 'Acciones'].forEach((t, i) => { if (cancelThs[i]) cancelThs[i].textContent = t; });

        // Quejas subtab buttons
        const quejaSubtabQ = document.getElementById('subtab-quejas-btn');
        if (quejaSubtabQ) quejaSubtabQ.textContent = lang === 'en' ? 'Complaints & Suggestions' : 'Quejas y Sugerencias';
        const quejaSubtabC = document.getElementById('subtab-cancelaciones-btn');
        if (quejaSubtabC) quejaSubtabC.textContent = lang === 'en' ? 'Cancellation Requests' : 'Solicitudes de Cancelación';

        // Re-render admin tables if in admin view (so button labels update)
        if (this.currentView === 'admin') {
            this.cargarDatosAdmin();
        }
        // Also translate all admin modal forms
        this.translateAdminModals(lang);
        // ─────────────────────────────────────────────────────────────────────

        this.toggleDropdown('lang-menu');

        if (this.currentView === 'trips') {
            this.renderTrips();
        } else if (this.currentView === 'results') {
            this.renderResultadosViajes();
        } else if (this.currentView === 'confirmation') {
            this.setupConfirmation();
        } else if (this.currentView === 'ayuda') {
            this.cargarAyudaView();
        } else if (this.currentView === 'checkout') {
            this.setupPassengerForms();
        }
    }

    formatCurrency(amount) {
        const rate = this.currentCurrency === 'USD' ? 0.0588 : 1;
        const symbol = this.currentCurrency === 'USD' ? '$' : '$';
        const suffix = this.currentCurrency === 'USD' ? ' USD' : ' MXN';
        const converted = (amount * rate).toFixed(2);
        return `${symbol}${converted}${suffix}`;
    }

    setCurrency(curr) {
        this.currentCurrency = curr;
        const currTextEl = document.getElementById('current-curr-text');
        if (currTextEl) currTextEl.textContent = curr;

        const thPrice = document.getElementById('th-price');
        if (thPrice) {
            thPrice.textContent = this.currentLang === 'en' ? `Price (${curr})` : `Precio (${curr})`;
            thPrice.childNodes.forEach(n => { if (n.nodeType === 3) n.originalText = thPrice.textContent; });
        }

        // Update cashier table headers on currency change
        document.querySelectorAll('#cajero-view thead th').forEach((th, idx) => {
            const headers = this.currentLang === 'en'
                ? ['Ticket ID', 'Passenger', 'Route', 'Trip Date', 'Seat', `Price (${curr})`, 'Actions']
                : ['ID Boleto', 'Pasajero', 'Ruta', 'Fecha Viaje', 'Asiento', `Precio (${curr})`, 'Acciones'];
            if (headers[idx] !== undefined) th.textContent = headers[idx];
        });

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
        } else if (this.currentView === 'confirmation') {
            const precioEl = document.getElementById('ticket-price');
            if (precioEl) {
                const p = this.tripDetails.precioPagado || this.tripDetails.basePrice || 0;
                precioEl.textContent = this.formatCurrency(p);
            }
        } else if (this.currentView === 'results') {
            this.renderResultadosViajes();
        } else if (this.currentView === 'cajero') {
            this.cargarDatosCajero();
        }
    }

    switchAdminTab(tabId, el) {
        document.querySelectorAll('.admin-tab').forEach(tab => tab.style.display = 'none');
        const target = document.getElementById('admin-' + tabId);
        if (target) target.style.display = 'block';

        const headers = el.parentElement.children;
        for (let i = 0; i < headers.length; i++) {
            headers[i].style.borderBottom = 'none';
            headers[i].style.color = 'var(--gray-dark)';
        }
        el.style.borderBottom = '3px solid var(--primary)';
        el.style.color = 'var(--text-color)';
    }

    switchTripsTab(tabId, el) {
        document.querySelectorAll('.trips-tab').forEach(tab => tab.style.display = 'none');
        const target = document.getElementById('trips-' + tabId);
        if (target) target.style.display = 'block';

        const headers = el.parentElement.children;
        for (let i = 0; i < headers.length; i++) {
            headers[i].style.borderBottom = 'none';
            headers[i].style.color = 'var(--gray-dark)';
        }
        el.style.borderBottom = '3px solid var(--primary)';
        el.style.color = 'var(--text-color)';
    }

    renderTrips() {
        const activosBody = document.getElementById('trips-activos-body');
        const pasadosBody = document.getElementById('trips-pasados-body');
        if (!activosBody || !pasadosBody) return;

        activosBody.innerHTML = '';
        pasadosBody.innerHTML = '';

        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const formattedToday = `${yyyy}-${mm}-${dd}`;

        this.trips.forEach(trip => {
            // Un viaje es pasado si su fecha y hora ya pasaron con respecto a la hora actual
            let isPast = false;
            if (trip.date && trip.time) {
                const [yyyyTrip, mmTrip, ddTrip] = trip.date.split('-');
                const [hourTrip, minTrip] = trip.time.split(':');
                const tripDate = new Date(parseInt(yyyyTrip, 10), parseInt(mmTrip, 10) - 1, parseInt(ddTrip, 10), parseInt(hourTrip, 10), parseInt(minTrip, 10), 0);
                const now = new Date();
                isPast = tripDate < now;
            } else if (trip.date) {
                isPast = trip.date < formattedToday;
            }
            
            const tr = document.createElement('tr');
            const formattedDate = this.formatTripDate(trip.date, this.currentLang);

            if (isPast) {
                tr.innerHTML = `
                    <td class="text-gray"><strong>${trip.route}</strong></td>
                    <td class="text-gray"><strong>${trip.nombre_pasajero}</strong></td>
                    <td class="text-gray">${formattedDate}</td>
                    <td class="text-gray">${trip.seats}</td>
                    <td><span class="badge sold-out">${this.currentLang === 'en' ? 'Finished' : 'Finalizado'}</span></td>
                    <td><button class="btn-disabled" disabled style="padding: 5px 10px; font-size: 12px;">${this.currentLang === 'en' ? 'Completed' : 'Completado'}</button></td>
                `;
                pasadosBody.appendChild(tr);
            } else {
                const isRequested = trip.status === 'Solicitado Cancelar';
                
                // Cálculo de tiempo restante: la cancelación debe ser mínimo con 2 horas de anticipación
                let canCancel = true;
                let cancelNotice = '';
                if (trip.date && trip.time) {
                    const [yyyyTrip, mmTrip, ddTrip] = trip.date.split('-');
                    const [hourTrip, minTrip] = trip.time.split(':');
                    const tripDate = new Date(parseInt(yyyyTrip, 10), parseInt(mmTrip, 10) - 1, parseInt(ddTrip, 10), parseInt(hourTrip, 10), parseInt(minTrip, 10), 0);
                    const now = new Date();
                    const diffHours = (tripDate - now) / (1000 * 60 * 60);
                    if (diffHours < 2) {
                        canCancel = false;
                        cancelNotice = this.currentLang === 'en'
                            ? 'Cancellations only allowed up to 2 hours before departure'
                            : 'Cancelación permitida mínimo 2 horas antes de la salida';
                    }
                }

                let statusBadge = '';
                if (isRequested) {
                    statusBadge = `<span class="badge" style="background:#fff3cd;color:#856404;font-size:11px;padding:3px 8px;">${this.currentLang === 'en' ? 'Cancellation Requested' : 'Cancelación Solicitada'}</span>`;
                } else {
                    statusBadge = `<span class="badge available">${this.currentLang === 'en' ? 'Active' : 'Activo'}</span>`;
                }

                let cancelBtnHtml = '';
                if (isRequested) {
                    cancelBtnHtml = `<button class="btn-disabled" disabled style="padding: 5px 10px; font-size: 12px; margin-left: 6px; background: #FEF3C7; color: #92400E; border: 1px solid #FCD34D;">${this.currentLang === 'en' ? 'Requested' : 'Solicitado'}</button>`;
                } else if (!canCancel) {
                    cancelBtnHtml = `<button class="btn-disabled" disabled style="padding: 5px 10px; font-size: 12px; margin-left: 6px; opacity: 0.55; cursor: not-allowed;" title="${cancelNotice}">${this.currentLang === 'en' ? 'Cancel (<2h)' : 'Cancelar (<2h)'}</button>`;
                } else {
                    cancelBtnHtml = `<button class="btn-secondary" style="padding: 5px 10px; font-size: 12px; margin-left: 6px; background-color: #EF4444; color: white; border: none; cursor: pointer; transition: 0.2s;" onmouseover="this.style.opacity=0.9" onmouseout="this.style.opacity=1" onclick="app.solicitarCancelacionBoleto('${trip.id}')">${this.currentLang === 'en' ? 'Cancel' : 'Cancelar'}</button>`;
                }

                tr.innerHTML = `
                    <td><strong>${trip.route}</strong></td>
                    <td><strong>${trip.nombre_pasajero}</strong></td>
                    <td>${formattedDate}</td>
                    <td>${trip.seats}</td>
                    <td>${statusBadge}</td>
                    <td style="white-space: nowrap;">
                        <button class="btn-secondary" style="padding: 5px 10px; font-size: 12px;" onclick="app.viewTicketDetails('${trip.route}', '${trip.date}', '${trip.seats}', ${trip.precio || 0}, '${(trip.origen || '').replace(/'/g, "&#39;")}', '${(trip.destino || '').replace(/'/g, "&#39;")}', '${(trip.nombre_pasajero || '').replace(/'/g, "&#39;")}', '${(trip.tipo_pasajero || '').replace(/'/g, "&#39;")}', '${trip.status}', '${trip.id}')">${this.currentLang === 'en' ? 'View Ticket' : 'Ver Boleto'}</button>
                        ${cancelBtnHtml}
                    </td>
                `;
                activosBody.appendChild(tr);
            }
        });

        // Si no hay viajes activos, mostrar mensaje
        if (activosBody.children.length === 0) {
            activosBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--gray-dark); padding: 2rem;">${this.currentLang === 'en' ? 'No active trips.' : 'No tienes viajes activos.'}</td></tr>`;
        }
        // Si no hay viajes pasados, mostrar mensaje
        if (pasadosBody.children.length === 0) {
            pasadosBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--gray-dark); padding: 2rem;">${this.currentLang === 'en' ? 'No past trips.' : 'No tienes viajes pasados.'}</td></tr>`;
        }
    }

    formatTripDate(dateStr, lang) {
        if (!dateStr) return '';
        const parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
        const options = { day: 'numeric', month: 'short', year: 'numeric' };
        return dateObj.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-MX', options);
    }

    viewTicketDetails(route, date, seats, precio, origen, destino, nombre_pasajero, tipo_pasajero, status, ticketId) {
        // Usamos origen/destino directamente si vienen, si no parseamos el route
        if (origen && destino) {
            this.tripDetails.origen = origen;
            this.tripDetails.destino = destino;
        } else {
            const parts = route.split(' ');
            this.tripDetails.origen = parts[0] || 'Origen';
            this.tripDetails.destino = parts[1] || 'Destino';
        }
        this.tripDetails.fecha = date;
        this.tripDetails.precioPagado = precio || 0;
        this.selectedSeats = String(seats).split(', ');
        
        if (nombre_pasajero) {
            this.tripDetails.pasajeroNombre = nombre_pasajero + ' (' + (tipo_pasajero || 'Adulto') + ')';
            this.tripDetails.passengerInfo = [{ name: nombre_pasajero, type: tipo_pasajero || 'Adulto' }];
        } else {
            this.tripDetails.passengerInfo = null;
            this.tripDetails.pasajeroNombre = null;
        }
        
        // Determinar si es pendiente en efectivo para el QR y el badge
        this.tripDetails.esEfectivo = (status === 'Pendiente');
        
        // Guardar el folio real
        if (ticketId) {
            this.tripDetails.folio = ticketId;
        } else {
            this.tripDetails.folio = null;
        }
        
        // MUY IMPORTANTE: marcar como ya guardado para que NO inserte de nuevo
        this.compraGuardada = true;

        this.navigate('confirmation');
    }

    /*handleSearch() {
        const origenEl = document.getElementById('origen');
        const destinoEl = document.getElementById('destino');
        const fechaEl = document.getElementById('fecha');
        const pasajerosEl = document.getElementById('pasajeros');

        if (origenEl) this.tripDetails.origen = origenEl.value;
        if (destinoEl) this.tripDetails.destino = destinoEl.value;
        if (fechaEl) this.tripDetails.fecha = fechaEl.value;
        if (pasajerosEl) {
        let val = parseInt(pasajerosEl.value, 10);
        if (isNaN(val) || val < 1) val = 1;
        this.tripDetails.pasajeros = val;
        pasajerosEl.value = val;
    }

        if (this.isLoggedIn) {
            this.navigate('results');
        } else {
            this.pendingSearch = true;
            this.navigate('login');
        }
    }*/
   async handleSearch() {
    const origenEl = document.getElementById('origen');
    const destinoEl = document.getElementById('destino');
    const fechaEl = document.getElementById('fecha');
    const fechaRegresoEl = document.getElementById('fecha-regreso');
    const pasajerosEl = document.getElementById('pasajeros');

    if (origenEl) this.tripDetails.origen = origenEl.value;
    if (destinoEl) this.tripDetails.destino = destinoEl.value;
    if (fechaEl) this.tripDetails.fecha = fechaEl.value;
    if (this.tripDetails.tipoViaje === 'redondo' && fechaRegresoEl) {
        this.tripDetails.fechaRegreso = fechaRegresoEl.value;
        if (!this.tripDetails.fechaRegreso) {
            Swal.fire({
                icon: 'warning',
                title: this.currentLang === 'en' ? 'Return Date Required' : 'Fecha de Regreso Requerida',
                text: this.currentLang === 'en' ? 'Please select a return date.' : 'Por favor seleccione una fecha de regreso.',
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }
        if (this.tripDetails.fechaRegreso < this.tripDetails.fecha) {
            Swal.fire({
                icon: 'warning',
                title: this.currentLang === 'en' ? 'Invalid Return Date' : 'Fecha Inválida',
                text: this.currentLang === 'en' ? 'Return date cannot be earlier than departure date.' : 'La fecha de regreso no puede ser anterior a la fecha de salida.',
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }
    }
    if (pasajerosEl) {
        let val = parseInt(pasajerosEl.value, 10);
        if (isNaN(val) || val < 1) val = 1;
        this.tripDetails.pasajeros = val;
        pasajerosEl.value = val;
    }

    // Si no está logueado, lo mandamos a loguearse primero guardando la intención
    if (!this.isLoggedIn) {
        this.pendingSearch = true;
        this.navigate('login');
        return;
    }

    this.currentRoundStep = 'ida';
    // Si ya está logueado, ejecutamos la consulta a Supabase antes de cambiar de vista
    await this.buscarViajesEnBaseDeDatos();
    this.navigate('results');
 }

  async buscarViajesEnBaseDeDatos() {
     console.log("Iniciando búsqueda de viajes para:", this.tripDetails.fecha);

     const origenDB = this.tripDetails.origen;   // "Oaxaca, Oax." / "Ciudad de México" / etc.
     const destinoDB = this.tripDetails.destino;

     console.log(`Buscando ruta: '${origenDB}' -> '${destinoDB}'`);

     // Buscar la ruta directamente por texto exacto con ilike (case-insensitive)
     const { data: rutasData, error: rutasError } = await supabaseClient
         .from('rutas')
         .select('*')
         .ilike('origen', origenDB)
         .ilike('destino', destinoDB);

     if (rutasError) {
         console.error("Error al cargar rutas:", rutasError);
         // Intentar búsqueda alternativa por ruta_id si falla
         this.viajesEncontrados = [];
         this.renderResultadosViajes();
         return;
     }

     console.log("Rutas encontradas:", rutasData);

     let matchingRuta = rutasData && rutasData.length > 0 ? rutasData[0] : null;

     // Si no coincidió exacto, intentar normalización
     if (!matchingRuta) {
         const normalizar = (str) => {
             if (!str) return "";
             return str.toLowerCase()
                 .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                 .replace(/,\s*oax\.?/g, "")
                 .replace(/ciudad de mexico/g, "cdmx")
                 .replace(/\bmexico\b/g, "cdmx")
                 .trim();
         };
         const origenN = normalizar(origenDB);
         const destinoN = normalizar(destinoDB);
         console.log(`Búsqueda normalizada: '${origenN}' -> '${destinoN}'`);

         const { data: todasRutas } = await supabaseClient.from('rutas').select('*');
         matchingRuta = (todasRutas || []).find(r =>
             normalizar(r.origen) === origenN &&
             normalizar(r.destino) === destinoN
         );
     }

     if (!matchingRuta) {
         console.warn("No se encontró ruta coincidente.");
         this.viajesEncontrados = [];
         this.renderResultadosViajes();
         return;
     }

     console.log("Ruta encontrada:", matchingRuta);

     // Buscar viajes para esa ruta y fecha
     const { data: viajesData, error: viajesError } = await supabaseClient
         .from('viajes')
         .select('*')
         .eq('ruta_id', matchingRuta.id)
         .eq('fecha_salida', this.tripDetails.fecha);
 
     if (viajesError) {
         console.error("Error al buscar viajes en Supabase:", viajesError);
         return;
     }
 
     console.log("Viajes recuperados directamente:", viajesData);
      
      const { data: allBoletos } = await supabaseClient.from('boletos').select('viaje_id');
      const boletosPorViaje = {};
      if (allBoletos) {
          allBoletos.forEach(b => {
              if (b.viaje_id) {
                  boletosPorViaje[b.viaje_id] = (boletosPorViaje[b.viaje_id] || 0) + 1;
              }
          });
      }
 
     // Añadimos el objeto de la ruta a los viajes para que el renderizador tenga los nombres de origen y destino
     const viajesConRuta = (viajesData || []).map(viaje => {
          let haPasadoHora = false;
          if (viaje.fecha_salida && viaje.hora_salida) {
              const [yyyy, mm, dd] = viaje.fecha_salida.split('-');
              const [hour, min] = viaje.hora_salida.split(':');
              const tripDate = new Date(parseInt(yyyy, 10), parseInt(mm, 10) - 1, parseInt(dd, 10), parseInt(hour, 10), parseInt(min, 10), 0);
              const now = new Date();
              haPasadoHora = tripDate < now;
          }
           const boletosVendidos = boletosPorViaje[viaje.id] || 0;
           const estaLleno = boletosVendidos >= (viaje.capacidad || 40);

           if ((haPasadoHora || estaLleno) && viaje.estado !== 'No Disponible') {
              viaje.estado = 'No Disponible';
              supabaseClient
                  .from('viajes')
                  .update({ estado: 'No Disponible' })
                  .eq('id', viaje.id)
                  .then(({ error }) => {
                      if (error) console.error("Error updating trip status:", error);
                      else console.log("Trip status updated to 'No Disponible' in database.");
                  });
          }
         return {
             ...viaje,
             rutas: matchingRuta,
             boletosVendidos: boletosVendidos
         };
     });
 
     this.viajesEncontrados = viajesConRuta;
     this.viajesEncontradosIda = viajesConRuta;

     // Si es viaje redondo, consultar también los viajes de regreso (destino -> origen)
     if (this.tripDetails.tipoViaje === 'redondo' && this.tripDetails.fechaRegreso) {
         try {
             const { data: rutasVueltaData } = await supabaseClient
                 .from('rutas')
                 .select('*')
                 .ilike('origen', destinoDB)
                 .ilike('destino', origenDB);

             let matchingRutaVuelta = rutasVueltaData && rutasVueltaData.length > 0 ? rutasVueltaData[0] : null;
             if (!matchingRutaVuelta) {
                 const normalizar = (str) => {
                     if (!str) return "";
                     return str.toLowerCase()
                         .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                         .replace(/,\s*oax\.?/g, "")
                         .replace(/ciudad de mexico/g, "cdmx")
                         .replace(/\bmexico\b/g, "cdmx")
                         .trim();
                 };
                 const origenVN = normalizar(destinoDB);
                 const destinoVN = normalizar(origenDB);
                 const { data: todasRutas } = await supabaseClient.from('rutas').select('*');
                 matchingRutaVuelta = (todasRutas || []).find(r =>
                     normalizar(r.origen) === origenVN && normalizar(r.destino) === destinoVN
                 );
             }

             if (matchingRutaVuelta) {
                 const { data: viajesVueltaData } = await supabaseClient
                     .from('viajes')
                     .select('*')
                     .eq('ruta_id', matchingRutaVuelta.id)
                     .eq('fecha_salida', this.tripDetails.fechaRegreso);

                 this.viajesEncontradosVuelta = (viajesVueltaData || []).map(viaje => {
                     let haPasadoHora = false;
                     if (viaje.fecha_salida && viaje.hora_salida) {
                         const [yyyy, mm, dd] = viaje.fecha_salida.split('-');
                         const [hour, min] = viaje.hora_salida.split(':');
                         const tripDate = new Date(parseInt(yyyy, 10), parseInt(mm, 10) - 1, parseInt(dd, 10), parseInt(hour, 10), parseInt(min, 10), 0);
                         haPasadoHora = tripDate < new Date();
                     }
                     const boletosVendidos = boletosPorViaje[viaje.id] || 0;
                     return {
                         ...viaje,
                         rutas: matchingRutaVuelta,
                         boletosVendidos: boletosVendidos
                     };
                 });
             } else {
                 this.viajesEncontradosVuelta = [];
             }
         } catch (eVuelta) {
             console.warn("Aviso al consultar viajes de regreso:", eVuelta);
             this.viajesEncontradosVuelta = [];
         }
     } else {
         this.viajesEncontradosVuelta = [];
     }

     // Actualizamos dinámicamente el título del encabezado de la vista de resultados
     const headerTitle = document.querySelector('#results-view .view-title');
     if (headerTitle) {
         headerTitle.textContent = this.currentLang === 'en' 
             ? `Search Results and Schedules: ${this.tripDetails.origen} ${this.tripDetails.destino}` 
             : `Resultados de Búsqueda y Horarios: ${this.tripDetails.origen} ${this.tripDetails.destino}`;
     }
 
     // Llamamos a renderizar
     this.renderResultadosViajes();
 }

 renderResultadosViajes() {
    const tbody = document.getElementById('results-table-body');
    if (!tbody) return;

    const isRedondo = this.tripDetails.tipoViaje === 'redondo';
    const stepperEl = document.getElementById('round-trip-stepper');

    if (isRedondo && stepperEl) {
        stepperEl.style.display = 'block';
        const textIda = document.getElementById('step-ida-text');
        const textVuelta = document.getElementById('step-vuelta-text');
        if (textIda && !this.tripDetails.time) {
            textIda.textContent = `${this.tripDetails.origen} ${this.tripDetails.destino} (${this.tripDetails.fecha})`;
        }
        if (textVuelta && !this.tripDetails.horaRegreso) {
            textVuelta.textContent = `${this.tripDetails.destino} ${this.tripDetails.origen} (${this.tripDetails.fechaRegreso})`;
        }
    } else if (stepperEl) {
        stepperEl.style.display = 'none';
    }

    // Lista de viajes a mostrar según el paso actual
    let listaMostrar = this.viajesEncontrados || [];
    if (isRedondo) {
        listaMostrar = (this.currentRoundStep === 'vuelta')
            ? (this.viajesEncontradosVuelta || [])
            : (this.viajesEncontradosIda || this.viajesEncontrados || []);
    }

    // 1. Limpiamos las filas anteriores
    tbody.innerHTML = '';

    // 2. Si no hay datos, mostramos mensaje de vacío
    if (!listaMostrar || listaMostrar.length === 0) {
        const mensajeVacio = (isRedondo && this.currentRoundStep === 'vuelta')
            ? (this.currentLang === 'en' ? 'No return trips available for this route and date.' : 'No se encontraron viajes de regreso disponibles para esta fecha.')
            : (this.currentLang === 'en' ? 'No trips available for this route and date.' : 'No se encontraron viajes disponibles para esta ruta y fecha.');
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; color: var(--gray-dark); padding: 2rem;">
                    ${mensajeVacio}
                </td>
            </tr>`;
        return;
    }

    // 3. Recorremos los viajes
    listaMostrar.forEach(viaje => {
        const tr = document.createElement('tr');
        
        // Manejo de precio: Ahora usamos viaje.precio directamente
        const rate = this.currentCurrency === 'USD' ? 0.0588 : 1;
        const symbol = '$';
        const precioReal = parseFloat(viaje.precio) || 0;
        const precioConvertido = (precioReal * rate).toFixed(2);

        // Validación de disponibilidad considerando los pasajeros solicitados
        const boletosVendidos = viaje.boletosVendidos || 0;
        const capacidadReal = viaje.capacidad || 40;
        const asientosDisponibles = capacidadReal - boletosVendidos;
        const pasajerosSeleccionados = this.tripDetails.pasajeros || 1;
        const noHayAsientosSuficientes = asientosDisponibles < pasajerosSeleccionados;

        const esAgotado = viaje.estado === 'Agotado' || capacidadReal <= 0 || noHayAsientosSuficientes;

        // Comprobación si la hora de salida del viaje ya pasó
        let haPasadoHora = false;
        if (viaje.fecha_salida && viaje.hora_salida) {
            const [yyyy, mm, dd] = viaje.fecha_salida.split('-');
            const [hour, min] = viaje.hora_salida.split(':');
            const tripDate = new Date(parseInt(yyyy, 10), parseInt(mm, 10) - 1, parseInt(dd, 10), parseInt(hour, 10), parseInt(min, 10), 0);
            const now = new Date();
            haPasadoHora = tripDate < now;
        }

        const esNoDisponible = viaje.estado === 'No Disponible' || esAgotado || haPasadoHora;

        if (esNoDisponible) {
            tr.className = 'disabled-row';
        }

        // Traducción de servicio
        let servicio = viaje.tipo_servicio;
        if (this.currentLang === 'en') {
            servicio = viaje.tipo_servicio === 'División México' ? 'Mexico Division' : viaje.tipo_servicio;
        }

        // Formateo de horas (slice 0,5 quita los segundos)
        const horaSalidaFormateada = viaje.hora_salida ? viaje.hora_salida.slice(0, 5) : '--:--';
        const horaLlegadaFormateada = viaje.hora_llegada ? viaje.hora_llegada.slice(0, 5) : '--:--';

        // Determinar badge de disponibilidad
        let disponibilidadBadge = '';
        if (noHayAsientosSuficientes && asientosDisponibles > 0) {
            disponibilidadBadge = `<span class="badge sold-out" style="background-color: #f59e0b; color: white;">${this.currentLang === 'en' ? 'Insufficient Seats' : 'Cupo Insuficiente'}</span>`;
        } else if (esAgotado || boletosVendidos >= capacidadReal) {
            disponibilidadBadge = `<span class="badge sold-out">${this.currentLang === 'en' ? 'Sold Out' : 'Agotado'}</span>`;
        } else if (haPasadoHora || viaje.estado === 'No Disponible') {
            disponibilidadBadge = `<span class="badge sold-out" style="background-color: #cbd5e1; color: #475569;">${this.currentLang === 'en' ? 'Not Available' : 'No Disponible'}</span>`;
        } else {
            disponibilidadBadge = `<span class="badge available">${this.currentLang === 'en' ? 'Available' : 'Disponible'}</span>`;
        }

        // Determinar texto del botón deshabilitado
        let botonTexto = this.currentLang === 'en' ? 'Not Available' : 'No Disponible';
        if (noHayAsientosSuficientes && asientosDisponibles > 0) {
            botonTexto = this.currentLang === 'en' ? 'Insufficient Seats' : 'Cupo Insuficiente';
        } else if (esAgotado || boletosVendidos >= capacidadReal) {
            botonTexto = this.currentLang === 'en' ? 'Sold Out' : 'Agotado';
        }

        // Renderizado de la fila
        tr.innerHTML = `
            <td class="${esNoDisponible ? 'text-gray' : ''}"><strong>${horaSalidaFormateada}</strong></td>
            <td class="text-gray">${horaLlegadaFormateada}</td>
            <td class="${esNoDisponible ? 'text-gray' : ''}"><strong>${servicio}</strong></td>
            <td>
                ${disponibilidadBadge}
            </td>
            <td class="${esNoDisponible ? 'text-gray' : ''}">
                <strong class="price-display" data-base-price="${precioReal}">${symbol}${precioConvertido}</strong>
            </td>
            <td>
                ${esNoDisponible
                    ? `<button class="btn-disabled" disabled style="cursor: not-allowed; opacity: 0.6;">${botonTexto}</button>`
                    : `<button onclick="window.app.seleccionarViajeReal(${viaje.id}, '${viaje.hora_salida}', ${precioReal})" class="btn-secondary">
                        ${isRedondo && this.currentRoundStep === 'ida'
                            ? (this.currentLang === 'en' ? 'Select Outbound' : 'Elegir Ida')
                            : (isRedondo && this.currentRoundStep === 'vuelta'
                                ? (this.currentLang === 'en' ? 'Select Return' : 'Elegir Regreso')
                                : (this.currentLang === 'en' ? 'Select Seats' : 'Seleccionar Asientos'))}
                    </button>`
                }
            </td>
        `;

        tbody.appendChild(tr);
    });
}



    // Método auxiliar que guarda los datos del viaje seleccionado para la pantalla de asientos y checkout
    /*seleccionarHorarioViajeReal(hora, precio, viajeId) {
        this.tripDetails.time = hora.slice(0, 5);
        this.tripDetails.basePrice = precio;
        this.tripDetails.viaje_id = viajeId; // Super importante para registrar el boleto final
        
        // Avanzamos a la pantalla de selección de asientos
        this.navigate('seats', { time: hora.slice(0, 5), price: precio });
    }*/


    ///cambios yo
        /*handleRegister() {
            this.isLoggedIn = true;
            this.toggleNavForLogin(true);
            alert(this.currentLang === 'en' ? 'Account created successfully!' : '¡Cuenta creada exitosamente!');
            if (this.pendingSearch) {
                this.pendingSearch = false;
                this.navigate('results');
            } else {
                this.navigate('home');
            }
        }*/
  
    /*handleLogin() {
        const emailInput = document.getElementById('login-email');
        const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
        const passwordInput = document.getElementById('login-password');
        const password = passwordInput ? passwordInput.value : '';

        const adminEmails = ['admin@halcon.com', 'gerencia@halcon.com', 'sistemas@halcon.com', 'director@halcon.com'];

        if (adminEmails.includes(email) && password !== '') {
            this.isAdmin = true;
            this.isLoggedIn = true;
            const adminLink = document.getElementById('nav-admin-link');
            if (adminLink) adminLink.style.display = 'inline-block';
            this.toggleNavForLogin(true);
            alert(this.currentLang === 'en' ? 'Welcome Admin! Access granted.' : '¡Bienvenido Administrador! Acceso concedido al panel.');
            if (this.pendingSearch) {
                this.pendingSearch = false;
                this.navigate('results');
            } else {
                this.navigate('admin');
            }
        } else if (email !== '' && password !== '') {
            this.isAdmin = false;
            this.isLoggedIn = true;
            const adminLink = document.getElementById('nav-admin-link');
            if (adminLink) adminLink.style.display = 'none';
            this.toggleNavForLogin(true);
            alert(this.currentLang === 'en' ? 'Welcome ' + email + '!' : '¡Bienvenido ' + email + '!');
            if (this.pendingSearch) {
                this.pendingSearch = false;
                this.navigate('results');
            } else {
                this.navigate('home');
            }
        } else {
            alert(this.currentLang === 'en' ? 'Please enter your email and password.' : 'Por favor ingrese su correo electrónico y contraseña.');
        }
    }*/
   handleLogout() {
    // 1. Resetear estados de la clase
    this.isAdmin = false;
    this.isCajero = false;
    this.isLoggedIn = false;
    this._alertaLicenciasAdminMostrada = false;
    
    // 2. Limpiar TODA la información del usuario en el navegador
    localStorage.removeItem('usuario_id_activo');
    localStorage.removeItem('usuario_nombre_activo'); // ¡Muy importante!
    localStorage.removeItem('usuario_rol_activo');
    localStorage.removeItem('vista_activa_respaldo');
    localStorage.removeItem('viaje_id_respaldo');    // Opcional: limpiar rastros de compras
    localStorage.removeItem('asiento_respaldo');
    
    // 3. Resetear elementos de la interfaz
    const adminLink = document.getElementById('nav-admin-link');
    if (adminLink) adminLink.style.display = 'none';
    const cajeroLink = document.getElementById('nav-cajero-link');
    const monitoreoLink = document.getElementById('nav-monitoreo-link');
    if (cajeroLink) cajeroLink.style.display = 'none';
    if (monitoreoLink) monitoreoLink.style.display = 'none';
    
    this.toggleNavForLogin(false);
    
    // 4. Feedback y navegación
    Swal.fire({
        icon: 'info',
        title: this.currentLang === 'en' ? 'Session Closed' : 'Sesión Finalizada',
        text: this.currentLang === 'en' ? 'You have successfully logged out.' : 'Ha cerrado sesión exitosamente.',
        confirmButtonColor: '#2B3B70',
        confirmButtonText: 'Aceptar',
        timer: 1800,
        showConfirmButton: false
    });
    this.navigate('home');
}
    /*handleLogout() {
        this.isAdmin = false;
        //nueva
        localStorage.removeItem('usuario_id_activo');
        this.isLoggedIn = false;
        const adminLink = document.getElementById('nav-admin-link');
        if (adminLink) adminLink.style.display = 'none';
        this.toggleNavForLogin(false);
        alert(this.currentLang === 'en' ? 'You have successfully logged out.' : 'Ha cerrado sesión exitosamente.');
        this.navigate('home');
    }*/

    async cargarDatosAdmin() {
        if (!this.isAdmin) return;
        console.log("Ejecutando cargarDatosAdmin...");
        
        try {
            const { data: socios, error: errS } = await supabaseClient.from('socios').select('*');
            const { data: unidades, error: errU } = await supabaseClient.from('unidades').select('*');
            const { data: conductores, error: errC } = await supabaseClient.from('conductores').select('*');
            
            // Consultar viajes con información de rutas
            const { data: viajes, error: errV } = await supabaseClient
                .from('viajes')
                .select('*, rutas(origen, destino)')
                .order('fecha_salida', { ascending: false });
            
            // 1. Consultar quejas con información de usuario
            const { data: quejas, error: errQ } = await supabaseClient
                .from('quejas')
                .select('*, usuarios(nombre, email)')
                .order('fecha_creacion', { ascending: false });

            // 2. Consultar boletos con solicitud de cancelación
            const { data: cancelaciones, error: errCan } = await supabaseClient
                .from('boletos')
                .select('*, viajes(fecha_salida, rutas(origen, destino))')
                .eq('estado', 'Solicitado Cancelar');

            // 3. Consultar usuarios para gestión interna (HU-24)
            const { data: usuarios, error: errUsr } = await supabaseClient
                .from('usuarios')
                .select('*')
                .order('id', { ascending: true });

            if (errS) console.error("Error cargando socios:", errS);
            if (errU) console.error("Error cargando unidades:", errU);
            if (errC) console.error("Error cargando conductores:", errC);
            if (errV) console.error("Error cargando viajes:", errV);
            if (errQ) console.error("Error cargando quejas:", errQ);
            if (errCan) console.error("Error cargando cancelaciones:", errCan);
            if (errUsr) console.error("Error cargando usuarios:", errUsr);

            this.renderTablaAdmin('socios-table-body', socios, ['id', 'nombre', 'concesiones', 'participacion'], 'socio');
            this.renderTablaAdmin('unidades-table-body', unidades, ['numero_eco', 'placa', 'capacidad', 'servicio', 'estado', 'socio_id'], 'unidad');
            this.renderTablaAdmin('conductores-table-body', conductores, ['id', 'nombre', 'licencia', 'vencimiento_licencia', 'estado'], 'conductor');
            
            // Verificar licencias próximas a vencer (con 1 mes de anticipación) o vencidas
            this.verificarLicenciasPorVencer(conductores || []);
            
            // Renderizar la tabla de viajes
            this.renderTablaViajes(viajes || []);
            
            // 3. Renderizar las quejas, solicitudes de cancelación y usuarios internos
            this.renderTablaQuejas(quejas || []);
            this.renderTablaCancelaciones(cancelaciones || []);
            this.renderTablaUsuarios(usuarios || []);

            // 4. Mostrar insignia de notificación (punto rojo) si hay quejas pendientes
            const unreadCount = quejas ? quejas.filter(q => {
                const est = q.estado || (q.leido ? 'Resuelta' : 'Pendiente');
                return est === 'Pendiente';
            }).length : 0;
            const badgeEl = document.getElementById('quejas-badge');
            if (badgeEl) {
                badgeEl.style.display = unreadCount > 0 ? 'inline-block' : 'none';
            }

        } catch (e) {
            console.error("Error crítico en cargarDatosAdmin:", e);
        }
    }

    async enviarQueja() {
        const tipoEl = document.getElementById('queja-tipo');
        const descEl = document.getElementById('queja-descripcion');
        if (!tipoEl || !descEl) return;
        
        const tipo = tipoEl.value;
        const descripcion = descEl.value.trim();
        
        if (!descripcion) {
            Swal.fire({
                icon: 'warning',
                title: this.currentLang === 'en' ? 'Description Required' : 'Descripción Requerida',
                text: this.currentLang === 'en' ? "Please describe the incident." : "Por favor, describa detalladamente la situación.",
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }
        
        const userId = localStorage.getItem('usuario_id_activo');
        
        console.log("Enviando queja...", { tipo, descripcion, userId });
        
        const payload = {
            usuario_id: userId ? parseInt(userId, 10) : null,
            tipo_reporte: tipo,
            descripcion: descripcion,
            leido: false,
            estado: 'Pendiente'
        };
        let { error } = await supabaseClient.from('quejas').insert([payload]);
        if (error && error.message && error.message.includes('estado')) {
            const { estado, ...fallbackPayload } = payload;
            const resFallback = await supabaseClient.from('quejas').insert([fallbackPayload]);
            error = resFallback.error;
        }
            
        if (error) {
            console.error("Error al enviar queja:", error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: this.currentLang === 'en' ? "Error sending complaint: " + error.message : "Error al enviar la queja: " + error.message,
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }
        
        Swal.fire({
            icon: 'success',
            title: this.currentLang === 'en' ? 'Complaint Registered' : 'Queja Registrada',
            text: this.currentLang === 'en' ? "Complaint registered successfully. We will follow up shortly." : "Queja registrada exitosamente. Le daremos seguimiento pronto.",
            confirmButtonColor: '#2B3B70',
            confirmButtonText: 'Aceptar'
        });
        descEl.value = ''; // Limpiar campo
        
        await this.cargarMisQuejas();
        if (this.isAdmin) {
            await this.cargarDatosAdmin();
        }
    }

    async cargarAyudaView() {
        const userId = localStorage.getItem('usuario_id_activo');
        const container = document.getElementById('cancelacion-boletos-container');
        await this.cargarMisQuejas();
        if (!container) return;
        
        if (!userId) {
            container.innerHTML = `<p style="color: var(--gray-dark); margin-top: 10px;">${this.currentLang === 'en' ? 'Please log in to request ticket cancellations.' : 'Por favor inicia sesión para solicitar la cancelación de un boleto.'}</p>`;
            return;
        }
        
        container.innerHTML = `<p style="color: var(--gray-dark); margin-top: 10px;">${this.currentLang === 'en' ? 'Loading active tickets...' : 'Cargando boletos activos...'}</p>`;
        
        const { data, error } = await supabaseClient
            .from('boletos')
            .select(`
                *,
                viajes (
                    fecha_salida,
                    hora_salida,
                    rutas (
                        origen,
                        destino
                    )
                )
            `)
            .eq('usuario_id', parseInt(userId, 10))
            .in('estado', ['Pagado', 'Solicitado Cancelar', 'Cancelado']);
            
        if (error) {
            console.error("Error al cargar boletos cancelables:", error);
            container.innerHTML = `<p style="color: var(--error); margin-top: 10px;">${this.currentLang === 'en' ? 'Error loading tickets.' : 'Error al cargar los boletos.'}</p>`;
            return;
        }

        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const formattedToday = `${yyyy}-${mm}-${dd}`;

        const activeTickets = data ? data.filter(boleto => {
            if (boleto.estado === 'Cancelado') return true; // Canceled tickets are always active for refunds
            const viaje = boleto.viajes || {};
            if (viaje.fecha_salida && viaje.hora_salida) {
                const [yyyyTrip, mmTrip, ddTrip] = viaje.fecha_salida.split('-');
                const [hourTrip, minTrip] = viaje.hora_salida.split(':');
                const tripDate = new Date(parseInt(yyyyTrip, 10), parseInt(mmTrip, 10) - 1, parseInt(ddTrip, 10), parseInt(hourTrip, 10), parseInt(minTrip, 10), 0);
                const now = new Date();
                return tripDate >= now;
            }
            return viaje.fecha_salida >= formattedToday;
        }) : [];
        
        if (activeTickets.length === 0) {
            container.innerHTML = `<p style="color: var(--gray-dark); margin-top: 10px;">${this.currentLang === 'en' ? 'You do not have any active tickets.' : 'No tienes boletos activos para cancelar o reembolsar.'}</p>`;
            return;
        }
        
        // Banner de notificación premium para cancelaciones aceptadas
        const hasCanceled = activeTickets.some(b => b.estado === 'Cancelado');
        let notificationHtml = '';
        if (hasCanceled) {
            notificationHtml = `
                <div class="alert alert-success" style="background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 15px; border-radius: 8px; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; font-weight: 500; font-size: 0.95rem; line-height: 1.4; box-shadow: var(--shadow-sm);">
                    <span style="font-size: 1.3rem;"></span>
                    <div>
                        <strong>${this.currentLang === 'en' ? 'Cancellation Approved!' : '¡Cancelación Aprobada!'}</strong><br/>
                        ${this.currentLang === 'en' ? 'Your ticket cancellation request has been approved. Please download the refund receipt below and present it at the box office for your refund.' : 'Se ha aprobado la cancelación de tu boleto. Descarga tu comprobante de devolución abajo para tramitar tu reembolso en ventanilla.'}
                    </div>
                </div>
            `;
        }
        
        let html = notificationHtml + `<div style="display: grid; gap: 10px; margin-top: 15px;">`;
        activeTickets.forEach(boleto => {
            const viaje = boleto.viajes || {};
            const ruta = viaje.rutas || {};
            const isRequested = boleto.estado === 'Solicitado Cancelar';
            const isCanceled = boleto.estado === 'Cancelado';
            
            let statusLabel = '';
            if (isCanceled) {
                statusLabel = `<span class="badge" style="background:#d1fae5;color:#065f46;font-size:11px;padding:3px 8px;">${this.currentLang === 'en' ? 'Cancellation Approved' : 'Cancelación Aprobada'}</span>`;
            } else if (isRequested) {
                statusLabel = `<span class="badge" style="background:#fff3cd;color:#856404;font-size:11px;padding:3px 8px;">${this.currentLang === 'en' ? 'Cancellation Requested' : 'Cancelación Solicitada'}</span>`;
            } else {
                statusLabel = `<span class="badge available" style="font-size:11px;padding:3px 8px;">${this.currentLang === 'en' ? 'Active' : 'Activo'}</span>`;
            }
            
            let canCancel = true;
            let cancelNotice = '';
            if (viaje.fecha_salida && viaje.hora_salida) {
                const [yyyyTrip, mmTrip, ddTrip] = viaje.fecha_salida.split('-');
                const [hourTrip, minTrip] = viaje.hora_salida.split(':');
                const tripDate = new Date(parseInt(yyyyTrip, 10), parseInt(mmTrip, 10) - 1, parseInt(ddTrip, 10), parseInt(hourTrip, 10), parseInt(minTrip, 10), 0);
                const now = new Date();
                const diffHours = (tripDate - now) / (1000 * 60 * 60);
                if (diffHours < 2) {
                    canCancel = false;
                    cancelNotice = this.currentLang === 'en'
                        ? 'Cancellations only allowed up to 2 hours before departure'
                        : 'Cancelación permitida mínimo 2 horas antes de la salida';
                }
            }

            let buttonHtml = '';
            if (isCanceled) {
                buttonHtml = `<button class="btn-primary" style="padding: 5px 10px; font-size: 11px; background-color: #0f766e; color: white; border: none; cursor: pointer; transition: 0.2s;" onmouseover="this.style.opacity=0.9" onmouseout="this.style.opacity=1" onclick="app.descargarReciboDevolucion('${boleto.id}')">${this.currentLang === 'en' ? 'Receipt' : 'Comprobante'}</button>`;
            } else if (isRequested) {
                buttonHtml = `<button class="btn-disabled" disabled style="padding: 5px 10px; font-size: 11px; background: #FEF3C7; color: #92400E; border: 1px solid #FCD34D;">${this.currentLang === 'en' ? 'Requested' : 'Solicitado'}</button>`;
            } else if (!canCancel) {
                buttonHtml = `<button class="btn-disabled" disabled style="padding: 5px 10px; font-size: 11px; opacity: 0.55; cursor: not-allowed;" title="${cancelNotice}">${this.currentLang === 'en' ? 'Cancel (<2h)' : 'Cancelar (<2h)'}</button>`;
            } else {
                buttonHtml = `<button class="btn-secondary" style="padding: 5px 10px; font-size: 11px; background-color: var(--error, #ef4444); color: white; border: none; cursor: pointer; transition: 0.2s;" onmouseover="this.style.opacity=0.9" onmouseout="this.style.opacity=1" onclick="app.solicitarCancelacionBoleto('${boleto.id}')">${this.currentLang === 'en' ? 'Request Cancellation' : 'Solicitar Cancelación'}</button>`;
            }
            
            html += `
                <div style="background: var(--bg-card, #f8f9fa); border: 1px solid var(--gray-medium); border-radius: 8px; padding: 12px; display: flex; justify-content: space-between; align-items: center; box-shadow: var(--shadow-sm);">
                    <div>
                        <div style="font-weight: bold; font-size: 0.95rem; color: var(--text-color);">${ruta.origen || 'N/A'} ${ruta.destino || 'N/A'}</div>
                        <div style="font-size: 0.85rem; color: var(--gray-dark); margin: 3px 0;">
                            <strong>${this.currentLang === 'en' ? 'Date' : 'Fecha'}:</strong> ${this.formatTripDate(viaje.fecha_salida, this.currentLang)} | 
                            <strong>${this.currentLang === 'en' ? 'Seat' : 'Asiento'}:</strong> ${boleto.asiento} | 
                            <strong>${this.currentLang === 'en' ? 'Passenger' : 'Pasajero'}:</strong> ${(() => {
                                let partes = [];
                                if (boleto.nombre_pasajero) partes.push(boleto.nombre_pasajero);
                                if (boleto.ApellidoP) partes.push(boleto.ApellidoP);
                                if (boleto.ApellidoM) partes.push(boleto.ApellidoM);
                                return partes.length > 0 ? partes.join(' ') : 'Principal';
                            })()}
                        </div>
                        <div>${statusLabel}</div>
                    </div>
                    <div>
                        ${buttonHtml}
                    </div>
                </div>
            `;
        });
        html += `</div>`;
        container.innerHTML = html;
    }

    async solicitarCancelacionBoleto(id) {
        const en = this.currentLang === 'en';

        // 1. Confirmación elegante con SweetAlert2
        const confirmResult = await Swal.fire({
            title: en ? 'Cancel Ticket?' : '¿Deseas cancelar tu boleto?',
            html: en
                ? 'Are you sure you want to request cancellation for this ticket?<br><small style="color: #64748B;">* Remember that cancellations must be made at least 2 hours before bus departure.</small>'
                : '¿Estás seguro de que deseas solicitar la cancelación de este boleto?<br><small style="color: #64748B;">* Recuerda que la cancelación debe realizarse con un mínimo de 2 horas de anticipación a la salida del autobús.</small>',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#DC2626',
            cancelButtonColor: '#64748B',
            confirmButtonText: en ? 'Yes, cancel ticket' : 'Sí, cancelar boleto',
            cancelButtonText: en ? 'No, keep it' : 'No, conservar',
            reverseButtons: true
        });

        if (!confirmResult.isConfirmed) return;
        
        console.log("Enviando solicitud de cancelación para boleto ID:", id);

        // 2. Validación de regla de 2 horas en BD antes de proceder
        try {
            const { data: bData } = await supabaseClient
                .from('boletos')
                .select('*, viajes(fecha_salida, hora_salida)')
                .eq('id', id)
                .single();

            if (bData && bData.viajes && bData.viajes.fecha_salida && bData.viajes.hora_salida) {
                const [yyyyTrip, mmTrip, ddTrip] = bData.viajes.fecha_salida.split('-');
                const [hourTrip, minTrip] = bData.viajes.hora_salida.split(':');
                const tripDateTime = new Date(parseInt(yyyyTrip, 10), parseInt(mmTrip, 10) - 1, parseInt(ddTrip, 10), parseInt(hourTrip, 10), parseInt(minTrip, 10), 0);
                const now = new Date();
                const diffHours = (tripDateTime - now) / (1000 * 60 * 60);

                if (diffHours < 2) {
                    await Swal.fire({
                        icon: 'error',
                        title: en ? 'Cancellation Window Closed' : 'Tiempo Límite Excedido',
                        text: en
                            ? 'Tickets can only be cancelled at least 2 hours before the bus departs. The cancellation window is closed.'
                            : 'La cancelación debe realizarse con un mínimo de 2 horas de anticipación a la salida del autobús. El tiempo límite ha expirado.',
                        confirmButtonColor: '#2B3B70',
                        confirmButtonText: 'Aceptar'
                    });
                    if (this.currentView === 'trips') this.cargarMisViajes();
                    else if (this.currentView === 'ayuda') this.cargarAyudaView();
                    return;
                }
            }
        } catch (eCheck) {
            console.warn("Aviso al verificar tiempo de salida:", eCheck);
        }
        
        const { error } = await supabaseClient
            .from('boletos')
            .update({ estado: 'Solicitado Cancelar' })
            .eq('id', id);
            
        if (error) {
            console.error("Error al solicitar cancelación:", error);
            await Swal.fire({
                icon: 'error',
                title: en ? 'Error' : 'Error al procesar',
                text: error.message,
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
            return;
        }

        // Registrar formalmente en la tabla 'solicitudes_cancelacion'
        try {
            const parsedId = isNaN(Number(id)) ? id : Number(id);
            const solPayload = {
                boleto_id: parsedId,
                motivo: 'Solicitud del usuario con al menos 2 horas de anticipación',
                estado: 'Pendiente'
            };
            let { error: errSol } = await supabaseClient
                .from('solicitudes_cancelacion')
                .insert([{ ...solPayload, fecha_solicitud: new Date().toISOString() }]);

            if (errSol) {
                await supabaseClient
                    .from('solicitudes_cancelacion')
                    .insert([solPayload]);
            }
            console.log("[Solicitudes Cancelacion] Registrado en solicitudes_cancelacion");
        } catch (errSc) {
            console.warn("[Solicitudes Cancelacion] Aviso al insertar:", errSc);
        }

        // Registrar en bitácora
        await this.registrarBitacora('SOLICITAR_CANCELACION', 'solicitudes_cancelacion', `Solicitud de cancelación enviada para boleto #${id}`);

        // Mostrar SweetAlert de confirmación exitosa y al dar Aceptar, regresar a la pantalla principal
        await Swal.fire({
            icon: 'success',
            title: en ? 'Cancellation in Process' : 'Cancelación Solicitada',
            text: en 
                ? 'Your cancellation request has been submitted successfully. The administrator will review and process your refund.' 
                : 'Tu solicitud de cancelación ha sido registrada con éxito. Podrás tramitar tu reembolso en ventanilla.',
            confirmButtonColor: '#2B3B70',
            confirmButtonText: 'Aceptar'
        });

        // Redirigir a la pantalla principal (home)
        this.navigate('home');
    }

    renderTablaQuejas(quejas) {
        const tbody = document.getElementById('quejas-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';
        
        if (!quejas || quejas.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">No hay quejas o sugerencias registradas.</td></tr>';
            return;
        }
        
        quejas.forEach(q => {
            const usuarioInfo = q.usuarios ? `${q.usuarios.nombre} (${q.usuarios.email})` : 'Invitado';
            const estadoActual = q.estado || (q.leido ? 'Resuelta' : 'Pendiente');

            let badgeStyle = 'background-color: #FEF2F2; color: #B91C1C; border: 1px solid #FECACA;';
            if (estadoActual === 'En Revisión') {
                badgeStyle = 'background-color: #EFF6FF; color: #1D4ED8; border: 1px solid #BFDBFE;';
            } else if (estadoActual === 'Resuelta') {
                badgeStyle = 'background-color: #ECFDF5; color: #047857; border: 1px solid #A7F3D0;';
            }

            const estadoBadge = `<span class="badge" style="${badgeStyle} font-weight: 700; padding: 4px 10px; border-radius: 999px; font-size: 12px;">${estadoActual}</span>`;
            const fechaStr = q.fecha_creacion ? new Date(q.fecha_creacion).toLocaleString(this.currentLang === 'en' ? 'en-US' : 'es-MX') : '-';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${q.id}</td>
                <td><strong>${usuarioInfo}</strong></td>
                <td>${q.tipo_reporte}</td>
                <td style="max-width: 250px; white-space: normal; word-wrap: break-word;">${q.descripcion}</td>
                <td>${fechaStr}</td>
                <td>${estadoBadge}</td>
                <td style="white-space: nowrap;">
                    <select onchange="app.cambiarEstadoQueja(${q.id}, this.value)" style="padding: 5px 8px; border: 1px solid var(--border); border-radius: 6px; font-size: 12px; font-weight: 600; margin-right: 6px; background: white;">
                        <option value="Pendiente" ${estadoActual === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                        <option value="En Revisión" ${estadoActual === 'En Revisión' ? 'selected' : ''}>En Revisión</option>
                        <option value="Resuelta" ${estadoActual === 'Resuelta' ? 'selected' : ''}>Resuelta</option>
                    </select>
                    <button class="btn-secondary" style="padding: 5px 10px; font-size: 12px; background-color: #ef4444; color: white; border: none;" onclick="app.eliminarQueja(${q.id})">${this.currentLang === 'en' ? 'Delete' : 'Eliminar'}</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
        this.applyAdminTableControls('quejas-table-body');
    }

    renderTablaCancelaciones(cancelaciones) {
        const tbody = document.getElementById('cancelaciones-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';
        
        if (!cancelaciones || cancelaciones.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">No hay solicitudes de cancelación pendientes.</td></tr>';
            return;
        }
        
        cancelaciones.forEach(c => {
            const viaje = c.viajes || {};
            const ruta = viaje.rutas ? `${viaje.rutas.origen} ${viaje.rutas.destino}` : 'Desconocida';
            const pasajeroNombreCompleto = (() => {
                let partes = [];
                if (c.nombre_pasajero) partes.push(c.nombre_pasajero);
                if (c.ApellidoP) partes.push(c.ApellidoP);
                if (c.ApellidoM) partes.push(c.ApellidoM);
                return partes.length > 0 ? partes.join(' ') : 'Principal';
            })();
            const pasajero = `${pasajeroNombreCompleto} (${c.tipo_pasajero || 'Adulto'})`;
            const fechaViaje = viaje.fecha_salida ? this.formatTripDate(viaje.fecha_salida, this.currentLang) : '-';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${c.id}</td>
                <td><strong>${pasajero}</strong></td>
                <td>${ruta}</td>
                <td>${fechaViaje}</td>
                <td>${c.asiento}</td>
                <td>$${parseFloat(c.precio_pagado || 0).toFixed(2)}</td>
                <td>
                    <button class="btn-primary" style="padding: 5px 10px; font-size: 12px; background-color: #ef4444; border: none;" onclick="app.procesarCancelacionAdmin('${c.id}')">${this.currentLang === 'en' ? 'Approve & Delete' : 'Aprobar y Eliminar'}</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
        this.applyAdminTableControls('cancelaciones-table-body');
    }



    async cambiarEstadoQueja(id, nuevoEstado) {
        console.log(`Actualizando estado de queja #${id} a:`, nuevoEstado);
        const leidoBool = (nuevoEstado !== 'Pendiente');
        let { error } = await supabaseClient
            .from('quejas')
            .update({ estado: nuevoEstado, leido: leidoBool })
            .eq('id', id);

        if (error && error.message && error.message.includes('estado')) {
            const resFb = await supabaseClient
                .from('quejas')
                .update({ leido: leidoBool })
                .eq('id', id);
            error = resFb.error;
        }

        if (error) {
            console.error("Error al actualizar estado de queja:", error);
            Swal.fire({ icon: 'error', title: 'Error', text: error.message, confirmButtonColor: '#2B3B70' });
        } else {
            await this.registrarBitacora('ACTUALIZAR_QUEJA', 'quejas', `Queja #${id} actualizada a estado: ${nuevoEstado}`);
            Swal.fire({
                icon: 'success',
                title: 'Estado Actualizado',
                text: `El reporte #${id} ahora se encuentra: ${nuevoEstado}`,
                timer: 1500,
                showConfirmButton: false
            });
            await this.cargarDatosAdmin();
        }
    }

    async marcarQuejaLeida(id) {
        await this.cambiarEstadoQueja(id, 'Resuelta');
    }

    async eliminarQueja(id) {
        const res = await Swal.fire({
            title: this.currentLang === 'en' ? 'Delete Complaint?' : '¿Eliminar Reporte?',
            text: this.currentLang === 'en' ? 'Are you sure you want to delete this complaint?' : '¿Está seguro de que desea eliminar este reporte?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#EF4444',
            cancelButtonColor: '#64748B',
            confirmButtonText: this.currentLang === 'en' ? 'Yes, delete' : 'Sí, eliminar',
            cancelButtonText: this.currentLang === 'en' ? 'Cancel' : 'Cancelar'
        });
        if (!res.isConfirmed) return;
        
        console.log("Eliminando queja ID:", id);
        const { error } = await supabaseClient
            .from('quejas')
            .delete()
            .eq('id', id);
            
        if (error) {
            console.error("Error al eliminar queja:", error);
            Swal.fire({ icon: 'error', title: 'Error', text: error.message, confirmButtonColor: '#2B3B70' });
        } else {
            await this.registrarBitacora('ELIMINAR', 'quejas', `Queja #${id} eliminada`);
            await this.cargarDatosAdmin();
        }
    }

    async procesarCancelacionAdmin(id) {
        const en = this.currentLang === 'en';

        // 1. Confirmación elegante con SweetAlert2
        const confirmResult = await Swal.fire({
            title: en ? 'Approve Cancellation?' : '¿Aprobar Cancelación?',
            text: en
                ? 'Are you sure you want to approve this cancellation? This will free up the seat and mark the ticket as canceled.'
                : '¿Está seguro de que desea aprobar esta cancelación? Esto liberará el asiento en el autobús y marcará el boleto como cancelado.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#10B981',
            cancelButtonColor: '#64748B',
            confirmButtonText: en ? 'Yes, approve' : 'Sí, aprobar cancelación',
            cancelButtonText: en ? 'Cancel' : 'Cancelar',
            reverseButtons: true
        });

        if (!confirmResult.isConfirmed) return;

        console.log('Procesando cancelación de boleto ID:', id);
        try {
            // 1. Fetch full ticket data (including user email via usuario_id)
            const { data: boleto, error: fetchErr } = await supabaseClient
                .from('boletos')
                .select('*, viajes(fecha_salida, hora_salida, tipo_servicio, rutas(origen, destino))')
                .eq('id', id)
                .single();
            if (fetchErr) throw fetchErr;

            // 2. Update state to 'Cancelado'
            const { error: updateErr } = await supabaseClient
                .from('boletos')
                .update({ estado: 'Cancelado' })
                .eq('id', id);
            if (updateErr) throw updateErr;

            // Actualizar tabla 'solicitudes_cancelacion' a 'Aprobada'
            try {
                const parsedId = isNaN(Number(id)) ? id : Number(id);
                await supabaseClient
                    .from('solicitudes_cancelacion')
                    .update({ estado: 'Aprobada' })
                    .eq('boleto_id', parsedId);
                console.log("[Solicitudes Cancelacion] Solicitud aprobada en BD.");
            } catch (errSc) {
                console.warn("[Solicitudes Cancelacion] Aviso al actualizar solicitud:", errSc);
            }

            // Liberar asiento en tabla 'asientos'
            try {
                if (boleto.viaje_id && boleto.asiento) {
                    await supabaseClient
                        .from('asientos')
                        .update({ estado: 'Disponible' })
                        .eq('viaje_id', parseInt(boleto.viaje_id, 10))
                        .eq('numero_asiento', parseInt(boleto.asiento, 10));
                    console.log("[Asientos] Asiento liberado en tabla 'asientos':", boleto.asiento);
                }
            } catch (errAs) {
                console.warn("[Asientos] Aviso al liberar asiento:", errAs);
            }

            // Registrar en bitácora
            await this.registrarBitacora('APROBAR_CANCELACION', 'solicitudes_cancelacion', `Cancelación aprobada para boleto #${id}. Asiento #${boleto.asiento || '-'} liberado.`);

            // 3. Try to get user email for notification
            let userEmail = '';
            if (boleto.usuario_id) {
                try {
                    const { data: usr } = await supabaseClient
                        .from('usuarios')
                        .select('email')
                        .eq('id', boleto.usuario_id)
                        .maybeSingle();
                    if (usr && usr.email) userEmail = usr.email;
                } catch (e) { console.warn('Could not fetch user email:', e); }
            }

            // 4. Generate cancellation PDF and send via EmailJS
            if (userEmail && typeof emailjs !== 'undefined' && typeof html2pdf !== 'undefined') {
                try {
                    await this._sendCancelEmailWithPDF(boleto, userEmail);
                    await Swal.fire({
                        icon: 'success',
                        title: en ? 'Cancellation Approved' : '¡Cancelación Aprobada!',
                        text: en
                            ? `Cancellation approved! A PDF notification has been sent to ${userEmail}.`
                            : `¡Cancelación aprobada con éxito! Se ha liberado el asiento y se envió el comprobante por correo a ${userEmail}.`,
                        confirmButtonColor: '#2B3B70',
                        confirmButtonText: 'Aceptar'
                    });
                } catch (mailErr) {
                    console.error('Email send failed:', mailErr);
                    await Swal.fire({
                        icon: 'warning',
                        title: en ? 'Approved with Email Notice' : 'Cancelación Aprobada',
                        text: en
                            ? `Cancellation approved and seat freed, but could not send email: ${mailErr.message}`
                            : `Cancelación aprobada y asiento liberado, pero no se pudo enviar el correo de notificación: ${mailErr.message}`,
                        confirmButtonColor: '#2B3B70',
                        confirmButtonText: 'Aceptar'
                    });
                }
            } else {
                await Swal.fire({
                    icon: 'success',
                    title: en ? 'Cancellation Approved' : '¡Cancelación Aprobada!',
                    text: en
                        ? 'Cancellation approved successfully! The seat has been freed.'
                        : '¡Cancelación aprobada con éxito! El asiento ha sido liberado en el autobús.',
                    confirmButtonColor: '#2B3B70',
                    confirmButtonText: 'Aceptar'
                });
            }

            await this.cargarDatosAdmin();
        } catch (err) {
            console.error('Error al procesar cancelación:', err);
            await Swal.fire({
                icon: 'error',
                title: en ? 'Error' : 'Error al procesar',
                text: err.message,
                confirmButtonColor: '#2B3B70',
                confirmButtonText: 'Aceptar'
            });
        }
    }

    // Helper: generate cancellation PDF blob and send via EmailJS
    async _sendCancelEmailWithPDF(boleto, toEmail) {
        const viaje = boleto.viajes || {};
        const ruta  = viaje.rutas || {};
        const origen  = ruta.origen  || '';
        const destino = ruta.destino || '';
        const fecha   = viaje.fecha_salida || '';
        const precio  = parseFloat(boleto.precio_pagado || 0).toFixed(2);
        const folio   = `HAL-REF-${boleto.id}-${Math.floor(1000 + Math.random() * 9000)}`;
        const passengerName = [boleto.nombre_pasajero, boleto.ApellidoP, boleto.ApellidoM]
            .filter(Boolean).join(' ') || 'Pasajero';

        // Build the receipt element off-screen
        // PDF download bypassed for admin

        // Now generate it as base64 for email
        const receiptEl = document.createElement('div');
        receiptEl.style.cssText = 'padding:24px 30px;font-family:Inter,Arial,sans-serif;color:#334155;background:#fff;max-width:720px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;';
        receiptEl.innerHTML = `
            <div style="border-bottom:2px solid #2B3B70;padding-bottom:12px;margin-bottom:15px;">
                <h2 style="margin:0;color:#2B3B70;font-size:18px;">Autobuses Halcón</h2>
                <p style="margin:4px 0 0;font-size:13px;color:#64748b;">Comprobante de Cancelación / Cancellation Receipt</p>
            </div>
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
                <tr><td style="padding:6px 0;color:#64748b;width:40%;">Folio / Reference:</td><td style="font-weight:700;">${folio}</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Pasajero / Passenger:</td><td style="font-weight:700;">${passengerName}</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Ruta / Route:</td><td>${origen} → ${destino}</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Fecha / Date:</td><td>${fecha}</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Monto / Amount:</td><td style="font-weight:700;color:#dc2626;">$${precio} MXN</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Estado / Status:</td><td><span style="background:#fee2e2;color:#dc2626;padding:2px 8px;border-radius:4px;font-weight:700;">CANCELADO / CANCELLED</span></td></tr>
            </table>
            <p style="margin-top:16px;font-size:12px;color:#64748b;">Para reembolso en efectivo presente este documento en taquilla. / For cash refund present this document at the ticket office.</p>
        `;

        document.body.appendChild(receiptEl);
        const opt = {
            margin: 0.3,
            filename: `Cancelacion_Boleto_${boleto.id}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        try {
            const pdfBlob = await html2pdf().set(opt).from(receiptEl).output('blob');
            document.body.removeChild(receiptEl);

            await this._sendViaEmailJS(
                EMAILJS_CANCEL_TPL,
                toEmail,
                {
                    nombre_pasajero: passengerName,
                    ruta: `${origen} → ${destino}`,
                    fecha,
                    precio: `$${precio} MXN`,
                    folio
                },
                pdfBlob,
                `Cancelacion_Boleto_${boleto.id}.pdf`
            );
        } catch (err) {
            if (document.body.contains(receiptEl)) document.body.removeChild(receiptEl);
            throw err;
        }
    }

    switchQuejasSubTab(subTabId) {
        const quejasBtn = document.getElementById('subtab-quejas-btn');
        const cancelBtn = document.getElementById('subtab-cancelaciones-btn');
        
        const quejasContent = document.getElementById('quejas-subtab-content');
        const cancelContent = document.getElementById('cancelaciones-subtab-content');
        
        if (quejasContent) quejasContent.style.display = 'none';
        if (cancelContent) cancelContent.style.display = 'none';
        
        if (quejasBtn) {
            quejasBtn.style.borderBottom = 'none';
            quejasBtn.style.color = 'var(--gray-dark)';
        }
        if (cancelBtn) {
            cancelBtn.style.borderBottom = 'none';
            cancelBtn.style.color = 'var(--gray-dark)';
        }
        
        if (subTabId === 'quejas') {
            if (quejasContent) quejasContent.style.display = 'block';
            if (quejasBtn) {
                quejasBtn.style.borderBottom = '2px solid var(--primary)';
                quejasBtn.style.color = 'var(--text-color)';
            }
        } else if (subTabId === 'cancelaciones') {
            if (cancelContent) cancelContent.style.display = 'block';
            if (cancelBtn) {
                cancelBtn.style.borderBottom = '2px solid var(--primary)';
                cancelBtn.style.color = 'var(--text-color)';
            }
        }
    }

    renderTablaViajes(viajes) {
        const tbody = document.getElementById('viajes-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';
        const en = this.currentLang === 'en';

        if (!viajes || viajes.length === 0) {
            tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; color: var(--gray-dark); padding: 2rem;">${en ? 'No trips registered.' : 'No hay viajes registrados.'}</td></tr>`;
            return;
        }

        viajes.forEach(v => {
            const ruta = v.rutas ? `${v.rutas.origen} → ${v.rutas.destino}` : `${en ? 'Route' : 'Ruta'} ${v.ruta_id}`;
            const estadoLabel = v.estado === 'Disponible' ? (en ? 'Available' : 'Disponible')
                : v.estado === 'Cancelado' ? (en ? 'Cancelled' : 'Cancelado')
                : v.estado === 'Lleno' ? (en ? 'Full' : 'Lleno')
                : v.estado || '-';
            const estadoBadge = v.estado === 'Disponible'
                ? `<span class="badge available">${estadoLabel}</span>`
                : v.estado === 'Cancelado'
                    ? `<span class="badge sold-out">${estadoLabel}</span>`
                    : `<span class="badge" style="background:#fff3cd;color:#856404;">${estadoLabel}</span>`;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${v.id}</td>
                <td><strong>${ruta}</strong></td>
                <td>${v.fecha_salida}</td>
                <td>${v.hora_salida ? v.hora_salida.slice(0,5) : '-'}</td>
                <td>${v.hora_llegada ? v.hora_llegada.slice(0,5) : '-'}</td>
                <td>${v.tipo_servicio}</td>
                <td>$${parseFloat(v.precio).toFixed(2)}</td>
                <td>${estadoBadge}</td>
                <td>
                    <button class="btn-secondary" style="padding:5px 10px;font-size:12px;" onclick="app.openViajeModal('edit', ${v.id})">${en ? 'Edit' : 'Editar'}</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
        this.applyAdminTableControls('viajes-table-body');
    }


    // Función genérica para pintar cualquier tabla
 renderTablaAdmin(idTbody, datos, columnas, tipoEntidad) {
    const tbody = document.getElementById(idTbody);
    if (!tbody) return;
    tbody.innerHTML = '';

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    datos.forEach(item => {
        const tr = document.createElement('tr');
        let htmlContenido = '';
        let licenciaPorVencer = false;

        columnas.forEach(col => {
            let valor = item[col] !== undefined ? item[col] : '-';
            
            // Formatear Nombre Completo para socios y conductores
            if (col === 'nombre' && (tipoEntidad === 'socio' || tipoEntidad === 'conductor')) {
                let partes = [];
                if (item.nombre) partes.push(item.nombre);
                if (item.ApellidoP) partes.push(item.ApellidoP);
                if (item.ApellidoM) partes.push(item.ApellidoM);
                if (partes.length > 0) valor = partes.join(' ');
            }

            // Estado de Unidades (Activo vs En Mantenimiento)
            if (tipoEntidad === 'unidad' && col === 'estado') {
                const est = String(item.estado || '').trim();
                if (est === 'En Mantenimiento' || est === 'Inactivo') {
                    valor = `<span style="background: #FEF3C7; color: #B45309; padding: 4px 8px; border-radius: 6px; font-weight: 700; font-size: 12px; display: inline-flex; align-items: center; gap: 4px;">En Mantenimiento</span>`;
                } else if (est === 'Activo') {
                    valor = `<span style="background: #DCFCE7; color: #166534; padding: 4px 8px; border-radius: 6px; font-weight: 700; font-size: 12px; display: inline-flex; align-items: center; gap: 4px;">Activo</span>`;
                }
            }

            // Vencimiento de Licencia de Conductores con cálculo de días
            if (tipoEntidad === 'conductor' && col === 'vencimiento_licencia' && item.vencimiento_licencia) {
                const fVenc = new Date(item.vencimiento_licencia + 'T00:00:00');
                const diffDias = Math.ceil((fVenc - hoy) / (1000 * 60 * 60 * 24));

                if (diffDias < 0) {
                    licenciaPorVencer = true;
                    valor = `<span title="Licencia vencida hace ${Math.abs(diffDias)} días" style="background: #FEE2E2; color: #991B1B; padding: 4px 8px; border-radius: 6px; font-weight: 700; font-size: 12px; display: inline-flex; align-items: center; gap: 4px;">${item.vencimiento_licencia} (Vencida)</span>`;
                } else if (diffDias <= 30) {
                    licenciaPorVencer = true;
                    valor = `<span title="Licencia por vencer con menos de 1 mes de anticipación" style="background: #FEF3C7; color: #92400E; padding: 4px 8px; border-radius: 6px; font-weight: 700; font-size: 12px; display: inline-flex; align-items: center; gap: 4px;">${item.vencimiento_licencia} (${diffDias} días)</span>`;
                } else {
                    valor = `<span style="color: #065F46; font-weight: 600;">${item.vencimiento_licencia}</span>`;
                }
            }

            htmlContenido += `<td>${valor}</td>`;
        });

        const editLabel = this.currentLang === 'en' ? 'Edit' : 'Editar';
        const notifBtn = (tipoEntidad === 'conductor' && licenciaPorVencer) ? `
            <button class="btn-warning" 
                    style="background: #F59E0B; color: white; border: none; padding: 6px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;" 
                    onclick="app.notificarConductorLicencia(${item.id})"
                    title="Notificar al conductor">
                Notificar
            </button>
        ` : '';

        htmlContenido += `
    <td>
        <div style="display: flex; gap: 6px; align-items: center;">
            <button class="btn-secondary" 
                    onclick="app.open${tipoEntidad.charAt(0).toUpperCase() + tipoEntidad.slice(1)}Modal('edit', this)">
                ${editLabel}
            </button>
            ${notifBtn}
        </div>
    </td>`;
        
        tr.innerHTML = htmlContenido;
        tbody.appendChild(tr);
    });
    this.applyAdminTableControls(idTbody);
 }

 applyAdminTableControls(idTbody) {
    const tbody = document.getElementById(idTbody);
    if (!tbody) return;
    const container = tbody.closest('.results-table-container');
    if (!container || !container.parentElement) return;

    if (!this._adminTableState) this._adminTableState = {};
    if (!this._adminTableState[idTbody]) {
        this._adminTableState[idTbody] = { page: 1, query: '', pageSize: 8 };
    }
    const state = this._adminTableState[idTbody];
    const normalize = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    // Crear barra de búsqueda una sola vez encima de la tabla
    let toolbar = container.parentElement.querySelector(`.admin-table-toolbar[data-for="${idTbody}"]`);
    if (!toolbar) {
        toolbar = document.createElement('div');
        toolbar.className = 'admin-table-toolbar';
        toolbar.setAttribute('data-for', idTbody);

        const placeholders = {
            'socios-table-body': 'Buscar socio por ID o nombre...',
            'unidades-table-body': 'Buscar unidad por No. Eco, placa, servicio o socio...',
            'conductores-table-body': 'Buscar conductor por ID, nombre o licencia...',
            'viajes-table-body': 'Buscar viaje por ruta, fecha, servicio o estado...',
            'usuarios-table-body': 'Buscar usuario por nombre, correo o rol...',
            'quejas-table-body': 'Buscar reporte por usuario, tipo o estado...',
            'cancelaciones-table-body': 'Buscar cancelación por boleto, pasajero o ruta...'
        };

        const searchInput = document.createElement('input');
        searchInput.type = 'search';
        searchInput.className = 'admin-table-search';
        searchInput.placeholder = placeholders[idTbody] || 'Buscar en esta tabla...';
        searchInput.addEventListener('input', (e) => {
            state.query = e.target.value;
            state.page = 1;
            this.applyAdminTableControls(idTbody);
        });

        const countSpan = document.createElement('span');
        countSpan.className = 'admin-table-count';

        toolbar.append(searchInput, countSpan);
        container.parentElement.insertBefore(toolbar, container);
    }

    // Crear barra de paginación una sola vez debajo de la tabla
    let pagination = container.parentElement.querySelector(`.admin-table-pagination[data-for="${idTbody}"]`);
    if (!pagination) {
        pagination = document.createElement('div');
        pagination.className = 'admin-table-pagination';
        pagination.setAttribute('data-for', idTbody);
        container.insertAdjacentElement('afterend', pagination);
    }

    const allRows = Array.from(tbody.querySelectorAll('tr'));
    const dataRows = allRows.filter(tr => !tr.querySelector('td[colspan]'));
    const emptyRows = allRows.filter(tr => tr.querySelector('td[colspan]'));

    // Si solo hay fila vacía de "No hay registros", ocultar paginación
    if (dataRows.length === 0) {
        emptyRows.forEach(tr => { tr.style.display = ''; });
        const countEl = toolbar.querySelector('.admin-table-count');
        if (countEl) countEl.textContent = '0 registros';
        pagination.innerHTML = '';
        pagination.style.display = 'none';
        return;
    }
    emptyRows.forEach(tr => { tr.style.display = 'none'; });

    const q = normalize(state.query.trim());
    const matched = dataRows.filter(tr => !q || normalize(tr.textContent).includes(q));

    const totalPages = Math.max(1, Math.ceil(matched.length / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    const startIdx = (state.page - 1) * state.pageSize;
    const endIdx = startIdx + state.pageSize;

    dataRows.forEach(tr => { tr.style.display = 'none'; });
    matched.slice(startIdx, endIdx).forEach(tr => { tr.style.display = ''; });

    // Fila temporal si la búsqueda no tuvo coincidencias
    let noMatchRow = tbody.querySelector('tr.admin-no-match-row');
    if (matched.length === 0) {
        if (!noMatchRow) {
            const colCount = container.querySelectorAll('thead th').length || 6;
            noMatchRow = document.createElement('tr');
            noMatchRow.className = 'admin-no-match-row';
            noMatchRow.innerHTML = `<td colspan="${colCount}" style="text-align:center; color: var(--gray-dark); padding: 1.5rem;">No se encontraron coincidencias para "${state.query}".</td>`;
            tbody.appendChild(noMatchRow);
        }
    } else if (noMatchRow) {
        noMatchRow.remove();
    }

    const countEl = toolbar.querySelector('.admin-table-count');
    if (countEl) {
        countEl.textContent = q
            ? `${matched.length} de ${dataRows.length} registros`
            : `${dataRows.length} registros`;
    }

    if (matched.length <= state.pageSize) {
        pagination.style.display = 'none';
        pagination.innerHTML = '';
        return;
    }

    pagination.style.display = 'flex';
    pagination.innerHTML = '';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'admin-page-btn';
    prevBtn.textContent = '← Anterior';
    prevBtn.disabled = state.page <= 1;
    prevBtn.onclick = () => { state.page--; this.applyAdminTableControls(idTbody); };

    const infoSpan = document.createElement('span');
    infoSpan.className = 'admin-page-info';
    infoSpan.textContent = `Página ${state.page} de ${totalPages}`;

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'admin-page-btn';
    nextBtn.textContent = 'Siguiente →';
    nextBtn.disabled = state.page >= totalPages;
    nextBtn.onclick = () => { state.page++; this.applyAdminTableControls(idTbody); };

    pagination.append(prevBtn, infoSpan, nextBtn);
 }

 verificarLicenciasPorVencer(conductores) {
    if (!this.isAdmin) return;
    if (!conductores || !Array.isArray(conductores)) return;

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const licenciasAlerta = [];

    conductores.forEach(c => {
        if (!c.vencimiento_licencia) return;
        const fVenc = new Date(c.vencimiento_licencia + 'T00:00:00');
        const diffDias = Math.ceil((fVenc - hoy) / (1000 * 60 * 60 * 24));

        let nombreCompleto = c.nombre || '';
        if (c.ApellidoP) nombreCompleto += ' ' + c.ApellidoP;
        if (c.ApellidoM) nombreCompleto += ' ' + c.ApellidoM;

        if (diffDias < 0) {
            licenciasAlerta.push({
                conductor: c,
                nombre: nombreCompleto,
                licencia: c.licencia,
                fecha: c.vencimiento_licencia,
                dias: diffDias,
                estado: 'vencida'
            });
        } else if (diffDias <= 30) {
            licenciasAlerta.push({
                conductor: c,
                nombre: nombreCompleto,
                licencia: c.licencia,
                fecha: c.vencimiento_licencia,
                dias: diffDias,
                estado: 'por_vencer'
            });
        }
    });

    // 1. Mostrar banner interactivo en el tab de Conductores
    const banner = document.getElementById('alerta-licencias-banner');
    if (banner) {
        if (licenciasAlerta.length > 0) {
            banner.style.display = 'block';

            let itemsHtml = licenciasAlerta.map(item => {
                const esVencida = item.estado === 'vencida';
                const badgeText = esVencida ? `Vencida hace ${Math.abs(item.dias)} días (${item.fecha})` : `Vence en ${item.dias} días (${item.fecha})`;
                const badgeBg = esVencida ? '#FEE2E2' : '#FEF3C7';
                const badgeColor = esVencida ? '#991B1B' : '#92400E';

                return `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: white; border-radius: 8px; margin-top: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #E2E8F0;">
                        <div>
                            <strong style="color: #1E293B;">${item.nombre}</strong> (Licencia: <code style="background: #F1F5F9; padding: 2px 6px; border-radius: 4px; font-weight: 700;">${item.licencia}</code>)
                            <div style="font-size: 12px; margin-top: 3px;">
                                <span style="background: ${badgeBg}; color: ${badgeColor}; padding: 2px 8px; border-radius: 4px; font-weight: 700;">${badgeText}</span>
                            </div>
                        </div>
                        <button class="btn-primary" style="padding: 6px 12px; font-size: 12px; background: #2B3B70; border-radius: 6px; cursor: pointer;" onclick="app.notificarConductorLicencia(${item.conductor.id})">
                            Notificar Conductor
                        </button>
                    </div>
                `;
            }).join('');

            banner.innerHTML = `
                <div style="background: #FFFBEB; border: 1px solid #FCD34D; border-left: 5px solid #F59E0B; border-radius: 10px; padding: 16px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="font-size: 24px;"></span>
                        <div>
                            <h4 style="margin: 0; color: #92400E; font-size: 15px; font-weight: 700;">Alerta de Licencias por Vencer (1 Mes de Anticipación)</h4>
                            <p style="margin: 2px 0 0; color: #B45309; font-size: 13px;">
                                Hay <strong>${licenciasAlerta.length}</strong> conductor(es) cuya licencia está a punto de vencer (menos de 30 días) o ya se encuentra vencida.
                            </p>
                        </div>
                    </div>
                    <div style="margin-top: 10px;">
                        ${itemsHtml}
                    </div>
                </div>
            `;
        } else {
            banner.style.display = 'none';
            banner.innerHTML = '';
        }
    }

    // 2. Alerta visual SweetAlert preventiva al Administrador (solo cuando sea administrador y se encuentre en el panel de administración)
    if (this.isAdmin && this.currentView === 'admin' && licenciasAlerta.length > 0 && !this._alertaLicenciasAdminMostrada) {
        this._alertaLicenciasAdminMostrada = true;
        const listaNombres = licenciasAlerta.map(l => `• <b>${l.nombre}</b> (${l.licencia}): ${l.estado === 'vencida' ? 'Vencida' : `Vence en ${l.dias} días`}`).join('<br>');
        Swal.fire({
            icon: 'warning',
            title: 'Atención: Licencias por Vencer',
            html: `Se detectaron <b>${licenciasAlerta.length} conductor(es)</b> con licencia vencida o por vencer en menos de 30 días:<br><br><div style="text-align: left; background: #F8FAFC; padding: 10px; border-radius: 6px; font-size: 13px; line-height: 1.6;">${listaNombres}</div><br>Puedes enviarles notificación oficial desde la sección de <b>Conductores</b>.`,
            confirmButtonColor: '#2B3B70',
            confirmButtonText: 'Entendido'
        });
    }
 }

 async notificarConductorLicencia(conductorId) {
    try {
        const { data: conductor, error } = await supabaseClient
            .from('conductores')
            .select('*')
            .eq('id', conductorId)
            .single();

        if (error || !conductor) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'No se encontró la información del conductor.',
                confirmButtonColor: '#2B3B70'
            });
            return;
        }

        let nombreCompleto = conductor.nombre || '';
        if (conductor.ApellidoP) nombreCompleto += ' ' + conductor.ApellidoP;
        if (conductor.ApellidoM) nombreCompleto += ' ' + conductor.ApellidoM;

        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const fVenc = new Date(conductor.vencimiento_licencia + 'T00:00:00');
        const diffDias = Math.ceil((fVenc - hoy) / (1000 * 60 * 60 * 24));

        const mensajeDias = diffDias < 0 
            ? `se encuentra VENCIDA desde el ${conductor.vencimiento_licencia} (hace ${Math.abs(diffDias)} días)`
            : `está a punto de vencer el ${conductor.vencimiento_licencia} (en ${diffDias} días)`;

        const mensajeNotificacion = `Estimado(a) ${nombreCompleto}, Transportes Halcón le informa que su licencia de conducir (${conductor.licencia}) ${mensajeDias}. Es indispensable acudir a renovarla a la brevedad para mantener su estatus activo y asignación de viajes.`;

        const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(mensajeNotificacion)}`;

        Swal.fire({
            title: 'Notificar al Conductor',
            icon: 'info',
            html: `
                <div style="text-align: left; font-size: 14px;">
                    <p><strong>Conductor:</strong> ${nombreCompleto}</p>
                    <p><strong>Licencia:</strong> ${conductor.licencia}</p>
                    <p><strong>Vencimiento:</strong> ${conductor.vencimiento_licencia} (${diffDias < 0 ? '<span style="color:red; font-weight:bold;">Vencida</span>' : `<span style="color:#B45309; font-weight:bold;">Faltan ${diffDias} días</span>`})</p>
                    <div style="background: #F8FAFC; border: 1px solid #E2E8F0; padding: 12px; border-radius: 8px; margin-top: 10px;">
                        <strong>Mensaje oficial generado:</strong>
                        <p style="margin: 6px 0 0; color: #475569; font-style: italic; line-height: 1.4;">"${mensajeNotificacion}"</p>
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Enviar por WhatsApp / Mensaje',
            cancelButtonText: 'Cerrar',
            confirmButtonColor: '#25D366',
            cancelButtonColor: '#64748B'
        }).then(async (result) => {
            if (result.isConfirmed) {
                window.open(whatsappUrl, '_blank');
                await this.registrarBitacora('NOTIFICAR_LICENCIA', 'conductores', `Notificación enviada a conductor #${conductor.id} (${nombreCompleto}) por licencia ${diffDias < 0 ? 'vencida' : 'por vencer'}.`);
                Swal.fire({
                    icon: 'success',
                    title: 'Aviso Enviado',
                    text: 'El aviso de vencimiento fue generado y registrado en la bitácora del sistema.',
                    confirmButtonColor: '#2B3B70',
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        });

    } catch (e) {
        console.error("Error al notificar conductor:", e);
    }
 }
    // =========================================================================
// 1. GUARDAR SOCIO
// =========================================================================
async handleSocioSubmit(e) {
    if (e) e.preventDefault();
    const nombre = document.getElementById('socio-nombre')?.value;
    const concesiones = parseInt(document.getElementById('socio-concesiones')?.value || 0);
    const participacion = parseFloat(document.getElementById('socio-participacion')?.value || 0);

    const { data, error } = await supabaseClient.from('socios').insert([{ 
        nombre, concesiones, participacion 
    }]);

    if (error) { alert("Error al guardar socio: " + error.message); return; }
    alert("Socio registrado.");
    this.closeAdminModal('modal-socio');
}

// =========================================================================
// 2. GUARDAR UNIDAD (Autobús) - ¡OJO AQUÍ! Incluye la relación con socio
// =========================================================================
async handleBusSubmit(e) {
    if (e) e.preventDefault();
    
    // Asumimos que tienes un select en tu modal para elegir el socio
    const socio_id = document.getElementById('bus-socio-id')?.value; 
    const numero_eco = document.getElementById('bus-numero')?.value;
    const placa = document.getElementById('bus-placas')?.value;
    const capacidad = parseInt(document.getElementById('bus-capacidad')?.value);
    const servicio = document.getElementById('bus-servicio')?.value; // "Ejecutivo", "Primera", etc.

    const { data, error } = await supabaseClient.from('unidades').insert([{ 
        numero_eco, placa, capacidad, servicio, socio_id 
    }]);

    if (error) { alert("Error al guardar unidad: " + error.message); return; }
    alert("Unidad registrada.");
    this.closeAdminModal('modal-bus');
}

// =========================================================================
// 3. GUARDAR CONDUCTOR
// =========================================================================
async handleConductorSubmit(e) {
    if (e) e.preventDefault();
    
    const nombre = document.getElementById('conductor-nombre')?.value;
    const licencia = document.getElementById('conductor-licencia')?.value;
    const vencimiento_licencia = document.getElementById('conductor-vencimiento')?.value;

    const { data, error } = await supabaseClient.from('conductores').insert([{ 
        nombre, licencia, vencimiento_licencia 
    }]);

    if (error) { alert("Error al guardar conductor: " + error.message); return; }
    alert("Conductor registrado.");
    this.closeAdminModal('modal-conductor');
    }

    

    toggleNavForLogin(isLoggedIn) {
        const loginLink = document.getElementById('nav-login-link');
        const logoutLink = document.getElementById('nav-logout-link');
        const tripsLink = document.getElementById('nav-trips-link');
        const perfilLink = document.getElementById('nav-perfil-link');
        const helpLink = document.getElementById('nav-help-link');
        const adminLink = document.getElementById('nav-admin-link');
        const cajeroLink = document.getElementById('nav-cajero-link');
        const monitoreoLink = document.getElementById('nav-monitoreo-link');
        
        if (loginLink) loginLink.style.display = isLoggedIn ? 'none' : 'inline-block';
        if (logoutLink) logoutLink.style.display = isLoggedIn ? 'inline-block' : 'none';
        
        if (this.isCajero) {
            if (tripsLink) tripsLink.style.display = 'none';
            if (perfilLink) perfilLink.style.display = 'none';
            if (helpLink) helpLink.style.display = 'none';
            if (adminLink) adminLink.style.display = 'none';
            if (cajeroLink) cajeroLink.style.display = 'inline-block';
            if (monitoreoLink) monitoreoLink.style.display = 'none';
        } else if (this.isAdmin) {
            if (tripsLink) tripsLink.style.display = 'none';
            if (perfilLink) perfilLink.style.display = 'none';
            if (helpLink) helpLink.style.display = 'none';
            if (adminLink) adminLink.style.display = 'inline-block';
            if (cajeroLink) cajeroLink.style.display = 'none';
            if (monitoreoLink) monitoreoLink.style.display = 'inline-block';
        } else {
            if (tripsLink) tripsLink.style.display = isLoggedIn ? 'inline-block' : 'none';
            if (perfilLink) perfilLink.style.display = isLoggedIn ? 'inline-block' : 'none';
            if (helpLink) helpLink.style.display = 'inline-block';
            if (adminLink) adminLink.style.display = 'none';
            if (cajeroLink) cajeroLink.style.display = 'none';
            if (monitoreoLink) monitoreoLink.style.display = isLoggedIn ? 'inline-block' : 'none';
        }
    }

    submitPassengerInfo() {
        const count = this.tripDetails.pasajeros || 1;
        const sharedEmailEl = document.getElementById('pass-shared-email');
        const errSharedEmailEl = document.getElementById('err-shared-email');
        
        let esValido = true;
        let primerElementoInvalido = null;

        // 1. Validar correo compartido (un correo para todos)
        if (!this.validarCampoEmail(sharedEmailEl, errSharedEmailEl)) {
            esValido = false;
            primerElementoInvalido = sharedEmailEl;
        }

        const sharedEmail = sharedEmailEl ? sharedEmailEl.value.trim() : '';
        const tempPassengers = [];

        // 2. Validar cada pasajero
        for (let i = 0; i < count; i++) {
            const nameEl = document.getElementById(`pass-name-${i}`);
            const errNameEl = document.getElementById(`err-name-${i}`);
            const apPEl = document.getElementById(`pass-apellidoP-${i}`);
            const errApPEl = document.getElementById(`err-apellidoP-${i}`);
            const apMEl = document.getElementById(`pass-apellidoM-${i}`);
            const errApMEl = document.getElementById(`err-apellidoM-${i}`);
            const phoneEl = document.getElementById(`pass-phone-${i}`);
            const errPhoneEl = document.getElementById(`err-phone-${i}`);
            const typeEl = document.getElementById(`pass-type-${i}`);

            const vName = this.validarCampoTexto(nameEl, errNameEl, 'nombre', 2);
            const vApP = this.validarCampoTexto(apPEl, errApPEl, 'apellido paterno', 2);
            const vApM = this.validarCampoTexto(apMEl, errApMEl, 'apellido materno', 2);
            const vPhone = this.validarCampoTelefono(phoneEl, errPhoneEl);

            if (!vName && !primerElementoInvalido) primerElementoInvalido = nameEl;
            if (!vApP && !primerElementoInvalido) primerElementoInvalido = apPEl;
            if (!vApM && !primerElementoInvalido) primerElementoInvalido = apMEl;
            if (!vPhone && !primerElementoInvalido) primerElementoInvalido = phoneEl;

            if (!vName || !vApP || !vApM || !vPhone) {
                esValido = false;
            }

            if (nameEl && apPEl && apMEl && phoneEl && typeEl) {
                const formattedName = this.formatearNombrePropio(nameEl.value);
                const formattedApP = this.formatearNombrePropio(apPEl.value);
                const formattedApM = this.formatearNombrePropio(apMEl.value);

                // Asegurar que los inputs reflejen el formato limpio
                nameEl.value = formattedName;
                apPEl.value = formattedApP;
                apMEl.value = formattedApM;

                tempPassengers.push({
                    name: formattedName,
                    ApellidoP: formattedApP,
                    ApellidoM: formattedApM,
                    email: sharedEmail, // Un solo correo aplicado a todos los pasajeros
                    phone: phoneEl.value.trim(),
                    type: typeEl.value,
                    seat: this.selectedSeats[i] || 'N/A'
                });
            }
        }

        if (!esValido) {
            if (primerElementoInvalido) {
                primerElementoInvalido.focus();
                primerElementoInvalido.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        this.tripDetails.passengerInfo = tempPassengers;
        this.tripDetails.contactoEmail = sharedEmail;

        this.navigate('checkout');
    }

    // Upload PDF blob to Supabase Storage and return public URL
    async _uploadPDFToStorage(pdfBlob, filename) {
        if (typeof supabaseClient === 'undefined') throw new Error('Supabase not loaded');
        const path = `tickets/${Date.now()}_${filename}`;
        const { error: uploadErr } = await supabaseClient.storage
            .from('boletos')
            .upload(path, pdfBlob, { contentType: 'application/pdf', upsert: true });
        if (uploadErr) throw new Error('Storage upload failed: ' + uploadErr.message);
        const { data: urlData } = supabaseClient.storage.from('boletos').getPublicUrl(path);
        return urlData.publicUrl;
    }

    async _sendViaEmailJS(templateId, toEmail, templateParams, pdfBlob, pdfFilename) {
        if (typeof emailjs === 'undefined') throw new Error('EmailJS library not loaded');

        // Upload PDF to Supabase Storage → get public download URL
        let pdfUrl = '';
        try {
            pdfUrl = await this._uploadPDFToStorage(pdfBlob, pdfFilename);
            console.log('PDF uploaded to Storage:', pdfUrl);
        } catch (storageErr) {
            console.warn('Storage upload failed, sending without PDF link:', storageErr);
        }

        const params = {
            ...templateParams,
            to_email: toEmail,
            pdf_url: pdfUrl,          // download link in email template
            pdf_filename: pdfFilename
        };
        const response = await emailjs.send(EMAILJS_SERVICE_ID, templateId, params);
        console.log('EmailJS response:', response);
        return response;
    }

    downloadPDF() {
        const ticketElement = document.getElementById('tickets-confirmation-wrapper') || document.querySelector('.ticket-container');
        if (!ticketElement) return;

        // Hide buttons for PDF
        const actions = document.querySelector('.confirmation-actions-container') || document.querySelector('.ticket-actions');
        if (actions) actions.style.display = 'none';

        const opt = {
            margin:       0.3,
            filename:     'Boletos_Halcon.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        // If html2pdf is available
        if (typeof html2pdf !== 'undefined') {
            html2pdf().set(opt).from(ticketElement).save().then(() => {
                if (actions) actions.style.display = 'flex';
            });
        } else {
            alert('Error: La librería para generar PDF no está disponible.');
            if (actions) actions.style.display = 'flex';
        }
    }

    // ─── Helper: convert Blob to base64 string ───────────────────────────────
    _blobToBase64(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload  = () => resolve(reader.result.split(',')[1]); // strip data URI prefix
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }



    async sendEmail() {
        const en = this.currentLang === 'en';

        // ── 1. Get user email from DB (pre-fill prompt) ──────────────────────
        const userId = localStorage.getItem('usuario_id_activo');
        let defaultEmail = '';
        if (userId && typeof supabaseClient !== 'undefined') {
            try {
                const { data } = await supabaseClient
                    .from('usuarios')
                    .select('email')
                    .eq('id', parseInt(userId, 10))
                    .maybeSingle();
                if (data) defaultEmail = data.email;
            } catch (e) { console.error('Error fetching user email:', e); }
        }
        if (!defaultEmail && this.tripDetails && this.tripDetails.contactoEmail) {
            defaultEmail = this.tripDetails.contactoEmail;
        }

        // ── 2. Ask for destination email ─────────────────────────────────────
        const { value: emailTarget, isConfirmed } = await Swal.fire({
            title: en ? 'Send Ticket by Email' : 'Enviar Boleto por Correo',
            text: en
                ? 'Enter the email address to send your ticket PDF:'
                : 'Ingresa el correo electrónico al que enviaremos el PDF del boleto:',
            input: 'email',
            inputValue: defaultEmail,
            inputPlaceholder: en ? 'e.g. name@example.com' : 'Ej. correo@ejemplo.com',
            showCancelButton: true,
            confirmButtonText: en ? 'Send' : 'Enviar',
            cancelButtonText: en ? 'Cancel' : 'Cancelar',
            confirmButtonColor: '#2B3B70',
            cancelButtonColor: '#64748B',
            inputValidator: (value) => {
                const v = (value || '').trim();
                if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
                    return en ? 'Please enter a valid email address.' : 'Ingresa un correo electrónico válido.';
                }
                return null;
            }
        });
        if (!isConfirmed || !emailTarget) return;

        const emailClean = emailTarget.trim().toLowerCase();

        // ── 3. Find ticket element & collect data ────────────────────────────
        const ticketElement = document.getElementById('tickets-confirmation-wrapper') || document.querySelector('.ticket-container');
        if (!ticketElement) {
            Swal.fire({ icon: 'error', title: 'Error', text: en ? 'Error: ticket not found on page.' : 'Error: no se encontró el boleto en pantalla.', confirmButtonColor: '#2B3B70' });
            return;
        }

        const actions = document.querySelector('.confirmation-actions-container') || document.querySelector('.ticket-actions');
        if (actions) actions.style.display = 'none';

        // Gather ticket data from tripDetails
        const td = this.tripDetails || {};
        const passengerName = (td.passengerInfo && td.passengerInfo.length > 0)
            ? td.passengerInfo.map(p => p.name).join(', ')
            : (td.pasajeroNombre || (en ? 'Passenger' : 'Pasajero'));
        const ruta   = `${td.origen || ''} → ${td.destino || ''}`;
        const fecha  = td.fecha  || '';
        const seats  = td.selectedSeats ? td.selectedSeats.map(s => `#${s}`).join(', ') : '';
        const precio = td.precioPagado ? this.formatCurrency(td.precioPagado) : '';
        // Obtener el folio dinámico real que se muestra en el boleto (y que es el ID en la base de datos)
        const folioEl = document.getElementById('ticket-folio');
        let folio = '';
        if (folioEl && folioEl.textContent) {
            folio = folioEl.textContent.replace('Folio:', '').replace('Reference:', '').trim();
        }
        if (!folio) {
            const seatsStr = (this.selectedSeats && this.selectedSeats.length > 0)
                ? this.selectedSeats.join(', ')
                : (JSON.parse(localStorage.getItem('asiento_respaldo')) || [1]).join(', ');
            const abrevs = { 'Oaxaca, Oax.': 'OAX', 'Ciudad de México': 'CDMX', 'San Pablo Huixtepec': 'SPH' };
            const origAb = abrevs[td.origen] || (td.origen || '').split(',')[0].trim().toUpperCase().slice(0, 3);
            const destAb = abrevs[td.destino] || (td.destino || '').split(',')[0].trim().toUpperCase().slice(0, 3);
            const routePart = `${origAb}${destAb}`;
            const datePart = (td.fecha || '').replace(/-/g, '');
            const seatPart = seatsStr.replace(/#/g, '').replace(/,\s*/g, '-');
            folio = `HLCN-${routePart}-${datePart}-A${seatPart}`;
        }

        // ── 4. Generate PDF as base64 ────────────────────────────────────────
        if (typeof html2pdf === 'undefined') {
            Swal.fire({ icon: 'error', title: 'Error', text: en ? 'PDF library not loaded.' : 'Librería de PDF no disponible.', confirmButtonColor: '#2B3B70' });
            if (actions) actions.style.display = 'block';
            return;
        }

        try {
            const opt = {
                margin: 0.2,
                filename: 'boleto-halcon.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
                jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
            };

            const pdfBlob = await html2pdf().set(opt).from(ticketElement).output('blob');
            console.log('PDF generado, tamaño:', pdfBlob.size, 'bytes');

            // ── 5. Upload to Storage & send via EmailJS ──────────────────────
            await this._sendViaEmailJS(
                EMAILJS_TICKET_TPL,
                emailClean,
                {
                    nombre_pasajero: passengerName,
                    ruta,
                    fecha,
                    asientos: seats,
                    precio,
                    folio
                },
                pdfBlob,
                'boleto-halcon.pdf'
            );

            alert(en
                ? `Ticket PDF sent successfully to ${emailClean}!`
                : `¡PDF del boleto enviado exitosamente a ${emailClean}!`);

        } catch (err) {
            console.error('Error sending email:', err);
            alert(en
                ? `Error sending email: ${err.message || err}`
                : `Error al enviar el correo: ${err.message || err}`);
        } finally {
            if (actions) actions.style.display = 'flex';
        }
    }

    

    

 


    actualizarIdConductorAutomatico() {
        const mode = document.getElementById('conductor-mode')?.value;
        if (mode !== 'add') return;
        const idInput = document.getElementById('conductor-id');
        if (!idInput) return;

        const nombre = document.getElementById('conductor-nombre')?.value || '';
        const apellidoP = document.getElementById('conductor-apellidoP')?.value || '';

        if (!this._conductorIdSuffix) {
            this._conductorIdSuffix = Math.floor(100 + Math.random() * 900);
        }

        const c1 = this.obtenerCodigoLetra(nombre);
        const c2 = this.obtenerCodigoLetra(apellidoP);
        idInput.value = parseInt(`2${c1}${c2}${this._conductorIdSuffix}`, 10);
    }

    openConductorModal(mode, btn = null) {
        this.openAdminModal('modal-conductor');
        const modeInput = document.getElementById('conductor-mode');
        const idInput = document.getElementById('conductor-id');
        const nombreInput = document.getElementById('conductor-nombre');
        const apellidoPInput = document.getElementById('conductor-apellidoP');
        const apellidoMInput = document.getElementById('conductor-apellidoM');
        const licenciaInput = document.getElementById('conductor-licencia');
        const vencimientoInput = document.getElementById('conductor-vencimiento');
        const estadoInput = document.getElementById('conductor-estado');
        const titleEl = document.getElementById('modal-conductor-title');
        const idHelp = document.getElementById('conductor-id-help');

        if (modeInput) modeInput.value = mode;

        if (mode === 'add') {
            if (titleEl) titleEl.textContent = this.currentLang === 'en' ? 'Add Driver' : 'Agregar Conductor';
            document.getElementById('form-conductor')?.reset();

            // Generar ID único automático inicial
            this._conductorIdSuffix = Math.floor(100 + Math.random() * 900);
            if (idInput) {
                idInput.setAttribute('readonly', 'true');
                idInput.value = parseInt(`20000${this._conductorIdSuffix}`, 10);
            }
            if (idHelp) {
                idHelp.textContent = this.currentLang === 'en' ? 'Generated automatically' : 'Generado automáticamente con iniciales y código';
                idHelp.style.display = 'block';
            }

            // Habilitar todos los campos para nuevo conductor
            [nombreInput, apellidoPInput, apellidoMInput, licenciaInput, vencimientoInput, estadoInput].forEach(el => {
                if (el) {
                    el.removeAttribute('disabled');
                    el.removeAttribute('readonly');
                    el.style.backgroundColor = '';
                    el.style.cursor = '';
                    el.title = '';
                }
            });
            if (estadoInput) estadoInput.value = 'Activo';

        } else if (mode === 'edit' && btn) {
            if (titleEl) titleEl.textContent = this.currentLang === 'en' ? 'Edit Driver' : 'Editar Conductor';
            
            // ID es de sólo lectura y jamás se edita
            if (idInput) idInput.setAttribute('readonly', 'true');
            if (idHelp) {
                idHelp.textContent = this.currentLang === 'en' ? 'Immutable ID' : 'ID no modificable';
                idHelp.style.display = 'block';
            }

            // En modo edición: DESHABILITAR campos de identidad del conductor
            const motivoBloqueo = this.currentLang === 'en'
                ? 'Identity cannot be modified. Only license, expiration date and status can be updated.'
                : 'La identidad del conductor no se puede modificar. Solo se pueden actualizar la licencia, vigencia y estado.';

            [nombreInput, apellidoPInput, apellidoMInput].forEach(el => {
                if (el) {
                    el.setAttribute('disabled', 'true');
                    el.style.backgroundColor = '#F1F5F9';
                    el.style.cursor = 'not-allowed';
                    el.title = motivoBloqueo;
                }
            });

            // Los campos operativos sí se pueden modificar
            [licenciaInput, vencimientoInput, estadoInput].forEach(el => {
                if (el) {
                    el.removeAttribute('disabled');
                    el.style.backgroundColor = '';
                    el.style.cursor = '';
                    el.title = '';
                }
            });

            let id = null;
            if (btn instanceof HTMLElement) {
                const row = btn.closest('tr');
                if (row) id = row.cells[0].textContent.trim();
            } else {
                id = btn;
            }

            if (id) {
                if (idInput) idInput.value = id;
                supabaseClient
                    .from('conductores')
                    .select('*')
                    .eq('id', id)
                    .single()
                    .then(({ data, error }) => {
                        if (!error && data) {
                            if (nombreInput) nombreInput.value = data.nombre || '';
                            if (apellidoPInput) apellidoPInput.value = data.ApellidoP || '';
                            if (apellidoMInput) apellidoMInput.value = data.ApellidoM || '';
                            if (licenciaInput) licenciaInput.value = data.licencia || '';
                            if (vencimientoInput) vencimientoInput.value = data.vencimiento_licencia || '';
                            if (estadoInput) estadoInput.value = data.estado || 'Activo';
                        } else {
                            console.error("Error al cargar datos del conductor:", error);
                        }
                    });
            }
        }
    }

    async saveConductor() {
        console.log("Guardando conductor en Supabase...");
        
        const mode = document.getElementById('conductor-mode')?.value;
        const idVal = document.getElementById('conductor-id')?.value;
        const nombre = (document.getElementById('conductor-nombre')?.value || '').trim();
        const apellidoP = (document.getElementById('conductor-apellidoP')?.value || '').trim();
        const apellidoM = (document.getElementById('conductor-apellidoM')?.value || '').trim();
        const licencia = (document.getElementById('conductor-licencia')?.value || '').trim();
        const vencimiento_licencia = document.getElementById('conductor-vencimiento')?.value;
        const estado = document.getElementById('conductor-estado')?.value || 'Activo';

        const normalizar = (str) => (str || '').trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        if (mode === 'add') {
            if (!nombre || !licencia || !vencimiento_licencia) {
                Swal.fire({
                    icon: 'warning',
                    title: this.currentLang === 'en' ? 'Required Fields' : 'Campos requeridos',
                    text: this.currentLang === 'en' ? 'Please fill in all required driver fields.' : 'Por favor completa los campos obligatorios del conductor (nombre, licencia y vencimiento).',
                    confirmButtonColor: '#2B3B70'
                });
                return;
            }

            // --- VALIDACIÓN DE DUPLICADOS EN CONDUCTORES ---
            const { data: condExistentes, error: errCheck } = await supabaseClient
                .from('conductores')
                .select('id, nombre, ApellidoP, ApellidoM, licencia');

            if (!errCheck && condExistentes) {
                // 1. Validar por Licencia
                const normLic = normalizar(licencia);
                const dupLic = condExistentes.find(c => normalizar(c.licencia) === normLic);
                if (dupLic) {
                    Swal.fire({
                        icon: 'warning',
                        title: this.currentLang === 'en' ? 'License in use' : 'Licencia ya registrada',
                        text: this.currentLang === 'en'
                            ? `The license "${licencia}" is already registered for driver ID #${dupLic.id}.`
                            : `La licencia "${licencia}" ya se encuentra registrada para el conductor ID #${dupLic.id}. No se permiten licencias duplicadas.`,
                        confirmButtonColor: '#2B3B70'
                    });
                    return;
                }

                // 2. Validar por Nombre Completo
                const nNombre = normalizar(nombre);
                const nPaterno = normalizar(apellidoP);
                const nMaterno = normalizar(apellidoM);
                const dupNombre = condExistentes.find(c => {
                    const cNom = normalizar(c.nombre);
                    const cPat = normalizar(c.ApellidoP);
                    const cMat = normalizar(c.ApellidoM);
                    if (nMaterno && cMat) {
                        return cNom === nNombre && cPat === nPaterno && cMat === nMaterno;
                    }
                    return cNom === nNombre && cPat === nPaterno;
                });

                if (dupNombre) {
                    Swal.fire({
                        icon: 'warning',
                        title: this.currentLang === 'en' ? 'Driver already registered' : 'Conductor ya registrado',
                        text: this.currentLang === 'en'
                            ? `A driver with name "${nombre} ${apellidoP} ${apellidoM}" (ID: #${dupNombre.id}) is already registered. Duplicates are not allowed.`
                            : `Ya existe un conductor registrado con el nombre "${nombre} ${apellidoP} ${apellidoM}" (ID: #${dupNombre.id}). No se permite registrar a la misma persona dos veces.`,
                        confirmButtonColor: '#2B3B70'
                    });
                    return;
                }
            }

            // Generar ID único numérico automático
            let finalId = parseInt(idVal, 10);
            if (isNaN(finalId) || finalId <= 0) {
                const c1 = this.obtenerCodigoLetra(nombre);
                const c2 = this.obtenerCodigoLetra(apellidoP);
                finalId = parseInt(`2${c1}${c2}${this._conductorIdSuffix || Math.floor(100 + Math.random() * 900)}`, 10);
            }

            // Garantizar unicidad de ID en la BD
            let idValido = false;
            let intentos = 0;
            while (!idValido && intentos < 10) {
                intentos++;
                const { data: existeId } = await supabaseClient.from('conductores').select('id').eq('id', finalId).limit(1);
                if (!existeId || existeId.length === 0) {
                    idValido = true;
                } else {
                    this._conductorIdSuffix = Math.floor(100 + Math.random() * 900);
                    const c1 = this.obtenerCodigoLetra(nombre);
                    const c2 = this.obtenerCodigoLetra(apellidoP);
                    finalId = parseInt(`2${c1}${c2}${this._conductorIdSuffix}`, 10);
                }
            }

            const nuevoConductor = { 
                id: finalId,
                nombre, 
                ApellidoP: apellidoP, 
                ApellidoM: apellidoM, 
                licencia, 
                vencimiento_licencia, 
                estado 
            };

            const { error: errInsert } = await supabaseClient.from('conductores').insert([nuevoConductor]);
            if (errInsert) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: "Error al registrar conductor: " + errInsert.message,
                    confirmButtonColor: '#2B3B70'
                });
                return;
            }

            Swal.fire({
                icon: 'success',
                title: this.currentLang === 'en' ? 'Driver Registered' : 'Conductor Registrado',
                text: this.currentLang === 'en' ? `Driver registered with ID #${finalId}.` : `Conductor registrado exitosamente con ID #${finalId}.`,
                confirmButtonColor: '#2B3B70',
                timer: 2000,
                showConfirmButton: false
            });
            await this.registrarBitacora('INSERT', 'conductores', `Registro de nuevo conductor ID ${finalId}: ${nombre} (Lic: ${licencia})`);

        } else if (mode === 'edit') {
            const id = parseInt(idVal, 10);
            if (isNaN(id)) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'ID de conductor no válido para actualización.',
                    confirmButtonColor: '#2B3B70'
                });
                return;
            }

            // Validar que la nueva licencia no pertenezca a OTRO conductor
            if (licencia) {
                const { data: otraLicencia } = await supabaseClient
                    .from('conductores')
                    .select('id, nombre, licencia')
                    .neq('id', id);

                if (otraLicencia) {
                    const normLic = normalizar(licencia);
                    const duplicada = otraLicencia.find(c => normalizar(c.licencia) === normLic);
                    if (duplicada) {
                        Swal.fire({
                            icon: 'warning',
                            title: this.currentLang === 'en' ? 'License in use' : 'Licencia en uso',
                            text: this.currentLang === 'en'
                                ? `The license "${licencia}" is already registered for another driver (ID: #${duplicada.id}).`
                                : `La licencia "${licencia}" ya está en uso por otro conductor (ID: #${duplicada.id}).`,
                            confirmButtonColor: '#2B3B70'
                        });
                        return;
                    }
                }
            }

            // En modo edición SOLO se actualizan los datos operativos (licencia, vigencia y estado)
            const datosActualizables = {
                licencia,
                vencimiento_licencia,
                estado
            };

            const { error: errUpdate } = await supabaseClient
                .from('conductores')
                .update(datosActualizables)
                .eq('id', id);

            if (errUpdate) {
                console.error("Error al procesar conductor:", errUpdate.message);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: "Error al actualizar conductor: " + errUpdate.message,
                    confirmButtonColor: '#2B3B70'
                });
                return;
            }

            Swal.fire({
                icon: 'success',
                title: this.currentLang === 'en' ? 'Driver Updated' : 'Conductor Actualizado',
                text: this.currentLang === 'en' ? 'Driver details updated successfully.' : 'Datos del conductor actualizados exitosamente.',
                confirmButtonColor: '#2B3B70',
                timer: 1800,
                showConfirmButton: false
            });
            await this.registrarBitacora('UPDATE', 'conductores', `Actualización operativa de conductor ID ${id} (Lic: ${licencia}, Estado: ${estado})`);
        }

        document.getElementById('form-conductor')?.reset();
        this.closeAdminModal('modal-conductor');
        this.cargarDatosAdmin();
    }

    async openViajeModal(mode, viajeId = null) {
        this.openAdminModal('modal-viaje');
        const modeInput = document.getElementById('viaje-mode');
        const idInput = document.getElementById('viaje-id');
        const titleEl = document.getElementById('modal-viaje-title');
        if (modeInput) modeInput.value = mode;

        // Cargar selects dinámicos
        const [rutasRes, unidadesRes, conductoresRes] = await Promise.all([
            supabaseClient.from('rutas').select('id, origen, destino'),
            supabaseClient.from('unidades').select('id, numero_eco, placa, estado'),
            supabaseClient.from('conductores').select('id, nombre, ApellidoP, ApellidoM, vencimiento_licencia, estado')
        ]);

        const selRuta = document.getElementById('viaje-ruta-id');
        const selUnidad = document.getElementById('viaje-unidad-id');
        const selConductor = document.getElementById('viaje-conductor-id');

        if (selRuta && rutasRes.data) {
            selRuta.innerHTML = '<option value="" disabled>Selecciona una ruta</option>' +
                rutasRes.data.map(r => `<option value="${r.id}">${r.origen} → ${r.destino}</option>`).join('');
        }
        if (selUnidad && unidadesRes.data) {
            selUnidad.innerHTML = '<option value="" disabled>Selecciona una unidad</option>' +
                unidadesRes.data.map(u => {
                    const enMant = u.estado === 'En Mantenimiento' || u.estado === 'Inactivo';
                    const etiqueta = enMant ? `${u.numero_eco} - ${u.placa} (En Mantenimiento)` : `${u.numero_eco} - ${u.placa}`;
                    return `<option value="${u.id}" ${enMant ? 'disabled style="color: #94A3B8;"' : ''}>${etiqueta}</option>`;
                }).join('');
        }
        if (selConductor && conductoresRes.data) {
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);
            selConductor.innerHTML = '<option value="" disabled>Selecciona un conductor</option>' +
                conductoresRes.data.map(c => {
                    let full = c.nombre || '';
                    if (c.ApellidoP) full += ' ' + c.ApellidoP;
                    if (c.ApellidoM) full += ' ' + c.ApellidoM;

                    let aviso = '';
                    let bloq = false;
                    if (c.vencimiento_licencia) {
                        const fVenc = new Date(c.vencimiento_licencia + 'T00:00:00');
                        const diff = Math.ceil((fVenc - hoy) / (1000 * 60 * 60 * 24));
                        if (diff < 0) {
                            aviso = ' (Licencia Vencida)';
                            bloq = true;
                        } else if (diff <= 30) {
                            aviso = ` (Lic. vence en ${diff}d)`;
                        }
                    }
                    if (c.estado === 'Inactivo') {
                        aviso += ' [Inactivo]';
                        bloq = true;
                    }
                    return `<option value="${c.id}" ${bloq ? 'disabled style="color: #94A3B8;"' : ''}>${full}${aviso}</option>`;
                }).join('');
        }

        if (mode === 'add') {
            if (titleEl) titleEl.textContent = 'Agregar Viaje';
            if (idInput) idInput.value = '';
            document.getElementById('form-viaje').reset();
            document.getElementById('viaje-capacidad').value = 40;
            // Set default price for Local service
            const priceEl = document.getElementById('viaje-precio');
            if (priceEl) priceEl.value = '40.00';
        } else if (mode === 'edit' && viajeId) {
            if (titleEl) titleEl.textContent = 'Editar Viaje';
            if (idInput) idInput.value = viajeId;
            // Cargar datos del viaje desde Supabase
            const { data: v } = await supabaseClient.from('viajes').select('*').eq('id', viajeId).single();
            if (v) {
                if (selRuta) selRuta.value = v.ruta_id;
                if (selUnidad) selUnidad.value = v.unidad_id;
                if (selConductor) selConductor.value = v.conductor_id;
                document.getElementById('viaje-fecha').value = v.fecha_salida;
                document.getElementById('viaje-hora-salida').value = v.hora_salida ? v.hora_salida.slice(0,5) : '';
                document.getElementById('viaje-hora-llegada').value = v.hora_llegada ? v.hora_llegada.slice(0,5) : '';
                document.getElementById('viaje-servicio').value = v.tipo_servicio;
                document.getElementById('viaje-precio').value = v.precio;
                document.getElementById('viaje-estado').value = v.estado;
                document.getElementById('viaje-capacidad').value = v.capacidad;
            }
        }
    }

    async saveViaje() {
        const mode = document.getElementById('viaje-mode').value;
        const viajeId = document.getElementById('viaje-id').value;

        const datosViaje = {
            ruta_id: parseInt(document.getElementById('viaje-ruta-id').value),
            unidad_id: parseInt(document.getElementById('viaje-unidad-id').value),
            conductor_id: parseInt(document.getElementById('viaje-conductor-id').value),
            fecha_salida: document.getElementById('viaje-fecha').value,
            hora_salida: document.getElementById('viaje-hora-salida').value,
            hora_llegada: document.getElementById('viaje-hora-llegada').value,
            tipo_servicio: document.getElementById('viaje-servicio').value,
            precio: parseFloat(document.getElementById('viaje-precio').value),
            estado: document.getElementById('viaje-estado').value,
            capacidad: parseInt(document.getElementById('viaje-capacidad').value)
        };

        try {
            let error;
            if (mode === 'add') {
                const res = await supabaseClient.from('viajes').insert([datosViaje]);
                error = res.error;
            } else {
                const res = await supabaseClient.from('viajes').update(datosViaje).eq('id', parseInt(viajeId));
                error = res.error;
            }

            if (error) throw error;

            alert(mode === 'add' ? 'Viaje agregado exitosamente.' : 'Viaje actualizado.');
            await this.registrarBitacora(
                mode === 'add' ? 'INSERT' : 'UPDATE',
                'viajes',
                mode === 'add' ? `Creación de nuevo viaje Ruta ${datosViaje.ruta_id}, Unidad ${datosViaje.unidad_id}` : `Actualización de viaje ID ${viajeId}`
            );
            document.getElementById('form-viaje').reset();
            this.closeAdminModal('modal-viaje');
            this.cargarDatosAdmin();
        } catch (err) {
            console.error('Error al guardar viaje:', err.message);
            alert('Error: ' + err.message);
        }
    }

    onViajeServicioChange(servicio) {
        const precioEl = document.getElementById('viaje-precio');
        if (!precioEl) return;
        if (servicio === 'Local') {
            precioEl.value = '40.00';
        } else if (servicio === 'División México') {
            precioEl.value = '480.00';
        }
    }

    async descargarReciboDevolucion(id) {
        console.log("Solicitando descarga de recibo de devolución para boleto ID:", id);
        try {
            const { data: boleto, error: fetchErr } = await supabaseClient
                .from('boletos')
                .select('*, viajes(fecha_salida, hora_salida, tipo_servicio, rutas(origen, destino))')
                .eq('id', id)
                .single();
                
            if (fetchErr) throw fetchErr;
            if (!boleto) throw new Error("Boleto no encontrado.");

            await this.descargarReciboDevolucionConDatos(boleto);
        } catch (err) {
            console.error("Error al descargar recibo de devolución:", err);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: "Error al descargar recibo: " + err.message,
                confirmButtonColor: '#2B3B70'
            });
        }
    }

    async descargarReciboDevolucionConDatos(boleto) {
        const dateNow = new Date();
        const formattedDate = dateNow.toLocaleString(this.currentLang === 'en' ? 'en-US' : 'es-MX', {
            year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit'
        });

        const viaje = boleto.viajes || {};
        const ruta = viaje.rutas || {};
        const precioOriginal = parseFloat(boleto.precio_pagado || 0).toFixed(2);
        const folio = `HAL-REF-${boleto.id}-${Math.floor(1000 + Math.random() * 9000)}`;

        const isEn = this.currentLang === 'en';

        const servicioText = (() => {
            const rawServ = viaje.tipo_servicio || 'Local';
            if (isEn) {
                if (rawServ === 'División México') return 'Mexico Division';
                if (rawServ === 'División Huixtepec') return 'Huixtepec Division';
            }
            return rawServ;
        })();

        const pasajeroNombreCompleto = (() => {
            let partes = [];
            if (boleto.nombre_pasajero) partes.push(boleto.nombre_pasajero);
            if (boleto.ApellidoP) partes.push(boleto.ApellidoP);
            if (boleto.ApellidoM) partes.push(boleto.ApellidoM);
            return partes.length > 0 ? partes.join(' ') : (isEn ? 'Main Account Holder' : 'Titular de la Cuenta');
        })();

        const receiptElement = document.createElement('div');
        receiptElement.style.padding = '12px 18px';
        receiptElement.style.fontFamily = "'Inter', 'Helvetica Neue', Arial, sans-serif";
        receiptElement.style.color = '#334155';
        receiptElement.style.backgroundColor = '#FFFFFF';
        receiptElement.style.maxWidth = '720px';
        receiptElement.style.margin = '0 auto';
        receiptElement.style.border = '1px solid #e2e8f0';
        receiptElement.style.borderRadius = '12px';
        receiptElement.style.boxShadow = '0 8px 20px rgba(0,0,0,0.03)';
        receiptElement.style.fontSize = '11px';
        receiptElement.style.lineHeight = '1.3';

        receiptElement.innerHTML = `
            <!-- Encabezado / Header -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #2B3B70; padding-bottom: 4px; margin-bottom: 6px;">
                <div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <!-- Logo Oficial -->
                        <img src="logo-halcon.png" alt="Autobuses Halcón" style="width: 35px; height: 35px; border-radius: 50%; object-fit: cover; box-shadow: 0 3px 8px rgba(0,0,0,0.1);">
                        <div>
                            <h1 style="margin: 0; font-size: 15px; font-weight: 800; color: #2B3B70; letter-spacing: 0.5px; font-family: 'Outfit', sans-serif;">AUTOBUSES HALCÓN</h1>
                            <p style="margin: 1px 0 0 0; font-size: 8px; color: #7B8794; font-weight: 600; text-transform: uppercase;">${isEn ? 'Official Refund Receipt' : 'Comprobante Oficial de Reembolso'}</p>
                        </div>
                    </div>
                </div>
                <div style="text-align: right;">
                    <span style="display: inline-block; background-color: #d1fae5; color: #065f46; font-size: 9px; font-weight: 700; padding: 2px 6px; border-radius: 9999px; text-transform: uppercase; border: 1px solid #a7f3d0; letter-spacing: 0.5px;">
                        ${isEn ? 'Refunded & Canceled' : 'Reembolsado y Cancelado'}
                    </span>
                </div>
            </div>

            <!-- Información General / General Metadata -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background-color: #f8fafc; border-radius: 8px; padding: 6px 10px; margin-bottom: 6px; border: 1px solid #f1f5f9;">
                <div>
                    <p style="margin: 0 0 1px 0; font-size: 8px; text-transform: uppercase; color: #64748b; font-weight: 700; letter-spacing: 0.5px;">${isEn ? 'REFUND FOLIO' : 'FOLIO DE DEVOLUCIÓN'}</p>
                    <p style="margin: 0; font-size: 11px; font-weight: 700; color: #0f172a; font-family: 'Courier New', Courier, monospace;">${folio}</p>
                </div>
                <div style="text-align: right;">
                    <p style="margin: 0 0 1px 0; font-size: 8px; text-transform: uppercase; color: #64748b; font-weight: 700; letter-spacing: 0.5px;">${isEn ? 'DATE OF EMISSION' : 'FECHA DE EMISIÓN'}</p>
                    <p style="margin: 0; font-size: 10px; font-weight: 600; color: #334155;">${formattedDate}</p>
                </div>
                <div style="margin-top: 2px;">
                    <p style="margin: 0 0 1px 0; font-size: 8px; text-transform: uppercase; color: #64748b; font-weight: 700; letter-spacing: 0.5px;">${isEn ? 'ORIGINAL TICKET ID' : 'ID DE BOLETO ORIGINAL'}</p>
                    <p style="margin: 0; font-size: 10px; font-weight: 600; color: #334155;">#${boleto.id}</p>
                </div>
                <div style="text-align: right; margin-top: 2px;">
                    <p style="margin: 0 0 1px 0; font-size: 8px; text-transform: uppercase; color: #64748b; font-weight: 700; letter-spacing: 0.5px;">${isEn ? 'PASSENGER' : 'PASAJERO'}</p>
                    <p style="margin: 0; font-size: 10px; font-weight: 700; color: #2B3B70;">${pasajeroNombreCompleto}</p>
                </div>
            </div>

            <!-- Detalles del Viaje / Trip Details -->
            <div style="margin-bottom: 6px;">
                <h3 style="font-size: 10px; font-weight: 700; color: #1e293b; margin: 0 0 4px 0; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #e2e8f0; padding-bottom: 2px;">
                    ${isEn ? 'Cancelled Trip Details' : 'Detalles del Viaje Cancelado'}
                </h3>
                <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 6px 10px; background-color: #ffffff;">
                    <div style="font-size: 13px; font-weight: 800; color: #2B3B70; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
                        <span>${ruta.origen || 'N/A'}</span>
                        <span style="color: #64748b; font-weight: 400; font-size: 11px;"></span>
                        <span>${ruta.destino || 'N/A'}</span>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; border-top: 1px solid #f1f5f9; padding-top: 6px;">
                        <div>
                            <span style="display: block; font-size: 8px; color: #64748b; font-weight: 600; text-transform: uppercase; margin-bottom: 1px;">${isEn ? 'Departure Date' : 'Fecha de Salida'}</span>
                            <span style="font-size: 10px; font-weight: 700; color: #334155;">${viaje.fecha_salida || 'N/A'}</span>
                        </div>
                        <div>
                            <span style="display: block; font-size: 8px; color: #64748b; font-weight: 600; text-transform: uppercase; margin-bottom: 1px;">${isEn ? 'Departure Time' : 'Hora de Salida'}</span>
                            <span style="font-size: 10px; font-weight: 700; color: #334155;">${viaje.hora_salida ? viaje.hora_salida.slice(0,5) : 'N/A'} hrs</span>
                        </div>
                        <div>
                            <span style="display: block; font-size: 8px; color: #64748b; font-weight: 600; text-transform: uppercase; margin-bottom: 1px;">${isEn ? 'Seat Number' : 'Número de Asiento'}</span>
                            <span style="font-size: 10px; font-weight: 800; color: #0f766e; background-color: #f0fdf4; padding: 1px 6px; border-radius: 4px; border: 1px dashed #bbf7d0; display: inline-block;">
                                ${boleto.asiento || 'N/A'}
                            </span>
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-top: 4px;">
                        <div>
                            <span style="display: block; font-size: 8px; color: #64748b; font-weight: 600; text-transform: uppercase; margin-bottom: 1px;">${isEn ? 'Service Type' : 'Tipo de Servicio'}</span>
                            <span style="font-size: 10px; font-weight: 700; color: #334155;">${servicioText}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Desglose Financiero / Financial breakdown -->
            <div style="margin-bottom: 6px;">
                <h3 style="font-size: 10px; font-weight: 700; color: #1e293b; margin: 0 0 4px 0; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #e2e8f0; padding-bottom: 2px;">
                    ${isEn ? 'Refund Breakdown' : 'Desglose del Reembolso'}
                </h3>
                <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 10px;">
                    <thead>
                        <tr style="border-bottom: 1px solid #cbd5e1; color: #64748b; font-weight: 700;">
                            <th style="padding: 3px 0;">${isEn ? 'Concept' : 'Concepto'}</th>
                            <th style="padding: 3px 0; text-align: right;">${isEn ? 'Amount' : 'Monto'}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid #f1f5f9;">
                            <td style="padding: 4px 0; color: #334155;">
                                <strong>${isEn ? 'Original Ticket Price' : 'Precio Original del Boleto'}</strong>
                                <span style="display: block; font-size: 8px; color: #64748b; margin-top: 1px;">${isEn ? 'Original payment reference' : 'Referencia de pago original'} #${boleto.id}</span>
                            </td>
                            <td style="padding: 4px 0; text-align: right; font-weight: 600; color: #334155;">$${precioOriginal} MXN</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #f1f5f9;">
                            <td style="padding: 4px 0; color: #ef4444;">
                                <strong>${isEn ? 'Cancellation Fee' : 'Cargo por Cancelación'}</strong>
                                <span style="display: block; font-size: 8px; color: #fca5a5; margin-top: 1px;">${isEn ? '0% cancellation charge promotion' : 'Promoción del 0% de cargo administrativo'}</span>
                            </td>
                            <td style="padding: 4px 0; text-align: right; font-weight: 600; color: #ef4444;">$0.00 MXN</td>
                        </tr>
                        <tr style="background-color: #f0fdf4; border-top: 1.5px solid #28C76F; border-bottom: 1.5px solid #28C76F;">
                            <td style="padding: 4px 4px; color: #14532d; font-size: 11px;">
                                <strong>${isEn ? 'Total Refund Amount' : 'Monto Total a Reembolsar'}</strong>
                            </td>
                            <td style="padding: 4px 4px; text-align: right; font-size: 13px; font-weight: 900; color: #166534;">
                                $${precioOriginal} MXN
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Instrucciones de Reembolso / Refund Instructions -->
            <div style="background-color: #eff6ff; border-left: 4px solid #2B3B70; padding: 6px 10px; border-radius: 6px; margin-bottom: 6px; font-size: 9px; line-height: 1.3; border-top: 1px solid #dbeafe; border-right: 1px solid #dbeafe; border-bottom: 1px solid #dbeafe;">
                <h4 style="margin: 0 0 1px 0; font-weight: 800; color: #1e3a8a; text-transform: uppercase;">
                    ${isEn ? 'Reimbursement Instructions' : 'Instrucciones para el Reembolso'}
                </h4>
                <p style="margin: 0; color: #1e40af;">
                    ${isEn ? 'To claim your cash refund, please present this printed or digital voucher at any Autobuses Halcón ticket office, together with an official ID. If your purchase was paid by credit card, the refund process will be initiated directly with your banking institution within the next 3 to 5 business days.' 
                    : 'Para hacer efectivo su reembolso en efectivo, presente este comprobante impreso o digital en cualquier taquilla física de Autobuses Halcón, acompañado de una identificación oficial. Si el boleto fue pagado con tarjeta, el reembolso se verá reflejado en su cuenta bancaria de 3 a 5 días hábiles.'}
                </p>
            </div>

            <!-- Pie de Recibo / Security Stamp & Legal -->
            <div style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px solid #e2e8f0; padding-top: 6px; margin-top: 6px; font-size: 8px; color: #64748b;">
                <div>
                    <p style="margin: 0 0 1px 0; font-weight: 700; color: #475569;">Autobuses Halcón S.A. de C.V.</p>
                    <p style="margin: 0 0 1px 0;">Av. Oaxaca #104, Centro, Oaxaca, México</p>
                    <p style="margin: 0;">${isEn ? 'Support Email: support@autobuseshalcon.com | Tel: 951 123 4567' : 'Contacto: soporte@autobuseshalcon.com | Tel: 951 123 4567'}</p>
                </div>
                <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end;">
                    <!-- Sello de seguridad digital -->
                    <div style="border: 1px solid #cbd5e1; padding: 3px; border-radius: 4px; background-color: #fafafa; font-family: monospace; font-size: 6.5px; max-width: 180px; word-break: break-all; margin-bottom: 2px; text-align: left; line-height: 1.05;">
                        <strong>DIGITAL STAMP / SELLO DIGITAL:</strong><br/>
                        ${btoa(folio + '-' + boleto.id + '-' + precioOriginal).slice(0, 32)}...
                    </div>
                    <span style="font-size: 7px; color: #94a3b8;">${isEn ? 'This is a system-generated document. No signature required.' : 'Documento emitido de forma automatizada por el sistema de Autobuses Halcón.'}</span>
                </div>
            </div>
        `;

        const opt = {
            margin:       0.1,
            filename:     `Recibo_Devolucion_Boleto_${boleto.id}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' },
            pagebreak:    { mode: 'avoid-all' }
        };

        if (typeof html2pdf !== 'undefined') {
            document.body.insertBefore(receiptElement, document.body.firstChild);
            try {
                await html2pdf().set(opt).from(receiptElement).save();
                document.body.removeChild(receiptElement);
            } catch (pdfErr) {
                console.error("Error generating refund receipt PDF:", pdfErr);
                document.body.removeChild(receiptElement);
                throw pdfErr;
            }
        } else {
            console.error("html2pdf library is not defined");
            alert(isEn ? 'Error: PDF generator library is not loaded.' : 'Error: La librería de generación de PDF no está cargada.');
        }
    }

    filterDestinations() {
        const origenEl = document.getElementById('origen');
        const destinoEl = document.getElementById('destino');
        if (!origenEl || !destinoEl) return;

        // Valid routes: only these pairs exist
        const validRoutes = {
            'Oaxaca, Oax.': ['Ciudad de México', 'San Pablo Huixtepec'],
            'Ciudad de México': ['Oaxaca, Oax.'],
            'San Pablo Huixtepec': ['Oaxaca, Oax.']
        };

        const origenVal = origenEl.value;
        const savedDestino = destinoEl.value;

        // Update destino options based on selected origen
        const allowedDestinos = validRoutes[origenVal] || [];
        destinoEl.innerHTML = '';
        allowedDestinos.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d;
            opt.textContent = d;
            if (d === savedDestino) opt.selected = true;
            destinoEl.appendChild(opt);
        });

        // If previous destino is not valid, auto-select first
        if (!allowedDestinos.includes(savedDestino) && allowedDestinos.length > 0) {
            destinoEl.value = allowedDestinos[0];
        }
    }

    // =============================================
    // TAQUILLA Y PUNTO DE VENTA (VENTANILLA)
    // =============================================
    switchTaquillaTab(tab) {
        const subtabVenta = document.getElementById('taquilla-subtab-venta');
        const subtabPendientes = document.getElementById('taquilla-subtab-pendientes');
        const btnVenta = document.getElementById('btn-tab-taquilla-venta');
        const btnPendientes = document.getElementById('btn-tab-taquilla-pendientes');

        if (tab === 'venta') {
            if (subtabVenta) subtabVenta.style.display = 'block';
            if (subtabPendientes) subtabPendientes.style.display = 'none';
            if (btnVenta) btnVenta.classList.add('active');
            if (btnPendientes) btnPendientes.classList.remove('active');
        } else {
            if (subtabVenta) subtabVenta.style.display = 'none';
            if (subtabPendientes) subtabPendientes.style.display = 'block';
            if (btnVenta) btnVenta.classList.remove('active');
            if (btnPendientes) btnPendientes.classList.add('active');
        }
    }

    async cargarDatosCajero() {
        console.log("Cargando datos de taquilla para el cajero...");
        try {
            // 1. Cargar catálogo de viajes en el selector de ventanilla
            await this.cargarViajesTaquilla();

            // 2. Cargar boletos pendientes de cobro en efectivo
            const { data: pendientes, error: pendientesError } = await supabaseClient
                .from('boletos')
                .select(`
                    *,
                    viajes (
                        fecha_salida,
                        hora_salida,
                        unidades (
                            numero_eco,
                            placa
                        ),
                        rutas (
                            origen,
                            destino
                        )
                    )
                `)
                .eq('estado', 'Pendiente')
                .order('id', { ascending: false });

            if (pendientesError) throw pendientesError;

            // Actualizar contador del badge
            const countEl = document.getElementById('cajero-pendientes-count');
            if (countEl) {
                countEl.textContent = (pendientes || []).length;
            }

            this.renderTablaCajero(pendientes || []);
        } catch (err) {
            console.error("Error al cargar boletos en taquilla:", err);
            const tbody = document.getElementById('cajero-table-body');
            if (tbody) tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">Error al cargar datos.</td></tr>';
        }
    }

    async cargarViajesTaquilla() {
        const viajeSelect = document.getElementById('taquilla-viaje-select');
        if (!viajeSelect) return;

        try {
            const { data: viajes, error } = await supabaseClient
                .from('viajes')
                .select(`
                    id,
                    fecha_salida,
                    hora_salida,
                    precio,
                    capacidad,
                    tipo_servicio,
                    estado,
                    rutas (
                        origen,
                        destino
                    ),
                    unidades (
                        numero_eco,
                        placa,
                        estado
                    )
                `)
                .neq('estado', 'Cancelado')
                .order('fecha_salida', { ascending: true });

            if (error) throw error;

            this.taquillaViajes = viajes || [];
            const previousVal = viajeSelect.value;
            viajeSelect.innerHTML = '<option value="" disabled selected>-- Selecciona un viaje disponible --</option>';

            if (this.taquillaViajes.length === 0) {
                viajeSelect.innerHTML = '<option value="" disabled selected>No hay viajes activos disponibles</option>';
                return;
            }

            this.taquillaViajes.forEach(v => {
                const origen = v.rutas?.origen || 'Origen';
                const destino = v.rutas?.destino || 'Destino';
                const fecha = v.fecha_salida || '';
                const hora = v.hora_salida ? ` - ${v.hora_salida}` : '';
                const precio = parseFloat(v.precio || 0).toFixed(2);
                const eco = v.unidades?.numero_eco ? ` (Eco #${v.unidades.numero_eco})` : '';

                const opt = document.createElement('option');
                opt.value = v.id;
                opt.textContent = `[${origen} ${destino}] | ${fecha}${hora} | $${precio} MXN${eco}`;
                viajeSelect.appendChild(opt);
            });

            // Si ya había uno seleccionado, mantenerlo; sino seleccionar el primero
            if (previousVal && this.taquillaViajes.some(v => String(v.id) === String(previousVal))) {
                viajeSelect.value = previousVal;
            } else if (this.taquillaViajes.length > 0) {
                viajeSelect.value = this.taquillaViajes[0].id;
            }

            await this.onTaquillaViajeChange();
        } catch (err) {
            console.error("Error al cargar viajes en selector de taquilla:", err);
            viajeSelect.innerHTML = '<option value="" disabled selected>Error al cargar viajes</option>';
        }
    }

    async onTaquillaViajeChange() {
        const viajeSelect = document.getElementById('taquilla-viaje-select');
        const asientoSelect = document.getElementById('taquilla-asiento-select');
        if (!viajeSelect || !asientoSelect) return;

        const viajeId = viajeSelect.value;
        if (!viajeId) {
            asientoSelect.innerHTML = '<option value="" disabled selected>Elige un viaje primero</option>';
            this.actualizarResumenVentaTaquilla();
            return;
        }

        const trip = (this.taquillaViajes || []).find(v => String(v.id) === String(viajeId));
        const capacidad = (trip && trip.capacidad) ? parseInt(trip.capacidad, 10) : 40;

        try {
            // Consultar asientos ocupados para este viaje
            const { data: boletosOcupados, error } = await supabaseClient
                .from('boletos')
                .select('asiento')
                .eq('viaje_id', viajeId)
                .neq('estado', 'Cancelado');

            if (error) console.warn("Aviso al obtener boletos ocupados:", error);

            const occupiedSet = new Set((boletosOcupados || []).map(b => parseInt(b.asiento, 10)));
            const disponibles = [];
            for (let i = 1; i <= capacidad; i++) {
                if (!occupiedSet.has(i)) {
                    disponibles.push(i);
                }
            }

            asientoSelect.innerHTML = '';
            if (disponibles.length === 0) {
                asientoSelect.innerHTML = '<option value="" disabled selected>Autobús lleno (Sin asientos disponibles)</option>';
            } else {
                disponibles.forEach(num => {
                    const opt = document.createElement('option');
                    opt.value = num;
                    opt.textContent = `Asiento #${num}`;
                    asientoSelect.appendChild(opt);
                });
            }

            this.actualizarResumenVentaTaquilla();
        } catch (err) {
            console.error("Error al calcular asientos disponibles:", err);
            asientoSelect.innerHTML = '<option value="" disabled selected>Error al cargar asientos</option>';
        }
    }

    actualizarResumenVentaTaquilla() {
        const viajeSelect = document.getElementById('taquilla-viaje-select');
        const asientoSelect = document.getElementById('taquilla-asiento-select');
        const tipoSelect = document.getElementById('taquilla-pasajero-tipo');
        const nombreInp = document.getElementById('taquilla-pasajero-nombre');
        const apPInp = document.getElementById('taquilla-pasajero-apP');
        const apMInp = document.getElementById('taquilla-pasajero-apM');

        const rutaEl = document.getElementById('taquilla-resumen-ruta');
        const fechaEl = document.getElementById('taquilla-resumen-fecha');
        const unidadEl = document.getElementById('taquilla-resumen-unidad');
        const pasajeroEl = document.getElementById('taquilla-resumen-pasajero');
        const asientoEl = document.getElementById('taquilla-resumen-asiento');
        const precioBaseEl = document.getElementById('taquilla-resumen-precio-base');
        const descuentoEl = document.getElementById('taquilla-resumen-descuento');
        const totalEl = document.getElementById('taquilla-resumen-total');

        const viajeId = viajeSelect ? viajeSelect.value : null;
        const trip = (this.taquillaViajes || []).find(v => String(v.id) === String(viajeId));
        const asiento = (asientoSelect && asientoSelect.value) ? asientoSelect.value : '-';
        const tipo = tipoSelect ? tipoSelect.value : 'Adulto';

        const nom = nombreInp ? nombreInp.value.trim() : '';
        const apP = apPInp ? apPInp.value.trim() : '';
        const apM = apMInp ? apMInp.value.trim() : '';
        const nombreCompleto = [nom, apP, apM].filter(Boolean).join(' ');

        if (rutaEl) {
            rutaEl.textContent = trip?.rutas ? `${trip.rutas.origen} ${trip.rutas.destino}` : 'Selecciona viaje';
        }
        if (fechaEl) {
            fechaEl.textContent = trip ? `${trip.fecha_salida || ''} ${trip.hora_salida || ''}`.trim() : '-';
        }
        if (unidadEl) {
            unidadEl.textContent = trip?.unidades?.numero_eco ? `Eco #${trip.unidades.numero_eco}` : 'Autobús asignado';
        }
        if (pasajeroEl) {
            pasajeroEl.textContent = nombreCompleto ? `${nombreCompleto} (${tipo})` : `Por ingresar (${tipo})`;
        }
        if (asientoEl) {
            asientoEl.textContent = asiento && asiento !== '-' ? `#${asiento}` : '-';
        }

        const base = trip ? parseFloat(trip.precio || 0) : 0;
        // Solo estudiantes tienen 50% de descuento
        const descuento = (tipo === 'Estudiante') ? (base * 0.5) : 0;
        const total = Math.max(0, base - descuento);

        if (precioBaseEl) precioBaseEl.textContent = `$${base.toFixed(2)}`;
        if (descuentoEl) descuentoEl.textContent = `-$${descuento.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `$${total.toFixed(2)} MXN`;
    }

    iniciarCobroVentaDirecta() {
        const viajeSelect = document.getElementById('taquilla-viaje-select');
        const asientoSelect = document.getElementById('taquilla-asiento-select');
        const tipoSelect = document.getElementById('taquilla-pasajero-tipo');
        const nombreInp = document.getElementById('taquilla-pasajero-nombre');
        const apPInp = document.getElementById('taquilla-pasajero-apP');
        const apMInp = document.getElementById('taquilla-pasajero-apM');
        const telInp = document.getElementById('taquilla-pasajero-tel');
        const emailInp = document.getElementById('taquilla-pasajero-email');

        const viajeId = viajeSelect ? viajeSelect.value : null;
        if (!viajeId) {
            if (typeof Swal !== 'undefined') {
                Swal.fire({ icon: 'warning', title: 'Viaje no seleccionado', text: 'Por favor selecciona un viaje disponible.' });
            } else {
                alert('Por favor selecciona un viaje disponible.');
            }
            return;
        }

        const asiento = asientoSelect ? asientoSelect.value : null;
        if (!asiento || asiento === '-' || isNaN(parseInt(asiento, 10))) {
            if (typeof Swal !== 'undefined') {
                Swal.fire({ icon: 'warning', title: 'Asiento no disponible', text: 'Por favor selecciona un asiento disponible.' });
            } else {
                alert('Por favor selecciona un asiento disponible.');
            }
            return;
        }

        const nombre = nombreInp ? this.formatearNombrePropio(nombreInp.value) : '';
        const apP = apPInp ? this.formatearNombrePropio(apPInp.value) : '';
        const apM = apMInp ? this.formatearNombrePropio(apMInp.value) : '';

        if (nombreInp) nombreInp.value = nombre;
        if (apPInp) apPInp.value = apP;
        if (apMInp) apMInp.value = apM;

        if (!nombre || !apP) {
            if (typeof Swal !== 'undefined') {
                Swal.fire({ icon: 'warning', title: 'Datos incompletos', text: 'Por favor ingresa al menos el Nombre y Apellido Paterno del pasajero.' });
            } else {
                alert('Por favor ingresa al menos el Nombre y Apellido Paterno del pasajero.');
            }
            return;
        }

        // Validar estructura de los datos del boleto en taquilla
        const soloLetrasRegex = /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s]{2,}$/;
        if (!soloLetrasRegex.test(nombre) || !soloLetrasRegex.test(apP) || (apM && !soloLetrasRegex.test(apM))) {
            Swal.fire({
                icon: 'warning',
                title: 'Nombre o Apellidos Inválidos',
                text: 'El nombre y los apellidos del pasajero solo deben contener letras (mínimo 2 caracteres, sin números ni símbolos).',
                confirmButtonColor: '#2B3B70'
            });
            return;
        }

        const telVal = telInp ? telInp.value.replace(/\D/g, '').trim() : '';
        if (telInp) telInp.value = telVal;
        if (telVal && !/^\d{10}$/.test(telVal)) {
            Swal.fire({
                icon: 'warning',
                title: 'Teléfono Inválido',
                text: 'Si ingresas teléfono de contacto, debe tener exactamente 10 dígitos.',
                confirmButtonColor: '#2B3B70'
            });
            if (telInp) telInp.focus();
            return;
        }

        const emailVal = emailInp ? emailInp.value.trim().toLowerCase() : '';
        if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
            Swal.fire({
                icon: 'warning',
                title: 'Correo Inválido',
                text: 'Si ingresas correo electrónico, debe tener un formato válido (ej. pasajero@correo.com).',
                confirmButtonColor: '#2B3B70'
            });
            if (emailInp) emailInp.focus();
            return;
        }

        const trip = (this.taquillaViajes || []).find(v => String(v.id) === String(viajeId));
        const base = trip ? parseFloat(trip.precio || 0) : 0;
        const tipo = tipoSelect ? tipoSelect.value : 'Adulto';
        const descuento = (tipo === 'Estudiante') ? (base * 0.5) : 0;
        const total = Math.max(0, base - descuento);
        const pasajeroNombre = [nombre, apP, apM].filter(Boolean).join(' ');

        this._operacionCobro = {
            tipo: 'venta_directa',
            viajeId: viajeId,
            trip: trip,
            asiento: parseInt(asiento, 10),
            tipoPasajero: tipo,
            nombre: nombre,
            apP: apP,
            apM: apM,
            pasajeroNombre: pasajeroNombre,
            telefono: telInp ? telInp.value.trim() : '',
            email: emailInp ? emailInp.value.trim() : '',
            subtotal: base,
            descuento: descuento,
            total: total
        };

        const desc = `Venta Directa: ${trip?.rutas?.origen || 'Origen'} ${trip?.rutas?.destino || 'Destino'} | Asiento #${asiento} | Pasajero: ${pasajeroNombre} (${tipo})`;
        this.abrirModalCobro(desc, total);
    }

    iniciarCobroBoletoPendiente(id, precio, pasajero, ruta, asiento, tipoPasajero) {
        const total = parseFloat(precio || 0);
        this._operacionCobro = {
            tipo: 'cobro_pendiente',
            boletoId: id,
            pasajero: pasajero,
            ruta: ruta,
            asiento: asiento,
            tipoPasajero: tipoPasajero || 'Adulto',
            subtotal: total,
            descuento: 0,
            total: total
        };

        const desc = `Reservación en Efectivo #${id} | ${ruta} | Asiento #${asiento} | Pasajero: ${pasajero}`;
        this.abrirModalCobro(desc, total);
    }

    renderTablaCajero(pendientes) {
        const tbody = document.getElementById('cajero-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';
        
        if (!pendientes || pendientes.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">' + (this.currentLang === 'en' ? 'No tickets pending payment at the box office.' : 'No hay boletos pendientes de pago en taquilla.') + '</td></tr>';
            return;
        }
        
        pendientes.forEach(p => {
            const viaje = p.viajes || {};
            const ruta = viaje.rutas ? `${viaje.rutas.origen} ${viaje.rutas.destino}` : 'Desconocida';
            const pasajeroNombreCompleto = (() => {
                let partes = [];
                if (p.nombre_pasajero) partes.push(p.nombre_pasajero);
                if (p.ApellidoP) partes.push(p.ApellidoP);
                if (p.ApellidoM) partes.push(p.ApellidoM);
                return partes.length > 0 ? partes.join(' ') : 'Principal';
            })();
            const pasajero = `${pasajeroNombreCompleto}`;
            const tipoPasajero = p.tipo_pasajero || 'Adulto';
            const fechaViaje = viaje.fecha_salida ? this.formatTripDate(viaje.fecha_salida, this.currentLang) : '-';

            const escPasajero = pasajero.replace(/'/g, "\\'");
            const escRuta = ruta.replace(/'/g, "\\'");

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${p.id}</strong></td>
                <td><strong>${pasajero}</strong> <span style="font-size:12px; color:#64748B;">(${tipoPasajero})</span></td>
                <td>${ruta}</td>
                <td>${fechaViaje}</td>
                <td><span style="display:inline-block; padding: 3px 8px; border-radius: 4px; background:#EEF2FF; color:#3730A3; font-weight:700;">#${p.asiento}</span></td>
                <td style="font-weight:700; color:#10B981;">${this.formatCurrency(p.precio_pagado || 0)}</td>
                <td>
                    <button class="btn-primary" style="padding: 6px 14px; font-size: 13px; font-weight: 700; background-color: #10B981; border: none; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center; gap: 5px;" 
                            onclick="app.iniciarCobroBoletoPendiente('${p.id}', ${p.precio_pagado || 0}, '${escPasajero}', '${escRuta}', '${p.asiento}', '${tipoPasajero}')">
                        Cobrar en Ventanilla
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    abrirModalCobro(descripcion, total) {
        const modal = document.getElementById('modal-cobro-taquilla');
        const descEl = document.getElementById('cobro-modal-descripcion');
        const totalEl = document.getElementById('cobro-modal-total');
        const recibidoInp = document.getElementById('cobro-monto-recibido');

        if (descEl) descEl.textContent = descripcion;
        if (totalEl) totalEl.textContent = `$${parseFloat(total || 0).toFixed(2)} MXN`;
        if (recibidoInp) {
            recibidoInp.value = '';
            setTimeout(() => recibidoInp.focus(), 150);
        }

        this.calcularCambioCobro();

        if (modal) {
            modal.style.display = 'flex';
        }
    }

    cerrarModalCobro() {
        const modal = document.getElementById('modal-cobro-taquilla');
        if (modal) modal.style.display = 'none';
        const recibidoInp = document.getElementById('cobro-monto-recibido');
        if (recibidoInp) recibidoInp.value = '';
    }

    setMontoRecibidoExacto() {
        if (!this._operacionCobro) return;
        const recibidoInp = document.getElementById('cobro-monto-recibido');
        if (recibidoInp) {
            recibidoInp.value = this._operacionCobro.total.toFixed(2);
            this.calcularCambioCobro();
        }
    }

    sumarMontoRecibido(monto) {
        const recibidoInp = document.getElementById('cobro-monto-recibido');
        if (recibidoInp) {
            const actual = parseFloat(recibidoInp.value) || 0;
            recibidoInp.value = (actual + monto).toFixed(2);
            this.calcularCambioCobro();
        }
    }

    setMontoRecibido(monto) {
        const recibidoInp = document.getElementById('cobro-monto-recibido');
        if (recibidoInp) {
            recibidoInp.value = parseFloat(monto).toFixed(2);
            this.calcularCambioCobro();
        }
    }

    calcularCambioCobro() {
        const total = this._operacionCobro ? parseFloat(this._operacionCobro.total || 0) : 0;
        const recibidoInp = document.getElementById('cobro-monto-recibido');
        const resultadoBox = document.getElementById('cobro-cambio-resultado');
        const btnConfirmar = document.getElementById('btn-confirmar-cobro');

        if (!resultadoBox || !btnConfirmar) return;

        const rawVal = recibidoInp ? recibidoInp.value.trim() : '';
        if (!rawVal || isNaN(parseFloat(rawVal))) {
            resultadoBox.style.background = '#FEF3C7';
            resultadoBox.style.color = '#92400E';
            resultadoBox.style.border = '1px solid #FCD34D';
            resultadoBox.innerHTML = 'Ingresa la cantidad en efectivo entregada por el cliente';
            btnConfirmar.disabled = true;
            btnConfirmar.style.opacity = '0.5';
            btnConfirmar.style.cursor = 'not-allowed';
            return;
        }

        const recibido = parseFloat(rawVal);
        const diferencia = Math.round((recibido - total) * 100) / 100;

        if (diferencia < 0) {
            const faltante = Math.abs(diferencia).toFixed(2);
            resultadoBox.style.background = '#FEE2E2';
            resultadoBox.style.color = '#991B1B';
            resultadoBox.style.border = '1px solid #FCA5A5';
            resultadoBox.innerHTML = `Dinero insuficiente: <strong>Faltan $${faltante} MXN</strong> para cubrir el total`;
            btnConfirmar.disabled = true;
            btnConfirmar.style.opacity = '0.5';
            btnConfirmar.style.cursor = 'not-allowed';
        } else {
            const cambio = diferencia.toFixed(2);
            const extra = (diferencia === 0) ? ' (Pago Exacto)' : '';
            resultadoBox.style.background = '#DCFCE7';
            resultadoBox.style.color = '#15803D';
            resultadoBox.style.border = '1px solid #86EFAC';
            resultadoBox.innerHTML = `<strong>CAMBIO A ENTREGAR: $${cambio} MXN</strong>${extra}`;
            btnConfirmar.disabled = false;
            btnConfirmar.style.opacity = '1';
            btnConfirmar.style.cursor = 'pointer';
        }
    }

    async confirmarCobroTaquilla() {
        if (!this._operacionCobro) return;

        const recibidoInp = document.getElementById('cobro-monto-recibido');
        const recibido = parseFloat(recibidoInp ? recibidoInp.value : 0) || 0;
        const total = parseFloat(this._operacionCobro.total || 0);

        if (recibido < total) {
            if (typeof Swal !== 'undefined') {
                Swal.fire({ icon: 'error', title: 'Monto insuficiente', text: 'El efectivo recibido debe ser igual o mayor al total a cobrar.' });
            } else {
                alert('El efectivo recibido debe ser igual o mayor al total a cobrar.');
            }
            return;
        }

        const cambio = Math.max(0, Math.round((recibido - total) * 100) / 100);
        let ticketData = null;

        try {
            if (this._operacionCobro.tipo === 'venta_directa') {
                const op = this._operacionCobro;
                const trip = op.trip || {};
                const origAb = (trip.rutas?.origen || 'MEX').substring(0, 3).toUpperCase();
                const destAb = (trip.rutas?.destino || 'OAX').substring(0, 3).toUpperCase();
                const datePart = (trip.fecha_salida || '').replace(/-/g, '');
                const randomSuffix = Math.floor(1000 + Math.random() * 9000);
                const folioId = `HLCN-TAQ-${origAb}${destAb}-${datePart}-A${op.asiento}-${randomSuffix}`;

                // 1. Insertar en boletos
                const boletoData = {
                    id: folioId,
                    viaje_id: parseInt(op.viajeId, 10),
                    usuario_id: 1, // Usuario general de taquilla
                    asiento: parseInt(op.asiento, 10),
                    estado: 'Pagado',
                    precio_pagado: op.total,
                    nombre_pasajero: op.nombre,
                    ApellidoP: op.apP,
                    ApellidoM: op.apM,
                    tipo_pasajero: op.tipoPasajero
                };

                const { error: insErr } = await supabaseClient.from('boletos').insert([boletoData]);
                if (insErr) {
                    console.warn("Aviso al guardar con nombres detallados, intentando estructura simple:", insErr);
                    // Fallback si ciertas columnas no existen en la tabla boletos
                    const { error: insSimpleErr } = await supabaseClient.from('boletos').insert([{
                        id: folioId,
                        viaje_id: parseInt(op.viajeId, 10),
                        usuario_id: 1,
                        asiento: parseInt(op.asiento, 10),
                        estado: 'Pagado',
                        precio_pagado: op.total
                    }]);
                    if (insSimpleErr) throw insSimpleErr;
                }

                // 2. Marcar asiento en tabla 'asientos'
                try {
                    const { data: seatRows } = await supabaseClient
                        .from('asientos')
                        .select('id')
                        .eq('viaje_id', op.viajeId)
                        .eq('numero_asiento', op.asiento)
                        .limit(1);

                    if (seatRows && seatRows.length > 0) {
                        await supabaseClient.from('asientos').update({ estado: 'Ocupado' }).eq('id', seatRows[0].id);
                    } else {
                        await supabaseClient.from('asientos').insert([{ viaje_id: op.viajeId, numero_asiento: op.asiento, estado: 'Ocupado' }]);
                    }
                } catch (eAs) {
                    console.warn("[Asientos] Fallback taquilla:", eAs);
                }

                // 3. Registrar en tabla 'ordenes_pago'
                try {
                    await supabaseClient.from('ordenes_pago').insert([{
                        usuario_id: 1,
                        monto_total: op.total,
                        metodo_pago: 'Efectivo en Ventanilla',
                        estado: 'Pagado',
                        fecha_creacion: new Date().toISOString()
                    }]);
                } catch (eOrd) {
                    console.warn("[Ordenes de Pago] Fallback taquilla:", eOrd);
                }

                // 4. Bitácora
                await this.registrarBitacora(
                    'VENTA_TAQUILLA',
                    'boletos',
                    `Venta en ventanilla boleto #${folioId} por $${op.total} MXN. Recibido: $${recibido}, Cambio: $${cambio}`
                );

                ticketData = {
                    folio: folioId,
                    origen: trip.rutas?.origen || 'Origen',
                    destino: trip.rutas?.destino || 'Destino',
                    fecha_salida: trip.fecha_salida || '-',
                    hora_salida: trip.hora_salida || 'Según itinerario',
                    unidad: trip.unidades?.numero_eco ? `Eco #${trip.unidades.numero_eco} (${trip.unidades.placa || ''})` : 'Autobús Halcón',
                    pasajero: op.pasajeroNombre,
                    tipo_pasajero: op.tipoPasajero,
                    email: op.email || '',
                    asiento: op.asiento,
                    subtotal: op.subtotal,
                    descuento: op.descuento,
                    total: op.total,
                    recibido: recibido,
                    cambio: cambio
                };

            } else if (this._operacionCobro.tipo === 'cobro_pendiente') {
                const op = this._operacionCobro;
                const { error: updErr } = await supabaseClient
                    .from('boletos')
                    .update({ estado: 'Pagado' })
                    .eq('id', op.boletoId);

                if (updErr) throw updErr;

                // Bitácora
                await this.registrarBitacora(
                    'COBRO_TAQUILLA',
                    'boletos',
                    `Cobro de reservación boleto #${op.boletoId} por $${op.total} MXN. Recibido: $${recibido}, Cambio: $${cambio}`
                );

                const rutaPartes = (op.ruta || '').split('');
                ticketData = {
                    folio: op.boletoId,
                    origen: rutaPartes[0]?.trim() || 'Origen',
                    destino: rutaPartes[1]?.trim() || 'Destino',
                    fecha_salida: 'Programada',
                    hora_salida: 'Según boleto',
                    unidad: 'Autobús Halcón',
                    pasajero: op.pasajero,
                    tipo_pasajero: op.tipoPasajero,
                    asiento: op.asiento,
                    subtotal: op.subtotal,
                    descuento: 0,
                    total: op.total,
                    recibido: recibido,
                    cambio: cambio
                };
            }

            // Cerrar modal de cobro
            this.cerrarModalCobro();

            // Mostrar el comprobante generado
            if (ticketData) {
                this.mostrarComprobanteTaquilla(ticketData);
            }

            // Notificación con SweetAlert
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: 'success',
                    title: '¡Cobro Realizado!',
                    html: `
                        <div style="font-size: 15px; margin-top: 8px;">
                            <div>Total cobrado: <strong>$${total.toFixed(2)} MXN</strong></div>
                            <div>Efectivo recibido: <strong>$${recibido.toFixed(2)} MXN</strong></div>
                            <div style="margin-top: 10px; padding: 10px; background: #DCFCE7; border-radius: 8px; color: #15803D; font-size: 18px; font-weight: 800;">
                                Cambio a entregar: $${cambio.toFixed(2)} MXN
                            </div>
                        </div>
                    `,
                    confirmButtonText: 'Ver Comprobante',
                    confirmButtonColor: '#10B981'
                });
            }

            // Actualizar datos de la vista de cajero
            await this.cargarDatosCajero();

        } catch (err) {
            console.error("Error al confirmar cobro en taquilla:", err);
            if (typeof Swal !== 'undefined') {
                Swal.fire({ icon: 'error', title: 'Error al procesar cobro', text: err.message });
            } else {
                alert("Error al procesar el cobro: " + err.message);
            }
        }
    }

    mostrarComprobanteTaquilla(datos) {
        const modal = document.getElementById('modal-comprobante-taquilla');
        if (!modal) return;

        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
        };

        const now = new Date();
        const fechaEmision = now.toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric' }) + 
                             ' ' + now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });

        setVal('comp-folio', `FOLIO: ${datos.folio}`);
        setVal('comp-fecha-emision', fechaEmision);
        setVal('comp-expedidor', 'Taquilla Central - Ventanilla 1');
        setVal('comp-ruta', `${datos.origen} ${datos.destino}`);
        setVal('comp-salida', `${datos.fecha_salida} - ${datos.hora_salida}`);
        setVal('comp-unidad', datos.unidad || 'Autobús Halcón');
        setVal('comp-pasajero', datos.pasajero || 'Pasajero General');
        setVal('comp-tipo-pasajero', datos.tipo_pasajero || 'Adulto');
        setVal('comp-asiento', `#${datos.asiento}`);
        setVal('comp-subtotal', `$${parseFloat(datos.subtotal || 0).toFixed(2)} MXN`);
        setVal('comp-descuento', `-$${parseFloat(datos.descuento || 0).toFixed(2)} MXN`);
        setVal('comp-total', `$${parseFloat(datos.total || 0).toFixed(2)} MXN`);
        setVal('comp-recibido', `$${parseFloat(datos.recibido || 0).toFixed(2)} MXN`);
        setVal('comp-cambio', `$${parseFloat(datos.cambio || 0).toFixed(2)} MXN`);

        this._ultimoComprobanteFolio = datos.folio;
        this._ultimoComprobanteDatos = datos;
        modal.style.display = 'flex';
    }

    async enviarComprobanteTaquillaPorCorreo() {
        const printArea = document.getElementById('ticket-comprobante-print-area');
        if (!printArea) return;
        const datos = this._ultimoComprobanteDatos || {};
        const defaultEmail = datos.email || '';

        const { value: emailTarget, isConfirmed } = await Swal.fire({
            title: 'Enviar Comprobante por Correo',
            text: 'Ingresa el correo electrónico al que se enviará el comprobante del boleto:',
            input: 'email',
            inputValue: defaultEmail,
            inputPlaceholder: 'Ej. pasajero@correo.com',
            showCancelButton: true,
            confirmButtonText: 'Enviar',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#2B3B70',
            cancelButtonColor: '#64748B',
            inputValidator: (val) => {
                const v = (val || '').trim();
                if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
                    return 'Ingresa un correo electrónico válido.';
                }
                return null;
            }
        });
        if (!isConfirmed || !emailTarget) return;

        const emailClean = emailTarget.trim().toLowerCase();
        if (typeof html2pdf === 'undefined') {
            Swal.fire({ icon: 'error', title: 'Error', text: 'Librería de PDF no disponible.', confirmButtonColor: '#2B3B70' });
            return;
        }

        Swal.fire({
            title: 'Enviando comprobante...',
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading()
        });

        try {
            const folio = datos.folio || this._ultimoComprobanteFolio || 'Comprobante';
            const opt = {
                margin: 0.3,
                filename: `Comprobante_Taquilla_${folio}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
                jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
            };
            const pdfBlob = await html2pdf().set(opt).from(printArea).output('blob');
            await this._sendViaEmailJS(
                EMAILJS_TICKET_TPL,
                emailClean,
                {
                    nombre_pasajero: datos.pasajero || 'Pasajero',
                    ruta: `${datos.origen || ''} → ${datos.destino || ''}`,
                    fecha: `${datos.fecha_salida || ''} ${datos.hora_salida || ''}`.trim(),
                    asientos: `#${datos.asiento || ''}`,
                    precio: `$${parseFloat(datos.total || 0).toFixed(2)} MXN`,
                    folio: folio
                },
                pdfBlob,
                `Comprobante_Taquilla_${folio}.pdf`
            );
            Swal.fire({
                icon: 'success',
                title: '¡Comprobante Enviado!',
                text: `El comprobante fue enviado exitosamente a ${emailClean}.`,
                confirmButtonColor: '#2B3B70'
            });
        } catch (err) {
            console.error('Error enviando comprobante de taquilla:', err);
            Swal.fire({
                icon: 'error',
                title: 'Error al enviar',
                text: 'No se pudo enviar el correo: ' + (err.message || err),
                confirmButtonColor: '#2B3B70'
            });
        }
    }

    cerrarModalComprobante() {
        const modal = document.getElementById('modal-comprobante-taquilla');
        if (modal) modal.style.display = 'none';
        this.nuevaVentaTaquilla();
    }

    nuevaVentaTaquilla() {
        const nomInp = document.getElementById('taquilla-pasajero-nombre');
        const apPInp = document.getElementById('taquilla-pasajero-apP');
        const apMInp = document.getElementById('taquilla-pasajero-apM');
        const telInp = document.getElementById('taquilla-pasajero-tel');
        const emailInp = document.getElementById('taquilla-pasajero-email');
        const tipoSelect = document.getElementById('taquilla-pasajero-tipo');

        if (nomInp) nomInp.value = '';
        if (apPInp) apPInp.value = '';
        if (apMInp) apMInp.value = '';
        if (telInp) telInp.value = '';
        if (emailInp) emailInp.value = '';
        if (tipoSelect) tipoSelect.value = 'Adulto';

        this.onTaquillaViajeChange();
        this.switchTaquillaTab('venta');
    }

    imprimirComprobanteTaquilla() {
        const printArea = document.getElementById('ticket-comprobante-print-area');
        if (!printArea) return;

        const printWin = window.open('', '_blank', 'width=600,height=750');
        printWin.document.write(`
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <title>Comprobante Oficial de Taquilla - Halcón</title>
                <style>
                    body {
                        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                        padding: 20px;
                        margin: 0;
                        background: #FFF;
                        color: #1E293B;
                    }
                    .ticket-comprobante-card {
                        border: 2px dashed #94A3B8;
                        border-radius: 10px;
                        padding: 20px;
                        max-width: 440px;
                        margin: 0 auto;
                        box-sizing: border-box;
                    }
                    .ticket-comprobante-header {
                        text-align: center;
                        margin-bottom: 15px;
                        border-bottom: 2px solid #2B3B70;
                        padding-bottom: 12px;
                    }
                    .ticket-comprobante-row {
                        display: flex;
                        justify-content: space-between;
                        margin-bottom: 8px;
                        font-size: 13px;
                    }
                    .ticket-comprobante-divider {
                        border-top: 1px dashed #CBD5E1;
                        margin: 12px 0;
                    }
                    @media print {
                        body { padding: 0; }
                        .ticket-comprobante-card { border: 1px solid #000; }
                    }
                </style>
            </head>
            <body>
                ${printArea.outerHTML}
            </body>
            </html>
        `);
        printWin.document.close();
        printWin.focus();
        setTimeout(() => {
            printWin.print();
            printWin.close();
        }, 350);
    }

    async descargarComprobanteTaquillaPDF() {
        const printArea = document.getElementById('ticket-comprobante-print-area');
        if (!printArea) return;

        if (typeof html2pdf === 'undefined') {
            alert('Error: La librería de generación de PDF no está disponible.');
            return;
        }

        const folio = this._ultimoComprobanteFolio || 'Comprobante';
        const opt = {
            margin:       0.3,
            filename:     `Comprobante_Taquilla_${folio}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        try {
            await html2pdf().set(opt).from(printArea).save();
        } catch (err) {
            console.error("Error al descargar PDF del comprobante:", err);
            alert("Error al generar PDF: " + err.message);
        }
    }


    // =============================================
    // MONITOREO DE UNIDADES (SIMULACIÓN ESP32 / GPS)
    // =============================================
    initMonitoreo() {
        console.log("Inicializando vista de monitoreo...");
        this.monitoreoTimerSeconds = 8;
        
        // Control de pestañas según rol:
        // 'Estado del dispositivo' solo está disponible para el administrador
        // 'Seguimiento (Pasajero)' solo está disponible para el pasajero (requiere sus boletos)
        const dispTabBtn = document.getElementById('monitoreo-dispositivo-tab-btn');
        if (dispTabBtn) {
            dispTabBtn.style.display = this.isAdmin ? 'inline-block' : 'none';
        }

        const adminTabBtn = document.getElementById('monitoreo-admin-tab-btn');
        const pasajeroTabBtn = document.getElementById('monitoreo-pasajero-tab-btn');
        if (pasajeroTabBtn) {
            pasajeroTabBtn.style.display = this.isAdmin ? 'none' : 'inline-block';
        }

        if (this.isAdmin) {
            this.switchMonitoreoTab('admin-tab', adminTabBtn);
        } else {
            this.switchMonitoreoTab('pasajero-tab', pasajeroTabBtn);
        }

        this.renderMonitoreoTable();
        this.iniciarSimulacionGPS();
    }

    switchMonitoreoTab(tabName, btnElement) {
        // Remover clase activa de botones
        document.querySelectorAll('.monitoreo-tab').forEach(b => b.classList.remove('active'));
        if (btnElement) btnElement.classList.add('active');

        // Ocultar todos los contenidos
        document.querySelectorAll('.monitoreo-tab-content').forEach(c => c.classList.remove('active'));

        // Activar el tab deseado
        const target = document.getElementById(`monitoreo-${tabName}`);
        if (target) {
            target.classList.add('active');
        }
        if (tabName === 'admin-tab' && window.rastreo && typeof window.rastreo.abrirFlota === 'function') {
            window.rastreo.abrirFlota();
        }
        if (tabName === 'pasajero-tab') {
            this.cargarSeguimientoPasajero();
        }
    }

    async cargarSeguimientoPasajero() {
        const sinViajeEl = document.getElementById('monitoreo-pasajero-sin-viaje');
        const conViajeEl = document.getElementById('monitoreo-pasajero-con-viaje');
        const timerEl = document.getElementById('monitoreo-timer-pasajero');
        const userId = localStorage.getItem('usuario_id_activo');

        if (!userId || this.isAdmin) {
            if (sinViajeEl) sinViajeEl.style.display = 'block';
            if (conViajeEl) conViajeEl.style.display = 'none';
            if (timerEl) timerEl.textContent = '· Sin viajes activos';
            return;
        }

        const { data, error } = await supabaseClient
            .from('boletos')
            .select(`
                id,
                asiento,
                estado,
                viajes (
                    id,
                    fecha_salida,
                    hora_salida,
                    hora_llegada,
                    unidad_id,
                    rutas (origen, destino),
                    unidades (id, numero_eco, placa)
                )
            `)
            .eq('usuario_id', parseInt(userId, 10))
            .in('estado', ['Pagado', 'Pendiente', 'Reservado']);

        if (error) {
            console.error('Error cargando boletos para seguimiento:', error);
            if (sinViajeEl) sinViajeEl.style.display = 'block';
            if (conViajeEl) conViajeEl.style.display = 'none';
            return;
        }

        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const formattedToday = `${yyyy}-${mm}-${dd}`;

        const validos = (data || [])
            .filter(b => b.viajes && b.viajes.fecha_salida >= formattedToday)
            .sort((a, b) => {
                const fa = `${a.viajes.fecha_salida} ${a.viajes.hora_salida || '00:00'}`;
                const fb = `${b.viajes.fecha_salida} ${b.viajes.hora_salida || '00:00'}`;
                return fa.localeCompare(fb);
            });

        if (validos.length === 0) {
            if (sinViajeEl) sinViajeEl.style.display = 'block';
            if (conViajeEl) conViajeEl.style.display = 'none';
            if (timerEl) timerEl.textContent = '· Sin viajes próximos';
            return;
        }

        if (sinViajeEl) sinViajeEl.style.display = 'none';
        if (conViajeEl) conViajeEl.style.display = 'grid';

        const selectorWrap = document.getElementById('pasajero-boleto-selector-wrap');
        const selector = document.getElementById('pasajero-boleto-selector');
        if (selectorWrap && selector) {
            if (validos.length > 1) {
                selectorWrap.style.display = 'block';
                selector.innerHTML = validos.map((b, idx) => {
                    const r = b.viajes.rutas || {};
                    return `<option value="${idx}">${r.origen || 'Origen'} → ${r.destino || 'Destino'} (${b.viajes.fecha_salida} · Asiento #${b.asiento})</option>`;
                }).join('');
                selector.onchange = () => {
                    const chosen = validos[parseInt(selector.value, 10)] || validos[0];
                    this.mostrarBoletoEnSeguimiento(chosen);
                };
            } else {
                selectorWrap.style.display = 'none';
            }
        }

        this.mostrarBoletoEnSeguimiento(validos[0]);
    }

    mostrarBoletoEnSeguimiento(boleto) {
        const v = boleto.viajes || {};
        const r = v.rutas || {};
        const u = v.unidades || {};

        const tituloEl = document.getElementById('pasajero-viaje-titulo');
        const rutaEl = document.getElementById('pasajero-viaje-ruta');
        const estadoEl = document.getElementById('pasajero-viaje-estado');
        const unidadEl = document.getElementById('pasajero-unidad-nombre');
        const salidaEl = document.getElementById('pasajero-salida');
        const llegadaEl = document.getElementById('pasajero-llegada');
        const barEl = document.getElementById('pasajero-progreso-bar');
        const textoEl = document.getElementById('pasajero-progreso-texto');

        if (rutaEl) rutaEl.textContent = `Ruta ${r.origen || 'Origen'} → ${r.destino || 'Destino'} · ${v.fecha_salida || ''}`;
        if (unidadEl) {
            unidadEl.textContent = u.numero_eco
                ? `${u.numero_eco}${u.placa ? ' · ' + u.placa : ''}`
                : (v.unidad_id ? `Unidad #${v.unidad_id}` : 'Por asignar');
        }
        if (salidaEl) salidaEl.textContent = this.formatearHora12 ? this.formatearHora12(v.hora_salida) : (v.hora_salida || '—');
        if (llegadaEl) llegadaEl.textContent = this.formatearHora12 ? this.formatearHora12(v.hora_llegada) : (v.hora_llegada || '—');

        // Calcular progreso estimado según hora actual vs salida/llegada
        let pct = 0;
        let estadoTxt = '● Próximo';
        let tituloTxt = 'Tu próximo viaje';
        if (v.fecha_salida && v.hora_salida && v.hora_llegada) {
            const start = new Date(`${v.fecha_salida}T${v.hora_salida}`);
            let end = new Date(`${v.fecha_salida}T${v.hora_llegada}`);
            if (end <= start) end = new Date(end.getTime() + 86400000);
            const now = new Date();
            if (now >= end) {
                pct = 100;
                estadoTxt = '● Finalizado';
                tituloTxt = 'Viaje completado';
            } else if (now > start) {
                pct = Math.max(5, Math.min(95, Math.round(((now - start) / (end - start)) * 100)));
                estadoTxt = '● En camino';
                tituloTxt = 'Tu viaje en curso';
            }
        }
        if (tituloEl) tituloEl.textContent = tituloTxt;
        if (estadoEl) estadoEl.textContent = estadoTxt;
        if (barEl) barEl.style.width = `${pct}%`;
        if (textoEl) textoEl.textContent = pct === 0
            ? 'Tu autobús aún no ha iniciado el recorrido'
            : `Progreso estimado: ${pct}% del recorrido`;

        if (window.rastreo && typeof window.rastreo.abrirPasajero === 'function') {
            window.rastreo.abrirPasajero(v.unidad_id);
        }
    }

    renderMonitoreoTable(unidadesReales = []) {
        const tbody = document.getElementById('monitoreo-table-body');
        if (!tbody) return;

        const filasReales = (unidadesReales || []).map(u => ({
            salida: 'En vivo',
            unidad: u.unidad,
            conductor: 'GPS Real',
            estado: u.enLinea ? 'En camino (GPS)' : `Sin señal (${u.senalTexto})`,
            estadoClass: u.enLinea ? 'badge-en-camino' : 'badge-cancelado',
            velocidad: u.velocidad,
            tieneUbicacion: true,
            mapKey: u.mapKey,
            esReal: true
        }));

        // Unidades simuladas en ruta local Oaxaca -> San Pablo Huixtepec
        const simuladas = [
            {
                salida: '08:00 AM',
                unidad: 'HLCN-07',
                conductor: 'J. Cruz',
                estado: 'En camino (Sim.)',
                estadoClass: 'badge-en-camino',
                velocidad: '68 km/h',
                tieneUbicacion: true,
                mapKey: 'sim-HLCN-07'
            },
            {
                salida: '10:30 AM',
                unidad: 'HLCN-03',
                conductor: 'L. García',
                estado: 'En terminal (Sim.)',
                estadoClass: 'badge-en-terminal',
                velocidad: '0 km/h',
                tieneUbicacion: true,
                mapKey: 'sim-HLCN-03'
            },
            {
                salida: '12:00 PM',
                unidad: 'HLCN-11',
                conductor: 'M. Sánchez',
                estado: 'Retraso 15 min (Sim.)',
                estadoClass: 'badge-retraso',
                velocidad: '42 km/h',
                tieneUbicacion: true,
                mapKey: 'sim-HLCN-11'
            },
            {
                salida: '02:00 PM',
                unidad: 'HLCN-05',
                conductor: 'C. Santiago',
                estado: 'Cancelado',
                estadoClass: 'badge-cancelado',
                velocidad: '—',
                tieneUbicacion: false,
                mapKey: null
            }
        ];

        const unidades = [...filasReales, ...simuladas];

        tbody.innerHTML = unidades.map(u => `
            <tr>
                <td><strong>${u.salida}</strong></td>
                <td><strong>${u.unidad}</strong></td>
                <td>${u.conductor}</td>
                <td><span class="badge ${u.estadoClass}">● ${u.estado}</span></td>
                <td>${u.velocidad}</td>
                <td>
                    ${u.tieneUbicacion 
                        ? `<button class="btn-ver-mapa" onclick="window.rastreo && window.rastreo.enfocarFlota('${u.mapKey}')">Ver mapa</button>` 
                        : `<button class="btn-sin-ubicacion" disabled>Sin ubicación</button>`}
                </td>
            </tr>
        `).join('');
    }

    enfocarUnidadEnMapa(unidad, x, y) {
        if (!x || !y) return;
        console.log(`Enfocando unidad ${unidad} en coordenadas (${x}, ${y})`);
        
        // Efecto visual en el mapa
        const markers = document.querySelectorAll('.bus-marker-circle');
        markers.forEach(m => {
            m.style.stroke = '#FFFFFF';
            m.style.strokeWidth = '0px';
        });

        // Buscar marcador específico si existe o resaltar
        const busMarkersGroup = document.getElementById('monitoreo-bus-markers');
        if (busMarkersGroup) {
            // Pulso temporal
            const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            pulse.setAttribute('cx', x);
            pulse.setAttribute('cy', y);
            pulse.setAttribute('r', '24');
            pulse.setAttribute('fill', 'none');
            pulse.setAttribute('stroke', '#28C76F');
            pulse.setAttribute('stroke-width', '3');
            pulse.setAttribute('opacity', '0.8');
            busMarkersGroup.appendChild(pulse);
            
            setTimeout(() => {
                if (pulse.parentNode) pulse.parentNode.removeChild(pulse);
            }, 1500);
        }
    }

    iniciarSimulacionGPS() {
        if (this.monitoreoInterval) {
            clearInterval(this.monitoreoInterval);
        }

        const timerEl = document.getElementById('monitoreo-timer');
        let segundos = 8;

        this.monitoreoInterval = setInterval(() => {
            segundos++;
            if (timerEl) {
                timerEl.textContent = `· Actualizado hace ${segundos} s`;
            }
            const timerPasajero = document.getElementById('monitoreo-timer-pasajero');
            if (timerPasajero && !window._pasajeroGpsActivo) {
                timerPasajero.textContent = `· Actualizado hace ${segundos} s`;
            }

            // Simular actualización periódica cada 15 segundos recibida por el GPS
            if (segundos >= 15) {
                segundos = 0;
                if (timerEl) timerEl.textContent = `· Actualizado hace 0 s`;
                if (timerPasajero && !window._pasajeroGpsActivo) timerPasajero.textContent = `· Actualizado hace 0 s`;
                this.actualizarTelemetriaGPS();
            }
        }, 1000);
    }

    actualizarTelemetriaGPS() {
        // Simular pequeñas variaciones de velocidad únicamente si no hay filas reales GPS
        const randomVel = Math.floor(62 + Math.random() * 10);
        const firstRowConductor = document.querySelector('#monitoreo-table-body tr:first-child td:nth-child(3)');
        const velEl = document.querySelector('#monitoreo-table-body tr:first-child td:nth-child(5)');
        if (velEl && firstRowConductor && firstRowConductor.textContent !== 'GPS Real') {
            velEl.textContent = `${randomVel} km/h`;
        }
        const pasVelEl = document.getElementById('pasajero-velocidad');
        if (pasVelEl && !window._pasajeroGpsActivo) {
            pasVelEl.textContent = `${randomVel} km/h`;
        }
    }
    async marcarBoletoPagadoCajero(id) {
        if (!confirm(this.currentLang === 'en' ? "Are you sure you want to mark this ticket as Paid?" : "¿Está seguro de que desea marcar este boleto como Pagado?")) return;
        
        console.log("Cajero marcando boleto como Pagado ID:", id);
        const { error } = await supabaseClient
            .from('boletos')
            .update({ estado: 'Pagado' })
            .eq('id', id);
            
        if (error) {
            console.error("Error al actualizar estado del boleto:", error);
            alert("Error: " + error.message);
        } else {
            alert(this.currentLang === 'en' ? "Ticket updated successfully!" : "¡Boleto actualizado con éxito!");
            await this.cargarDatosCajero();
        }
    }

    // =========================================================================
    // UTILIDAD: VALIDAR CONTRASEÑA SEGURA Y MOSTRAR/OCULTAR CONTRASEÑA
    // =========================================================================
    validarContrasenaSegura(password) {
        const missingEs = [];
        const missingEn = [];
        if (!password || password.length < 8) {
            missingEs.push('mínimo 8 caracteres');
            missingEn.push('at least 8 characters');
        } else if (password.length > 32) {
            missingEs.push('máximo 32 caracteres');
            missingEn.push('maximum 32 characters');
        }
        if (!/[A-Z]/.test(password || '')) {
            missingEs.push('una letra mayúscula');
            missingEn.push('one uppercase letter');
        }
        if (!/[a-z]/.test(password || '')) {
            missingEs.push('una letra minúscula');
            missingEn.push('one lowercase letter');
        }
        if (!/\d/.test(password || '')) {
            missingEs.push('un número');
            missingEn.push('one number');
        }
        if (!/[^A-Za-z0-9\s]/.test(password || '')) {
            missingEs.push('un carácter especial (ej. !@#$%*)');
            missingEn.push('one special character (e.g. !@#$%*)');
        }
        return { valid: missingEs.length === 0, missingEs, missingEn };
    }

    togglePasswordVisibility(inputId, btnEl) {
        const inp = document.getElementById(inputId);
        if (!inp) return;
        const mostrar = (inp.type === 'password');
        inp.type = mostrar ? 'text' : 'password';
        if (btnEl) {
            const svgOpen = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
            const svgOff = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
            btnEl.innerHTML = mostrar ? svgOff : svgOpen;
            btnEl.title = mostrar ? 'Ocultar contraseña' : 'Ver contraseña';
        }
    }

    // =========================================================================
    // HU-22: RECUPERACIÓN DE CONTRASEÑA
    // =========================================================================
    mostrarRecuperarContrasena() {
        const loginForm = document.getElementById('login-form');
        const regForm = document.getElementById('register-form');
        const recoverForm = document.getElementById('recover-form');
        const step1 = document.getElementById('recover-step-1');
        const step2 = document.getElementById('recover-step-2');
        if (loginForm) loginForm.style.display = 'none';
        if (regForm) regForm.style.display = 'none';
        if (recoverForm) recoverForm.style.display = 'block';
        if (step1) step1.style.display = 'block';
        if (step2) step2.style.display = 'none';
    }

    volverALoginDesdeRecuperar() {
        const loginForm = document.getElementById('login-form');
        const recoverForm = document.getElementById('recover-form');
        if (recoverForm) recoverForm.style.display = 'none';
        if (loginForm) loginForm.style.display = 'block';
    }

    async enviarCodigoRecuperacion() {
        const emailEl = document.getElementById('recover-email');
        const email = emailEl ? emailEl.value.trim().toLowerCase() : '';
        if (!email) {
            Swal.fire({ icon: 'warning', title: 'Correo requerido', text: 'Ingresa tu correo electrónico registrado.', confirmButtonColor: '#2B3B70' });
            return;
        }

        const { data: user, error } = await supabaseClient
            .from('usuarios')
            .select('id, nombre, email, rol')
            .eq('email', email)
            .maybeSingle();

        if (error || !user) {
            Swal.fire({ icon: 'error', title: 'Correo no encontrado', text: 'No existe una cuenta registrada con ese correo electrónico.', confirmButtonColor: '#2B3B70' });
            return;
        }
        if (user.rol && user.rol.startsWith('Inactivo')) {
            Swal.fire({ icon: 'error', title: 'Cuenta Desactivada', text: 'Esta cuenta se encuentra desactivada.', confirmButtonColor: '#2B3B70' });
            return;
        }

        const codigo = String(Math.floor(100000 + Math.random() * 900000));
        this._recoveryState = {
            email: user.email,
            userId: user.id,
            codigo,
            expira: Date.now() + 10 * 60 * 1000
        };

        let enviadoPorCorreo = false;
        if (typeof emailjs !== 'undefined') {
            try {
                await emailjs.send(
                    EMAILJS_RECOVERY_SERVICE_ID,
                    EMAILJS_RECOVERY_TPL,
                    {
                        to_email: user.email,
                        email: user.email,
                        nombre: user.nombre || 'Usuario',
                        codigo: codigo
                    },
                    { publicKey: EMAILJS_RECOVERY_PUBLIC_KEY }
                );
                enviadoPorCorreo = true;
            } catch (mailErr) {
                console.error('Error al enviar correo de recuperación:', mailErr);
            }
        }

        if (!enviadoPorCorreo) {
            this._recoveryState = null;
            Swal.fire({
                icon: 'error',
                title: 'Error al enviar correo',
                text: 'No se pudo enviar el código de recuperación a tu correo en este momento. Intenta nuevamente más tarde.',
                confirmButtonColor: '#2B3B70'
            });
            return;
        }

        const step1 = document.getElementById('recover-step-1');
        const step2 = document.getElementById('recover-step-2');
        if (step1) step1.style.display = 'none';
        if (step2) step2.style.display = 'block';

        Swal.fire({
            icon: 'success',
            title: 'Código Enviado',
            text: `Hemos enviado un código de verificación a ${user.email}. Revisa tu bandeja de entrada o spam.`,
            confirmButtonColor: '#2B3B70'
        });
    }

    async confirmarNuevaContrasena() {
        const code = (document.getElementById('recover-code')?.value || '').trim();
        const pass1 = document.getElementById('recover-new-password')?.value || '';
        const pass2 = document.getElementById('recover-confirm-password')?.value || '';

        if (!this._recoveryState || Date.now() > this._recoveryState.expira) {
            Swal.fire({ icon: 'error', title: 'Código expirado', text: 'Solicita un nuevo código de recuperación.', confirmButtonColor: '#2B3B70' });
            return;
        }
        if (code !== this._recoveryState.codigo) {
            Swal.fire({ icon: 'error', title: 'Código incorrecto', text: 'El código ingresado no coincide.', confirmButtonColor: '#2B3B70' });
            return;
        }
        const checkPass = this.validarContrasenaSegura(pass1);
        if (!checkPass.valid) {
            Swal.fire({
                icon: 'warning',
                title: 'Contraseña Insegura',
                html: `Por tu seguridad, la contraseña debe incluir:<br><b>${checkPass.missingEs.join(', ')}</b>`,
                confirmButtonColor: '#2B3B70'
            });
            return;
        }
        if (pass1 !== pass2) {
            Swal.fire({ icon: 'warning', title: 'No coinciden', text: 'Las contraseñas ingresadas no coinciden.', confirmButtonColor: '#2B3B70' });
            return;
        }

        const { data: updatedRows, error } = await supabaseClient
            .from('usuarios')
            .update({ password: pass1 })
            .eq('id', this._recoveryState.userId)
            .select();

        if (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: error.message, confirmButtonColor: '#2B3B70' });
            return;
        }
        if (!updatedRows || updatedRows.length === 0) {
            Swal.fire({
                icon: 'error',
                title: 'No se pudo actualizar',
                text: 'La base de datos bloqueó la actualización (revisa la política RLS de UPDATE en la tabla usuarios de Supabase).',
                confirmButtonColor: '#2B3B70'
            });
            return;
        }

        await this.registrarBitacora('RECUPERAR_CONTRASENA', 'usuarios', `Contraseña restablecida para ${this._recoveryState.email}`);
        this._recoveryState = null;

        await Swal.fire({
            icon: 'success',
            title: '¡Contraseña Actualizada!',
            text: 'Ya puedes iniciar sesión con tu nueva contraseña.',
            confirmButtonColor: '#2B3B70'
        });

        ['recover-email', 'recover-code', 'recover-new-password', 'recover-confirm-password'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        this.volverALoginDesdeRecuperar();
    }

    // =========================================================================
    // HU-23: MI PERFIL (CONSULTAR, EDITAR Y DESACTIVAR CUENTA)
    // =========================================================================
    async cargarPerfil() {
        const userId = localStorage.getItem('usuario_id_activo');
        if (!userId) {
            this.navigate('login');
            return;
        }
        const { data: user, error } = await supabaseClient
            .from('usuarios')
            .select('*')
            .eq('id', parseInt(userId, 10))
            .maybeSingle();

        if (error || !user) {
            Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudo cargar la información del perfil.', confirmButtonColor: '#2B3B70' });
            return;
        }

        const nomEl = document.getElementById('perfil-nombre');
        const emailEl = document.getElementById('perfil-email');
        const telEl = document.getElementById('perfil-telefono');
        const fecEl = document.getElementById('perfil-fecha-nacimiento');
        const passEl = document.getElementById('perfil-password');

        if (nomEl) nomEl.value = user.nombre || '';
        if (emailEl) emailEl.value = user.email || '';
        if (telEl) telEl.value = user.telefono || '';
        if (fecEl) fecEl.value = user.fecha_nacimiento || '';
        if (passEl) passEl.value = '';
    }

    async guardarPerfil() {
        const userId = localStorage.getItem('usuario_id_activo');
        if (!userId) return;

        const nombreRaw = document.getElementById('perfil-nombre')?.value || '';
        const nombre = this.formatearNombrePropio(nombreRaw);
        const telefono = (document.getElementById('perfil-telefono')?.value || '').replace(/\D/g, '').slice(0, 10);
        const fecha_nacimiento = document.getElementById('perfil-fecha-nacimiento')?.value || null;
        const nuevaPass = document.getElementById('perfil-password')?.value || '';

        if (!nombre || nombre.length < 2) {
            Swal.fire({ icon: 'warning', title: 'Nombre inválido', text: 'Ingresa tu nombre completo.', confirmButtonColor: '#2B3B70' });
            return;
        }
        if (telefono && telefono.length !== 10) {
            Swal.fire({ icon: 'warning', title: 'Teléfono inválido', text: 'El teléfono debe tener exactamente 10 dígitos.', confirmButtonColor: '#2B3B70' });
            return;
        }

        if (fecha_nacimiento) {
            const parts = fecha_nacimiento.split('-');
            const birthDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (parseInt(parts[0], 10) <= 1900 || birthDate >= today) {
                Swal.fire({ icon: 'warning', title: 'Fecha inválida', text: 'La fecha de nacimiento no puede ser hoy ni una fecha futura.', confirmButtonColor: '#2B3B70' });
                return;
            }
        }
        const updates = { nombre, telefono, fecha_nacimiento };
        if (nuevaPass.trim()) {
            const checkPass = this.validarContrasenaSegura(nuevaPass.trim());
            if (!checkPass.valid) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Contraseña Insegura',
                    html: `Por tu seguridad, la nueva contraseña debe incluir:<br><b>${checkPass.missingEs.join(', ')}</b>`,
                    confirmButtonColor: '#2B3B70'
                });
                return;
            }
            updates.password = nuevaPass.trim();
        }

        const { error } = await supabaseClient
            .from('usuarios')
            .update(updates)
            .eq('id', parseInt(userId, 10));

        if (error) {
            Swal.fire({ icon: 'error', title: 'Error al guardar', text: error.message, confirmButtonColor: '#2B3B70' });
            return;
        }

        localStorage.setItem('usuario_nombre_activo', nombre);
        await this.registrarBitacora('ACTUALIZAR_PERFIL', 'usuarios', `El usuario #${userId} actualizó su perfil`);
        Swal.fire({
            icon: 'success',
            title: '¡Perfil Actualizado!',
            text: 'Tus datos personales se guardaron correctamente.',
            confirmButtonColor: '#2B3B70'
        });
        const passEl = document.getElementById('perfil-password');
        if (passEl) passEl.value = '';
    }

    async eliminarMiCuenta() {
        const userId = localStorage.getItem('usuario_id_activo');
        if (!userId) return;

        const conf = await Swal.fire({
            icon: 'warning',
            title: '¿Desactivar / Eliminar tu cuenta?',
            text: 'Esta acción desactivará tu cuenta y ya no podrás volver a iniciar sesión con ella.',
            showCancelButton: true,
            confirmButtonColor: '#EF4444',
            cancelButtonColor: '#64748B',
            confirmButtonText: 'Sí, desactivar mi cuenta',
            cancelButtonText: 'Cancelar',
            reverseButtons: true
        });
        if (!conf.isConfirmed) return;

        const { error } = await supabaseClient
            .from('usuarios')
            .update({ rol: 'Inactivo' })
            .eq('id', parseInt(userId, 10));

        if (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: error.message, confirmButtonColor: '#2B3B70' });
            return;
        }

        await this.registrarBitacora('DESACTIVAR_CUENTA', 'usuarios', `El usuario #${userId} desactivó su propia cuenta`);
        await Swal.fire({
            icon: 'info',
            title: 'Cuenta Desactivada',
            text: 'Tu cuenta ha sido desactivada correctamente.',
            confirmButtonColor: '#2B3B70'
        });
        this.handleLogout();
    }

    // =========================================================================
    // HU-24: ADMINISTRAR USUARIOS INTERNOS (CRUD EN ADMIN PANEL)
    // =========================================================================
    renderTablaUsuarios(usuarios) {
        const tbody = document.getElementById('usuarios-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';

        // Por seguridad, solo se monitorean cuentas internas (Administradores y Cajeros), nunca pasajeros
        const personalInterno = (usuarios || []).filter(u =>
            ['admin', 'cajero', 'Inactivo_admin', 'Inactivo_cajero'].includes(u.rol)
        );

        if (personalInterno.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color: var(--gray-dark); padding: 2rem;">No hay cajeros o administradores registrados.</td></tr>';
            return;
        }

        const rolLabels = {
            'admin': 'Administrador',
            'cajero': 'Taquillero / Cajero',
            'Inactivo_admin': 'Administrador (Inactivo)',
            'Inactivo_cajero': 'Taquillero / Cajero (Inactivo)'
        };

        personalInterno.forEach(u => {
            const esInactivo = (u.rol && u.rol.startsWith('Inactivo')) || u.estado === 'Inactivo';
            const rolBadge = rolLabels[u.rol] || u.rol;
            const estadoBadge = esInactivo
                ? '<span class="badge sold-out">Inactivo</span>'
                : '<span class="badge available">Activo</span>';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${u.id}</td>
                <td><strong>${u.nombre || '-'}</strong></td>
                <td>${u.email || '-'}</td>
                <td>${u.telefono || '-'}</td>
                <td><span class="badge" style="background:#EEF2FF;color:#3730A3;padding:3px 8px;border-radius:6px;font-size:12px;">${rolBadge}</span></td>
                <td>${estadoBadge}</td>
                <td style="white-space: nowrap;">
                    <button class="btn-secondary" style="padding: 5px 10px; font-size: 12px; margin-right: 4px;" onclick="app.openUsuarioModal('edit', ${u.id})">Editar</button>
                    <button class="btn-secondary" style="padding: 5px 10px; font-size: 12px; background-color: ${esInactivo ? '#10B981' : '#EF4444'}; color: white; border: none;" onclick="app.toggleEstadoUsuario(${u.id}, '${u.rol || 'cajero'}')">
                        ${esInactivo ? 'Reactivar' : 'Desactivar'}
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
        this.applyAdminTableControls('usuarios-table-body');
    }

    async openUsuarioModal(mode, id = null) {
        const modal = document.getElementById('modal-usuario');
        const titleEl = document.getElementById('modal-usuario-title');
        const modeEl = document.getElementById('usuario-mode');
        const idEl = document.getElementById('usuario-id');
        const nomEl = document.getElementById('usuario-nombre');
        const emailEl = document.getElementById('usuario-email');
        const telEl = document.getElementById('usuario-telefono');
        const passEl = document.getElementById('usuario-password');
        const passHelp = document.getElementById('usuario-pass-help');
        const rolEl = document.getElementById('usuario-rol');

        if (!modal) return;
        document.getElementById('form-usuario')?.reset();
        if (modeEl) modeEl.value = mode;
        if (idEl) idEl.value = id || '';

        if (mode === 'add') {
            if (titleEl) titleEl.textContent = 'Agregar Usuario Interno';
            if (emailEl) emailEl.disabled = false;
            if (passEl) passEl.required = true;
            if (passHelp) passHelp.style.display = 'none';
            if (rolEl) rolEl.value = 'cajero';
        } else {
            if (titleEl) titleEl.textContent = 'Editar Usuario';
            if (passEl) passEl.required = false;
            if (passHelp) passHelp.style.display = 'block';
            const { data: u } = await supabaseClient.from('usuarios').select('*').eq('id', id).maybeSingle();
            if (u) {
                if (nomEl) nomEl.value = u.nombre || '';
                if (emailEl) { emailEl.value = u.email || ''; emailEl.disabled = true; }
                if (telEl) telEl.value = u.telefono || '';
                if (rolEl) rolEl.value = (u.rol === 'Inactivo_admin' || u.rol === 'admin') ? 'admin' : 'cajero';
            }
        }
        modal.style.display = 'flex';
    }

    async saveUsuario() {
        const mode = document.getElementById('usuario-mode')?.value || 'add';
        const id = document.getElementById('usuario-id')?.value;
        const nombre = this.formatearNombrePropio(document.getElementById('usuario-nombre')?.value || '');
        const email = (document.getElementById('usuario-email')?.value || '').trim().toLowerCase();
        const telefono = (document.getElementById('usuario-telefono')?.value || '').replace(/\D/g, '').slice(0, 10);
        const password = document.getElementById('usuario-password')?.value || '';
        const rol = document.getElementById('usuario-rol')?.value || 'cajero';

        if (!nombre || !email) {
            Swal.fire({ icon: 'warning', title: 'Campos requeridos', text: 'Nombre y correo son obligatorios.', confirmButtonColor: '#2B3B70' });
            return;
        }

        if (mode === 'add') {
            const checkPass = this.validarContrasenaSegura(password);
            if (!checkPass.valid) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Contraseña Insegura',
                    html: `La contraseña debe incluir:<br><b>${checkPass.missingEs.join(', ')}</b>`,
                    confirmButtonColor: '#2B3B70'
                });
                return;
            }
            const { data: existe } = await supabaseClient.from('usuarios').select('id').eq('email', email).maybeSingle();
            if (existe) {
                Swal.fire({ icon: 'error', title: 'Correo duplicado', text: 'Ya existe un usuario registrado con ese correo.', confirmButtonColor: '#2B3B70' });
                return;
            }
            const { error } = await supabaseClient.from('usuarios').insert([{ nombre, email, telefono, password, rol }]);
            if (error) {
                Swal.fire({ icon: 'error', title: 'Error', text: error.message, confirmButtonColor: '#2B3B70' });
                return;
            }
            await this.registrarBitacora('CREAR_USUARIO', 'usuarios', `Usuario interno creado: ${email} (Rol: ${rol})`);
        } else {
            const updates = { nombre, telefono, rol };
            if (password.trim()) {
                const checkPass = this.validarContrasenaSegura(password.trim());
                if (!checkPass.valid) {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Contraseña Insegura',
                        html: `La contraseña debe incluir:<br><b>${checkPass.missingEs.join(', ')}</b>`,
                        confirmButtonColor: '#2B3B70'
                    });
                    return;
                }
                updates.password = password.trim();
            }
            const { error } = await supabaseClient.from('usuarios').update(updates).eq('id', parseInt(id, 10));
            if (error) {
                Swal.fire({ icon: 'error', title: 'Error', text: error.message, confirmButtonColor: '#2B3B70' });
                return;
            }
            await this.registrarBitacora('ACTUALIZAR_USUARIO', 'usuarios', `Usuario #${id} actualizado (Rol: ${rol})`);
        }

        this.closeAdminModal('modal-usuario');
        Swal.fire({ icon: 'success', title: 'Guardado', text: 'Usuario guardado correctamente.', timer: 1600, showConfirmButton: false });
        await this.cargarDatosAdmin();
    }

    async toggleEstadoUsuario(id, rolActual) {
        const esInactivo = rolActual && rolActual.startsWith('Inactivo');
        let nuevoRol;
        if (esInactivo) {
            nuevoRol = (rolActual === 'Inactivo_admin') ? 'admin' : 'cajero';
        } else {
            nuevoRol = (rolActual === 'admin') ? 'Inactivo_admin' : 'Inactivo_cajero';
        }
        const res = await Swal.fire({
            icon: 'warning',
            title: esInactivo ? '¿Reactivar Usuario?' : '¿Desactivar Usuario?',
            text: esInactivo
                ? 'La cuenta volverá a tener acceso al sistema con su rol asignado.'
                : 'El usuario ya no podrá iniciar sesión en el sistema.',
            showCancelButton: true,
            confirmButtonColor: esInactivo ? '#10B981' : '#EF4444',
            cancelButtonColor: '#64748B',
            confirmButtonText: esInactivo ? 'Sí, reactivar' : 'Sí, desactivar',
            cancelButtonText: 'Cancelar'
        });
        if (!res.isConfirmed) return;

        const { error } = await supabaseClient.from('usuarios').update({ rol: nuevoRol }).eq('id', parseInt(id, 10));
        if (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: error.message, confirmButtonColor: '#2B3B70' });
            return;
        }
        await this.registrarBitacora(esInactivo ? 'REACTIVAR_USUARIO' : 'DESACTIVAR_USUARIO', 'usuarios', `Usuario #${id} cambiado a rol ${nuevoRol}`);
        await this.cargarDatosAdmin();
    }

    // =========================================================================
    // HU-26: SEGUIMIENTO DE REPORTES DEL PASAJERO (MIS REPORTES EN AYUDA)
    // =========================================================================
    async cargarMisQuejas() {
        const container = document.getElementById('mis-quejas-container');
        if (!container) return;
        const userId = localStorage.getItem('usuario_id_activo');
        if (!userId) {
            container.innerHTML = `<p style="color: var(--gray-dark); font-size: 0.9rem;">${this.currentLang === 'en' ? 'Log in to track your reports.' : 'Inicia sesión para ver el seguimiento de tus reportes.'}</p>`;
            return;
        }

        const { data, error } = await supabaseClient
            .from('quejas')
            .select('*')
            .eq('usuario_id', parseInt(userId, 10))
            .order('fecha_creacion', { ascending: false });

        if (error) {
            container.innerHTML = `<p style="color: var(--error); font-size: 0.9rem;">Error al cargar reportes.</p>`;
            return;
        }
        if (!data || data.length === 0) {
            container.innerHTML = `<p style="color: var(--gray-dark); font-size: 0.9rem;">Aún no has enviado reportes o quejas.</p>`;
            return;
        }

        let html = '<div style="display: grid; gap: 10px; margin-top: 10px;">';
        data.forEach(q => {
            const estadoActual = q.estado || (q.leido ? 'Resuelta' : 'Pendiente');
            let badgeStyle = 'background-color: #FEF2F2; color: #B91C1C; border: 1px solid #FECACA;';
            if (estadoActual === 'En Revisión') badgeStyle = 'background-color: #EFF6FF; color: #1D4ED8; border: 1px solid #BFDBFE;';
            else if (estadoActual === 'Resuelta') badgeStyle = 'background-color: #ECFDF5; color: #047857; border: 1px solid #A7F3D0;';
            const fecha = q.fecha_creacion ? new Date(q.fecha_creacion).toLocaleDateString('es-MX') : '';

            html += `
                <div style="background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 8px; padding: 12px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                    <div>
                        <div style="font-weight: 700; color: #1E293B; font-size: 13.5px;">${q.tipo_reporte} <span style="font-weight: 400; color: #64748B; font-size: 12px;">(${fecha})</span></div>
                        <div style="font-size: 13px; color: #475569; margin-top: 4px;">${q.descripcion}</div>
                    </div>
                    <span style="${badgeStyle} font-weight: 700; padding: 4px 10px; border-radius: 999px; font-size: 12px; white-space: nowrap;">${estadoActual}</span>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    }
}
const app = new AppState(); 
window.app = app;
// Función puente global para que los botones no fallen
window.ejecutarAccion = (nombreFuncion, id) => {
    if (app && typeof app[nombreFuncion] === 'function') {
        app[nombreFuncion]('edit', id);
    } else {
        console.error(`La función ${nombreFuncion} no existe en app.`);
    }
};
window.continuarDesdeAsientos = () => {
    if (app && app.continuarDesdeAsientos) app.continuarDesdeAsientos();
};
window.regresarDeAsientos = () => {
    if (app && app.regresarDeAsientos) app.regresarDeAsientos();
};
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar filtro de destinos según el origen inicial
    if (app && typeof app.filterDestinations === 'function') {
        app.filterDestinations();
    }

    // Definimos las funciones globales SOLO cuando el DOM esté listo
    window.openSocioModal = (mode, id) => {
        if (app && app.openSocioModal) app.openSocioModal(mode, id);
        else console.error("Error: app.openSocioModal no encontrado");
    };

    window.openUnidadModal = (mode, id) => {
        if (app && app.openUnidadModal) app.openUnidadModal(mode, id);
        else console.error("Error: app.openUnidadModal no encontrado");
    };

    window.openViajeModal = (mode, id) => {
        if (app && app.openViajeModal) app.openViajeModal(mode, id);
        else console.error("Error: app.openViajeModal no encontrado");
    };

    window.openConductorModal = (mode, id) => {
        if (app && app.openConductorModal) app.openConductorModal(mode, id);
        else console.error("Error: app.openConductorModal no encontrado");
    };

    window.actualizarIdSocioAutomatico = () => {
        if (app && app.actualizarIdSocioAutomatico) app.actualizarIdSocioAutomatico();
    };

    window.actualizarIdConductorAutomatico = () => {
        if (app && app.actualizarIdConductorAutomatico) app.actualizarIdConductorAutomatico();
    };

    window.notificarConductorLicencia = (id) => {
        if (app && app.notificarConductorLicencia) app.notificarConductorLicencia(id);
    };

    // Funciones globales para Taquilla y Ventanilla
    window.switchTaquillaTab = (tab) => {
        if (app && app.switchTaquillaTab) app.switchTaquillaTab(tab);
    };
    window.onTaquillaViajeChange = () => {
        if (app && app.onTaquillaViajeChange) app.onTaquillaViajeChange();
    };
    window.actualizarResumenVentaTaquilla = () => {
        if (app && app.actualizarResumenVentaTaquilla) app.actualizarResumenVentaTaquilla();
    };
    window.iniciarCobroVentaDirecta = () => {
        if (app && app.iniciarCobroVentaDirecta) app.iniciarCobroVentaDirecta();
    };
    window.iniciarCobroBoletoPendiente = (id, precio, pasajero, ruta, asiento, tipoPasajero) => {
        if (app && app.iniciarCobroBoletoPendiente) app.iniciarCobroBoletoPendiente(id, precio, pasajero, ruta, asiento, tipoPasajero);
    };
    window.abrirModalCobro = (desc, total) => {
        if (app && app.abrirModalCobro) app.abrirModalCobro(desc, total);
    };
    window.cerrarModalCobro = () => {
        if (app && app.cerrarModalCobro) app.cerrarModalCobro();
    };
    window.setMontoRecibidoExacto = () => {
        if (app && app.setMontoRecibidoExacto) app.setMontoRecibidoExacto();
    };
    window.sumarMontoRecibido = (monto) => {
        if (app && app.sumarMontoRecibido) app.sumarMontoRecibido(monto);
    };
    window.setMontoRecibido = (monto) => {
        if (app && app.setMontoRecibido) app.setMontoRecibido(monto);
    };
    window.calcularCambioCobro = () => {
        if (app && app.calcularCambioCobro) app.calcularCambioCobro();
    };
    window.confirmarCobroTaquilla = () => {
        if (app && app.confirmarCobroTaquilla) app.confirmarCobroTaquilla();
    };
    window.mostrarComprobanteTaquilla = (datos) => {
        if (app && app.mostrarComprobanteTaquilla) app.mostrarComprobanteTaquilla(datos);
    };
    window.cerrarModalComprobante = () => {
        if (app && app.cerrarModalComprobante) app.cerrarModalComprobante();
    };
    window.nuevaVentaTaquilla = () => {
        if (app && app.nuevaVentaTaquilla) app.nuevaVentaTaquilla();
    };
    window.imprimirComprobanteTaquilla = () => {
        if (app && app.imprimirComprobanteTaquilla) app.imprimirComprobanteTaquilla();
    };
    window.descargarComprobanteTaquillaPDF = () => {
        if (app && app.descargarComprobanteTaquillaPDF) app.descargarComprobanteTaquillaPDF();
    };
});

// 3. EVENTOS Y LÓGICA GLOBAL (Fuera de la clase)
document.addEventListener('DOMContentLoaded', () => {
    // Dropdowns y listeners generales
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown-container')) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('show'));
        }
    });

    const pasEl = document.getElementById('pasajeros');
    if (pasEl) {
        const syncPassengers = () => {
            let val = parseInt(pasEl.value, 10);
            if (!isNaN(val) && val > 0 && window.app && window.app.tripDetails) {
                window.app.tripDetails.pasajeros = val;
            }
            if (window.app && window.app.currentView === 'checkout') {
                window.app.updateCheckoutPrice();
            }
        };
        pasEl.addEventListener('change', () => {
            if (!pasEl.value || parseInt(pasEl.value, 10) < 1) pasEl.value = 1;
            syncPassengers();
        });
        pasEl.addEventListener('input', syncPassengers);
    }
});

function inhabilitarFechasAnteriores() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const formattedToday = `${yyyy}-${mm}-${dd}`;

    // Calcular la fecha límite de un mes después
    const oneMonthLater = new Date(today);
    oneMonthLater.setMonth(today.getMonth() + 1);
    const yyyyMax = oneMonthLater.getFullYear();
    const mmMax = String(oneMonthLater.getMonth() + 1).padStart(2, '0');
    const ddMax = String(oneMonthLater.getDate()).padStart(2, '0');
    const formattedMax = `${yyyyMax}-${mmMax}-${ddMax}`;

    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const yyyyYest = yesterday.getFullYear();
    const mmYest = String(yesterday.getMonth() + 1).padStart(2, '0');
    const ddYest = String(yesterday.getDate()).padStart(2, '0');
    const formattedYesterday = `${yyyyYest}-${mmYest}-${ddYest}`;

    document.querySelectorAll('input[type="date"]').forEach(input => {
        // Para fechas de nacimiento: permitir pasado (1901 hasta ayer) y bloquear hoy/futuro
        if (input.closest('#register-form') || input.id === 'reg-birthdate' || input.id === 'perfil-fecha-nacimiento') {
            input.setAttribute('min', '1901-01-01');
            input.setAttribute('max', formattedYesterday);
            return;
        }
        input.setAttribute('min', formattedToday);
        input.setAttribute('max', formattedMax); // Restringir a máximo un mes después
        
        if (input.value) {
            if (input.value < formattedToday) {
                input.value = formattedToday;
            } else if (input.value > formattedMax) {
                input.value = formattedMax;
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', inhabilitarFechasAnteriores);
/*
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

    

document.addEventListener('DOMContentLoaded', inhabilitarFechasAnteriores);
const app = new AppState();*/
//const app = new AppState();