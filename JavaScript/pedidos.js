

const inputLogo = document.getElementById('logoImagen');
const vistaPrevia = document.getElementById('vistaPreviaLogo');
let urlAnterior = null;

inputLogo.addEventListener('change', () => {
    const archivo = inputLogo.files[0];

    if (urlAnterior) {
        URL.revokeObjectURL(urlAnterior);
        urlAnterior = null;
    }

    if (!archivo || !archivo.type.startsWith('image/')) {
        inputLogo.value = '';
        vistaPrevia.removeAttribute('src');
        vistaPrevia.style.display = 'none';
        return;
    }

    urlAnterior = URL.createObjectURL(archivo);
    vistaPrevia.src = urlAnterior;
    vistaPrevia.style.display = 'block';
});