const form = document.querySelector('form');
const inputNombre = document.getElementById('nombreDelUsuario');
const inputLogo = document.getElementById('logoImagen');
const vistaPrevia = document.getElementById('vistaPreviaLogo');
const telefono = '526331194536';
let urlAnterior = null;

// Aviso opcional para cuando suban un PDF
const avisoPdf = document.createElement('p');
avisoPdf.style.display = 'none';
vistaPrevia.insertAdjacentElement('afterend', avisoPdf);

vistaPrevia.style.display = 'none';

function limpiarVistaPrevia() {
    if (urlAnterior) {
        URL.revokeObjectURL(urlAnterior);
        urlAnterior = null;
    }
    vistaPrevia.removeAttribute('src');
    vistaPrevia.style.display = 'none';
    avisoPdf.style.display = 'none';
    avisoPdf.textContent = '';
}

inputLogo.addEventListener('change', () => {
    const archivo = inputLogo.files[0];
    limpiarVistaPrevia();

    if (!archivo) return;

    const esImagen = archivo.type.startsWith('image/');
    const esPdf = archivo.type === 'application/pdf' || archivo.name.toLowerCase().endsWith('.pdf');

    if (!esImagen && !esPdf) {
        inputLogo.value = '';
        return;
    }

    urlAnterior = URL.createObjectURL(archivo);

    if (esImagen) {
        vistaPrevia.src = urlAnterior;
        vistaPrevia.style.display = 'block';
    } else if (esPdf) {
        avisoPdf.textContent = `PDF seleccionado: ${archivo.name}`;
        avisoPdf.style.display = 'block';
    }
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = inputNombre.value.trim();
    if (!nombre) {
        inputNombre.focus();
        return;
    }

    const archivo = inputLogo.files[0];
    const infoArchivo = archivo
        ? `${archivo.name} (lo adjunto en el chat)`
        : 'Sin archivo adjunto';

    const mensaje = [
        'Hola, quiero hacer un pedido en *Art Cut*:',
        `• *Nombre:* ${nombre}`,
        `• *Logo:* ${infoArchivo}`
    ].join('\n');

    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
});