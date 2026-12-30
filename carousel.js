
// ===== SOLO EDITA ESTA SECCIÓN =====
const CONFIG = {
  telefonoWhatsApp: "5212216699976", // Reemplaza con 521 + tu número de 10 dígitos (sin espacios)
  totalBoletos: 670,                 // Cambia si usas otra cantidad
  precioBoleto: 99,

  // Agrega o mueve números separados por comas.
  // Si un número está en ambas listas, gana "pagados".
  apartados: [],
  pagados: [14],
};
// ===================================

const digitos = String(CONFIG.totalBoletos).length;
const apartadosSet = new Set(CONFIG.apartados);
const pagadosSet = new Set(CONFIG.pagados);
const seleccionados = new Set();

const grid = document.getElementById("grid-boletos");
const contadorEl = document.getElementById("contador");
const inputBuscar = document.getElementById("buscar");
const btnSoloDisp = document.getElementById("solo-disponibles");
const barra = document.getElementById("barra-seleccion");
const selResumen = document.getElementById("sel-resumen");
const selNumeros = document.getElementById("sel-numeros");
const btnLimpiar = document.getElementById("btn-limpiar");
const btnWhatsApp = document.getElementById("btn-whatsapp");

let soloDisponibles = false;

function formatear(numero) {
  return String(numero).padStart(digitos, "0");
}

function renderizarBoletos() {
  const fragmento = document.createDocumentFragment();
  let disponibles = 0;

  for (let i = 1; i <= CONFIG.totalBoletos; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "boleto";
    btn.dataset.num = i;
    btn.textContent = formatear(i);

    if (pagadosSet.has(i)) {
      btn.classList.add("pagado");
      btn.disabled = true;
      btn.dataset.estado = "pagado";
    } else if (apartadosSet.has(i)) {
      btn.classList.add("apartado");
      btn.disabled = true;
      btn.dataset.estado = "apartado";
    } else {
      btn.dataset.estado = "disponible";
      disponibles++;
    }

    fragmento.appendChild(btn);
  }

  grid.innerHTML = "";
  grid.appendChild(fragmento);
  contadorEl.textContent = `Disponibles: ${disponibles} de ${CONFIG.totalBoletos}`;
}

function aplicarFiltros() {
  const texto = inputBuscar.value.trim();
  const botones = grid.querySelectorAll(".boleto");

  botones.forEach((btn) => {
    const coincideTexto = texto === "" || btn.textContent.includes(texto);
    const coincideEstado = !soloDisponibles || btn.dataset.estado === "disponible";
    btn.classList.toggle("oculto", !(coincideTexto && coincideEstado));
  });
}

function actualizarBarra() {
  const lista = Array.from(seleccionados).sort((a, b) => a - b);

  if (lista.length === 0) {
    barra.classList.add("oculta");
    return;
  }

  const total = lista.length * CONFIG.precioBoleto;
  const etiqueta = lista.length === 1 ? "boleto" : "boletos";

  selResumen.textContent = `${lista.length} ${etiqueta} — $${total.toLocaleString("es-MX")} MXN`;
  selNumeros.textContent = lista.map(formatear).join(", ");
  barra.classList.remove("oculta");
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".boleto");
  if (!btn || btn.disabled) return;

  const num = Number(btn.dataset.num);
  if (seleccionados.has(num)) {
    seleccionados.delete(num);
    btn.classList.remove("seleccionado");
  } else {
    seleccionados.add(num);
    btn.classList.add("seleccionado");
  }

  actualizarBarra();
});

inputBuscar.addEventListener("input", aplicarFiltros);

btnSoloDisp.addEventListener("click", () => {
  soloDisponibles = !soloDisponibles;
  btnSoloDisp.classList.toggle("activo", soloDisponibles);
  aplicarFiltros();
});

btnLimpiar.addEventListener("click", () => {
  seleccionados.clear();
  grid.querySelectorAll(".boleto.seleccionado").forEach((b) => b.classList.remove("seleccionado"));
  actualizarBarra();
});

btnWhatsApp.addEventListener("click", () => {
  const lista = Array.from(seleccionados).sort((a, b) => a - b);
  if (lista.length === 0) return;

  const total = lista.length * CONFIG.precioBoleto;
  const numerosTxt = lista.map(formatear).join(", ");
  const mensaje =
    `Hola, quiero apartar estos boletos para la Rifa con Causa de Leonas Huauchinango:\n` +
    `Números: ${numerosTxt}\n` +
    `Total: $${total.toLocaleString("es-MX")} MXN`;

  const url = `https://wa.me/${CONFIG.telefonoWhatsApp}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank", "noopener");
});

renderizarBoletos();
