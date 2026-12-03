
// Definir todas las varables constantes de los elementos
const canvas = document.getElementById("lienzo");
const ctx = canvas.getContext("2d");

const radiosModo = document.querySelectorAll('input[name="seraImgOTxt"]');
const radiosDimension = document.querySelectorAll('input[name="sera2Do3D"]');
const radiosFuente = document.querySelectorAll('input[name="eligeFuente"]');

const controlTexto = document.getElementById("controlTexto");
const controlImagen = document.getElementById("controlImagen");

const inputTexto = document.getElementById("inputTexto");
const inputImagen = document.getElementById("inputImagen");
const colorDiseno = document.getElementById("colorDiseño");
const lucesLED = document.getElementById("lucesLED");
const colorLed = document.getElementById("colorLed");
const contenedorColorLed = colorLed.parentElement;
const btnDescargar = document.getElementById("btnDescargar");
const vistaPrevia = document.getElementById("vistaPrevia");

let imagenSubida = null;

function oscurecerColor(hex, factor) {
    const r = Math.max(0, Math.floor(parseInt(hex.slice(1, 3), 16) * factor));
    const g = Math.max(0, Math.floor(parseInt(hex.slice(3, 5), 16) * factor));
    const b = Math.max(0, Math.floor(parseInt(hex.slice(5, 7), 16) * factor));
    return `rgb(${r}, ${g}, ${b})`;
}

function rgbAHex(rgbStr) {
    const [r, g, b] = rgbStr.match(/\d+/g).map(Number);
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");
}

function extraerSilueta(imagen, hexColor) {
    const auxCanvas = document.createElement("canvas");
    auxCanvas.width = imagen.width;
    auxCanvas.height = imagen.height;
    const auxCtx = auxCanvas.getContext("2d");

    auxCtx.drawImage(imagen, 0, 0);
    const imgData = auxCtx.getImageData(0, 0, auxCanvas.width, auxCanvas.height);
    const data = imgData.data;

    const esTransparente = data[3] === 0;
    const [bgR, bgG, bgB] = [data[0], data[1], data[2]];

    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);

    for (let i = 0; i < data.length; i += 4) {
        if (esTransparente) {
            if (data[i + 3] > 20) {
                data[i] = r;
                data[i + 1] = g;
                data[i + 2] = b;
            }
        } else {
            const diff = Math.abs(data[i] - bgR) + Math.abs(data[i + 1] - bgG) + Math.abs(data[i + 2] - bgB);
            if (diff < 65) {
                data[i + 3] = 0;
            } else {
                data[i] = r;
                data[i + 1] = g;
                data[i + 2] = b;
                data[i + 3] = 255;
            }
        }
    }

    auxCtx.putImageData(imgData, 0, 0);
    return auxCanvas;
}

function actualizarInterfaz() {
    const modo = document.querySelector('input[name="seraImgOTxt"]:checked').value;

    if (modo === "texto") {
        controlTexto.style.display = "flex";
        controlImagen.style.display = "none";
    } else {
        controlTexto.style.display = "none";
        controlImagen.style.display = "flex";
    }

    contenedorColorLed.style.visibility = lucesLED.checked ? "visible" : "hidden";
    dibujar();
}

function dibujarFondo() {
    ctx.fillStyle = "#100A00";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#1F1606";
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function dibujarTexto(es3D, colorPrincipal, conLed, hexLed) {
    const texto = inputTexto.value.trim() || "Art Cut";
    const fuente = document.querySelector('input[name="eligeFuente"]:checked').value;

    let tamanoFuente = 90;
    ctx.font = `700 ${tamanoFuente}px ${fuente}`;
    while (ctx.measureText(texto).width > canvas.width - 80 && tamanoFuente > 24) {
        tamanoFuente -= 4;
        ctx.font = `700 ${tamanoFuente}px ${fuente}`;
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const x = canvas.width / 2;
    const y = canvas.height / 2;

    const profundidad = es3D ? 10 : 2;

    // 1. Luz LED trasera del color exacto elegido
    if (conLed) {
        ctx.save();
        ctx.shadowColor = hexLed;
        ctx.shadowBlur = 55;
        ctx.fillStyle = hexLed;
        ctx.fillText(texto, x + profundidad, y + profundidad);
        ctx.fillText(texto, x + profundidad, y + profundidad);

        ctx.shadowColor = hexLed;
        ctx.shadowBlur = 16;
        ctx.fillText(texto, x + profundidad, y + profundidad);
        ctx.restore();
    }

    // 2. Relieve (delgado en 2D, grueso en 3D)
    for (let i = profundidad; i >= 1; i--) {
        ctx.fillStyle = oscurecerColor(colorPrincipal, 0.45);
        ctx.fillText(texto, x + i, y + i);
    }

    // 3. Cara frontal intacta del color elegido
    ctx.fillStyle = colorPrincipal;
    ctx.fillText(texto, x, y);

    // 4. Destello sutil solo en el contorno exterior sin teñir la superficie
    if (conLed) {
        ctx.save();
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = hexLed;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = hexLed;
        ctx.shadowBlur = 8;
        ctx.strokeText(texto, x, y);
        ctx.restore();
    }
}

function dibujarImagen(es3D, colorPrincipal, conLed, hexLed) {
    if (!imagenSubida) {
        ctx.fillStyle = "#FFF5DD";
        ctx.font = "500 18px 'Noto Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("Sube una imagen o logotipo para previsualizar", canvas.width / 2, canvas.height / 2);
        return;
    }

    const siluetaPrincipal = extraerSilueta(imagenSubida, colorPrincipal);
    const maxW = canvas.width - 120;
    const maxH = canvas.height - 120;
    const escala = Math.min(maxW / siluetaPrincipal.width, maxH / siluetaPrincipal.height);
    const w = siluetaPrincipal.width * escala;
    const h = siluetaPrincipal.height * escala;
    const x = (canvas.width - w) / 2;
    const y = (canvas.height - h) / 2;

    const profundidad = es3D ? 10 : 2;
    const siluetaLed = conLed ? extraerSilueta(imagenSubida, hexLed) : null;

    // 1. Luz LED trasera del color exacto elegido
    if (conLed) {
        ctx.save();
        ctx.shadowColor = hexLed;
        ctx.shadowBlur = 55;
        ctx.drawImage(siluetaLed, x + profundidad, y + profundidad, w, h);
        ctx.drawImage(siluetaLed, x + profundidad, y + profundidad, w, h);

        ctx.shadowColor = hexLed;
        ctx.shadowBlur = 16;
        ctx.drawImage(siluetaLed, x + profundidad, y + profundidad, w, h);
        ctx.restore();
    }

    // 2. Relieve (delgado en 2D, grueso en 3D)
    const hexSombra = rgbAHex(oscurecerColor(colorPrincipal, 0.45));
    const silueta3D = extraerSilueta(imagenSubida, hexSombra);
    for (let i = profundidad; i >= 1; i--) {
        ctx.drawImage(silueta3D, x + i, y + i, w, h);
    }

    // 3. Cara frontal intacta del color elegido
    ctx.drawImage(siluetaPrincipal, x, y, w, h);
}



function dibujar() {
    dibujarFondo();

    const modo = document.querySelector('input[name="seraImgOTxt"]:checked').value;
    const es3D = document.querySelector('input[name="sera2Do3D"]:checked').value === "en3D";
    const colorPrincipal = colorDiseno.value;
    const conLed = lucesLED.checked;
    const hexLed = colorLed.value;

    if (modo === "texto") {
        dibujarTexto(es3D, colorPrincipal, conLed, hexLed);
    } else {
        dibujarImagen(es3D, colorPrincipal, conLed, hexLed);
    }

}

function cargarArchivoImagen(archivo) {
    if (!archivo || !archivo.type.startsWith("image/")) return;

    const lector = new FileReader();
    lector.onload = (evento) => {
        const img = new Image();
        img.onload = () => {
            imagenSubida = img;

            if (typeof DataTransfer !== "undefined") {
                const dt = new DataTransfer();
                dt.items.add(archivo);
                inputImagen.files = dt.files;
            }

            const radioImagen = document.querySelector('input[name="seraImgOTxt"][value="imagen"]');
            if (radioImagen && !radioImagen.checked) {
                radioImagen.checked = true;
                actualizarInterfaz();
            } else {
                dibujar();
            }
        };
        img.src = evento.target.result;
    };
    lector.readAsDataURL(archivo);
}

inputImagen.addEventListener("change", (e) => {
    const archivo = e.target.files[0];
    cargarArchivoImagen(archivo);
});

let contadorArrastre = 0;

document.addEventListener("dragenter", (e) => {
    e.preventDefault();
    if ([...e.dataTransfer.items].some(item => item.kind === "file")) {
        contadorArrastre++;
        vistaPrevia.classList.add("arrastrando");
        controlImagen.classList.add("arrastrando");
    }
});

document.addEventListener("dragover", (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
});

document.addEventListener("dragleave", (e) => {
    e.preventDefault();
    contadorArrastre = Math.max(0, contadorArrastre - 1);
    if (contadorArrastre === 0) {
        vistaPrevia.classList.remove("arrastrando");
        controlImagen.classList.remove("arrastrando");
    }
});

document.addEventListener("drop", (e) => {
    e.preventDefault();
    contadorArrastre = 0;
    vistaPrevia.classList.remove("arrastrando");
    controlImagen.classList.remove("arrastrando");

    const archivo = e.dataTransfer.files[0];
    cargarArchivoImagen(archivo);
});

btnDescargar.addEventListener("click", () => {
    const enlace = document.createElement("a");
    enlace.download = "diseno-art-cut.png";
    enlace.href = canvas.toDataURL("image/png");
    enlace.click();
});

radiosModo.forEach(r => r.addEventListener("change", actualizarInterfaz));
radiosDimension.forEach(r => r.addEventListener("change", dibujar));
radiosFuente.forEach(r => r.addEventListener("change", dibujar));

inputTexto.addEventListener("input", dibujar);
colorDiseno.addEventListener("input", dibujar);
lucesLED.addEventListener("change", actualizarInterfaz);
colorLed.addEventListener("input", dibujar);


document.fonts.ready.then(() => {
    actualizarInterfaz();
});

