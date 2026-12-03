


const form = document.querySelector('form');
const inputNombre = document.getElementById('nombreDelUsuario');
const inputAsunto = document.getElementById('asuntoMensaje');
const btnWhatsApp = document.getElementById('btnWhatsApp');
const telefono = '526333339696';

// Activa o desactiva el botón según si ambos campos tienen texto
function validarCampos() {
    const nombreValido = inputNombre.value.trim() !== '';
    const asuntoValido = inputAsunto.value.trim() !== '';
    btnWhatsApp.disabled = !(nombreValido && asuntoValido);
}

inputNombre.addEventListener('input', validarCampos);
inputAsunto.addEventListener('input', validarCampos);
validarCampos(); // Ejecuta al cargar (útil si el navegador autocompleta los campos)

// pa poner buen día/tarde/noche
function obtenerSaludo() {
    const hora = new Date().getHours();
    if (hora >= 5 && hora < 12) return 'Buenos días';
    if (hora >= 12 && hora < 19) return 'Buenas tardes';
    return 'Buenas noches';
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = inputNombre.value.trim();
    const asunto = inputAsunto.value.trim();

    if (!nombre || !asunto) return;

    const mensaje = [
        `${obtenerSaludo()}, me comunico desde su página web.`,
        `Mi nombre es ${nombre}, me interesa comunicarme con usted, aquí le explico un poco el asunto.`,
        `Asunto: ${asunto}`
    ].join('\n');

    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
});