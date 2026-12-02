

const canvas = document.getElementById("lienzo");
const ctx = canvas.getContext("2d");

const radiosModo = document.querySelectorAll('input[name="seraImgOTxt"]');
const radiosDimension = document.querySelectorAll('input[name="sera2Do3D"]');
const radiosFuente = document.querySelectorAll('input[name="eligeFuente"]');
const radiosUnidad = document.querySelectorAll('input[name="unidad"]');

const controlTexto = document.getElementById("controlTexto");
const controlImagen = document.getElementById("controlImagen");

const inputTexto = document.getElementById("inputTexto");
const inputImagen = document.getElementById("inputImagen");
const colorDiseno = document.getElementById("colorDiseño");
const lucesLED = document.getElementById("lucesLED");
const colorLed = document.getElementById("colorLed");
const contenedorColorLed = colorLed.parentElement;
const btnDescargar = document.getElementById("btnDescargar");

function actualizarInterfaz() {
    const modoSeleccionado = document.querySelector('input[name="seraImgOTxt"]:checked').value;

    if (modoSeleccionado === "texto") {
        controlTexto.style.display = "flex";
        controlImagen.style.display = "none";
    } else {
        controlTexto.style.display = "none";
        controlImagen.style.display = "flex";
    }

    contenedorColorLed.style.display = lucesLED.checked ? "flex" : "none";
}

radiosModo.forEach(radio => radio.addEventListener("change", actualizarInterfaz));
lucesLED.addEventListener("change", actualizarInterfaz);

actualizarInterfaz();