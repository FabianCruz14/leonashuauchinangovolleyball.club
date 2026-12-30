const carrusel = document.querySelector("[data-carrusel]");

if (carrusel) {
  const track = carrusel.querySelector(".carrusel__track");
  const slides = Array.from(carrusel.querySelectorAll(".carrusel__slide"));
  const btnPrev = carrusel.querySelector(".carrusel__btn--prev");
  const btnNext = carrusel.querySelector(".carrusel__btn--next");
  const dotsWrap = carrusel.querySelector(".carrusel__dots");

  let indiceActual = 0;
  let timerAuto = null;

  const anioEl = document.getElementById("anio");
  if (anioEl) anioEl.textContent = new Date().getFullYear();

  if (slides.length <= 1) {
    btnPrev.hidden = true;
    btnNext.hidden = true;
    dotsWrap.hidden = true;
  } else {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carrusel__dot";
      dot.setAttribute("aria-label", `Ver foto ${i + 1} de ${slides.length}`);
      dot.addEventListener("click", () => {
        irASlide(i);
        reiniciarAuto();
      });
      dotsWrap.appendChild(dot);
    });

    const dots = Array.from(dotsWrap.querySelectorAll(".carrusel__dot"));

    function actualizarDots(indice) {
      indiceActual = indice;
      dots.forEach((dot, i) => {
        const activo = i === indice;
        dot.classList.toggle("activo", activo);
        dot.setAttribute("aria-current", activo ? "true" : "false");
      });
    }

    function irASlide(indice) {
      const destino = (indice + slides.length) % slides.length;
      track.scrollTo({
        left: destino * track.clientWidth,
        behavior: "smooth",
      });
      actualizarDots(destino);
    }

    btnPrev.addEventListener("click", () => {
      irASlide(indiceActual - 1);
      reiniciarAuto();
    });

    btnNext.addEventListener("click", () => {
      irASlide(indiceActual + 1);
      reiniciarAuto();
    });

    // Sincroniza los puntos al deslizar con el dedo
    let rafId = null;
    track.addEventListener("scroll", () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (track.clientWidth === 0) return;
        const nuevo = Math.round(track.scrollLeft / track.clientWidth);
        if (nuevo !== indiceActual && nuevo >= 0 && nuevo < slides.length) {
          actualizarDots(nuevo);
        }
      });
    });

    // Flechas del teclado en computadora
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        irASlide(indiceActual - 1);
        reiniciarAuto();
      } else if (e.key === "ArrowRight") {
        irASlide(indiceActual + 1);
        reiniciarAuto();
      }
    });

    // Auto-avance suave cada 5 segundos
    function iniciarAuto() {
      if (timerAuto) return;
      timerAuto = setInterval(() => {
        irASlide(indiceActual + 1);
      }, 5000);
    }

    function detenerAuto() {
      if (!timerAuto) return;
      clearInterval(timerAuto);
      timerAuto = null;
    }

    function reiniciarAuto() {
      detenerAuto();
      iniciarAuto();
    }

    carrusel.addEventListener("mouseenter", detenerAuto);
    carrusel.addEventListener("mouseleave", iniciarAuto);
    carrusel.addEventListener("touchstart", detenerAuto, { passive: true });
    carrusel.addEventListener("touchend", reiniciarAuto, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) detenerAuto();
      else iniciarAuto();
    });

    window.addEventListener("resize", () => {
      track.scrollTo({ left: indiceActual * track.clientWidth });
    });

    actualizarDots(0);
    iniciarAuto();
  }
  // ===== FORMULARIO DE INFORMES =====
const TELEFONO_CLUB = "5212216699976";
const formInformes = document.getElementById("form-informes");

if (formInformes) {
  const inputNombre = document.getElementById("prospecto-nombre");
  const inputEdad = document.getElementById("prospecto-edad");

  formInformes.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombreProspecto = inputNombre.value.trim();
    const edadProspecto = inputEdad.value.trim();

    if (!nombreProspecto || !edadProspecto) {
      formInformes.reportValidity();
      return;
    }

    const mensaje = `Hola, soy ${nombreProspecto} y tengo ${edadProspecto} años, me gustaría obtener información acerca de los entrenamientos de voleibol.`;
    const url = `https://wa.me/${TELEFONO_CLUB}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank", "noopener");
  });
}
}
