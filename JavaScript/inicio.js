
// Carrusel
const carrusel = document.querySelector(".mostrarCarrusel");
const fotos = document.querySelectorAll(".imagenTrabajo");
const btnRetroceder = document.querySelector(".retrocederCarrusel");
const btnAvanzar = document.querySelector(".avanzarCarrusel");

let indice = 0;

function actualizarCarrusel() {
    const gap = parseFloat(getComputedStyle(carrusel).gap) || 0;
    const paso = fotos[0].offsetWidth + gap;
    carrusel.style.transform = `translateX(-${indice * paso}px)`;
}

// recalcular si pasa alog
window.addEventListener("resize", actualizarCarrusel);

//cambiar automatico
function siguienteImagen() {
    indice = (indice + 1) % fotos.length;
    actualizarCarrusel();
}
let intervalo = setInterval(siguienteImagen, 2000);
function reiniciarIntervalo() {
    clearInterval(intervalo);
    intervalo = setInterval(siguienteImagen, 2000);
}
btnAvanzar.addEventListener("click", () => {
    siguienteImagen();
    detenerCarrusel();
});

btnRetroceder.addEventListener("click", () => {
    indice = (indice - 1 + fotos.length) % fotos.length;
    actualizarCarrusel();
    detenerCarrusel();
});

//detener el movimiento automático del carrusel
function detenerCarrusel() {
    clearInterval(intervalo);
    intervalo = null;
}

// let inicioX = 0;
// let finX = 0;
// const umbralDeslizar = 50;

// para que deslice en moviles
// const zonaTactil = carrusel.parentElement || carrusel;

// zonaTactil.addEventListener("touchstart", (e) => {
//     inicioX = e.touches[0].clientX;
// }, { passive: true });

// zonaTactil.addEventListener("touchend", (e) => {
//     finX = e.changedTouches[0].clientX;
//     const diferencia = finX - inicioX;

//     if (Math.abs(diferencia) > umbralDeslizar) {
//         if (diferencia < 0) {
//             siguienteImagen();
//         } else {
//             indice = (indice - 1 + fotos.length) % fotos.length;
//             actualizarCarrusel();
//         }
//         detenerCarrusel();
//     }
// }, { passive: true });
// no funcionó :v