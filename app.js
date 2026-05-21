document.addEventListener('DOMContentLoaded', () => {
    // Nav Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            navbar.style.background = 'rgba(8, 10, 15, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(8, 10, 15, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    hamburger.addEventListener('click', () => {
        alert("Menú móvil interactivo.");
    });

    // Diagnostic Simulator Logic
    const btnDiagnosticar = document.getElementById('btn-diagnosticar');
    const sintomaSelect = document.getElementById('sintoma');
    const resultadoBox = document.getElementById('resultado-diagnostico');

    const baseDeDatosFallas = {
        'tirones': {
            titulo: 'Falla en Sistema de Encendido',
            descripcion: 'Los tirones o cascabeleos al usar gas suelen indicar bujías desgastadas, cables de bujía defectuosos o una mala calibración del reductor de GNV/GLP.',
            solucion: 'Revisión con osciloscopio de bobinas/bujías y calibración computarizada del mapa de gas.',
            color: '#ff9a44'
        },
        'check_engine': {
            titulo: 'Alerta del Módulo de Control (ECU)',
            descripcion: 'La computadora ha detectado valores fuera de rango, comúnmente del sensor de oxígeno o sensor MAP debido a la combustión del gas.',
            solucion: 'Escaneo con equipo OBD-II avanzado y emulación correcta de sensores para GNV/GLP.',
            color: '#00e1ff'
        },
        'no_pasa_gas': {
            titulo: 'Falla en Conmutador o Sensor',
            descripcion: 'El sistema no detecta las condiciones ideales para el cambio, o hay un filtro de gas obstruido bloqueando el flujo.',
            solucion: 'Inspección de sensores, cambio de filtro de fase líquida/gaseosa y mantenimiento del reductor.',
            color: '#fc6076'
        },
        'olor_gas': {
            titulo: 'Fuga en Líneas de Alta o Baja Presión',
            descripcion: '¡Precaución! Existe una filtración en las mangueras, conexiones de la válvula del tanque o riel de inyectores.',
            solucion: 'Testeo de fugas con detector electrónico y reemplazo preventivo de mangueras resecas.',
            color: '#ff3333'
        },
        'ralenti_inestable': {
            titulo: 'Falla en Válvula IAC o Inyectores Sucios',
            descripcion: 'El motor no mantiene las RPM mínimas debido a inyectores de gas obstruidos o cuerpo de aceleración sucio.',
            solucion: 'Limpieza de inyectores por ultrasonido y mantenimiento del cuerpo de aceleración electrónico.',
            color: '#00ff88'
        }
    };

    btnDiagnosticar.addEventListener('click', () => {
        const sintoma = sintomaSelect.value;
        if (!sintoma) {
            alert('Por favor, selecciona un síntoma de la lista.');
            return;
        }

        // Show loading animation
        resultadoBox.innerHTML = `
            <div class="radar-scan"></div>
            <p class="wait-text">Analizando parámetros de la ECU...</p>
        `;

        // Simulate API/Diagnosis delay
        setTimeout(() => {
            const data = baseDeDatosFallas[sintoma];
            resultadoBox.innerHTML = `
                <div style="text-align: left; animation: fadeInDown 0.5s;">
                    <h3 style="color: ${data.color}; margin-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.5rem;">
                        <i class="fa-solid fa-triangle-exclamation"></i> Diagnóstico: ${data.titulo}
                    </h3>
                    <p style="color: #e2e8f0; margin-bottom: 1rem; line-height: 1.5;"><strong>Análisis:</strong> ${data.descripcion}</p>
                    <p style="color: #00ff88; background: rgba(0,255,136,0.1); padding: 1rem; border-radius: 8px; border: 1px solid rgba(0,255,136,0.2);">
                        <i class="fa-solid fa-wrench"></i> <strong>Recomendación Mecatrónica:</strong> ${data.solucion}
                    </p>
                    <a href="#contacto" class="btn-glow" style="margin-top: 1.5rem; width: 100%; justify-content: center;">Agendar Revisión</a>
                </div>
            `;
        }, 1500);
    });

    // Booking Form Submission Simulator
    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = bookingForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Procesando...';
        btn.style.opacity = '0.7';

        setTimeout(() => {
            bookingForm.innerHTML = `
                <div style="padding: 2rem; background: rgba(0,255,136,0.1); border: 1px solid var(--accent-green); border-radius: 12px; animation: fadeInDown 0.5s;">
                    <i class="fa-solid fa-circle-check" style="font-size: 3rem; color: var(--accent-green); margin-bottom: 1rem;"></i>
                    <h3 style="color: #fff; margin-bottom: 0.5rem;">¡Cita Confirmada!</h3>
                    <p style="color: var(--text-muted);">Te hemos enviado un correo/SMS con los detalles de tu reserva en Mecatrónica Ángel. ¡Te esperamos!</p>
                </div>
            `;
        }, 2000);
    });
});
