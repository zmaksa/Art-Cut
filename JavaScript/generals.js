

// Botón que se desactiva hasta que pasen 2 segundos para evitar pulsaciones por error

setTimeout(() => {
    document.querySelectorAll("a").forEach(enlace => {
      enlace.style.pointerEvents = "auto";
      enlace.style.opacity = "1";
    });
  }, 1000);