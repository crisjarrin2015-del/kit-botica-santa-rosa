/* =========================================================
   CONFIGURACIÓN EDITABLE (modifica solo los datos aquí)
   ========================================================= */
const CONFIG = {
  nombreKit: "Kit Verano Protegido",
  precioKit: 79.90,
  precioPorSeparado: 86.30,
  whatsappNumero: "593988993628",
  productos: [
    "Bloqueador FPS 50 x 200 ml",
    "Suero de rehidratación oral x 500 ml",
    "Repelente spray x 120 ml",
    "Gel de aloe vera x 200 g"
  ],
  envios: {
    "Santiago de Surco": {
      costo: 5.00,
      gratisDesde: 120.00
    },
    "Barranco": {
      costo: 8.00,
      gratisDesde: null
    },
    "Chorrillos": {
      costo: 8.00,
      gratisDesde: null
    },
    "San Borja": {
      costo: 8.00,
      gratisDesde: null
    }
  }
};
/* =========================================================
   FIN DE LA CONFIGURACIÓN EDITABLE
   ========================================================= */

function formatearSoles(monto) {
  return "S/ " + monto.toFixed(2);
}

document.addEventListener("DOMContentLoaded", () => {
  // Referencias a elementos del HTML
  const precioKitTexto = document.getElementById("precio-kit-texto");
  const listaProductos = document.getElementById("lista-productos");
  const textoAhorro = document.getElementById("texto-ahorro");
  const selectCantidad = document.getElementById("cantidad");
  const radiosEntrega = document.querySelectorAll('input[name="entrega"]');
  const bloqueDistrito = document.getElementById("bloque-distrito");
  const selectDistrito = document.getElementById("distrito");
  const notaEnvioGratis = document.getElementById("nota-envio-gratis");
  const btnVerPedido = document.getElementById("btn-ver-pedido");

  const seccionResumen = document.getElementById("seccion-resumen");
  const resumenCantidad = document.getElementById("resumen-cantidad");
  const resumenEntrega = document.getElementById("resumen-entrega");
  const resumenSubtotal = document.getElementById("resumen-subtotal");
  const resumenEnvio = document.getElementById("resumen-envio");
  const resumenTotal = document.getElementById("resumen-total");
  const btnWhatsapp = document.getElementById("btn-whatsapp");

  // 1. Cargar datos iniciales en la tarjeta del kit
  precioKitTexto.textContent = formatearSoles(CONFIG.precioKit);

  CONFIG.productos.forEach((producto) => {
    const li = document.createElement("li");
    li.textContent = producto;
    listaProductos.appendChild(li);
  });

  const ahorro = CONFIG.precioPorSeparado - CONFIG.precioKit;
  textoAhorro.textContent =
    `Por separado: ${formatearSoles(CONFIG.precioPorSeparado)}. Ahorras ${formatearSoles(ahorro)}`;

  // 2. Cargar distritos en la lista desplegable
  Object.keys(CONFIG.envios).forEach((distrito) => {
    const option = document.createElement("option");
    option.value = distrito;
    const regla = CONFIG.envios[distrito];
    option.textContent = `${distrito} (${formatearSoles(regla.costo)})`;
    selectDistrito.appendChild(option);
  });

  function actualizarNotaDistrito() {
    const distritoElegido = selectDistrito.value;
    const regla = CONFIG.envios[distritoElegido];
    if (regla && regla.gratisDesde !== null) {
      notaEnvioGratis.textContent =
        `Envío gratis en ${distritoElegido} si tu subtotal es ${formatearSoles(regla.gratisDesde)} o más.`;
      notaEnvioGratis.classList.remove("oculto");
    } else {
      notaEnvioGratis.classList.add("oculto");
    }
  }

  // 3. Mostrar u ocultar el selector de distritos
  function obtenerTipoEntrega() {
    const seleccionado = document.querySelector('input[name="entrega"]:checked');
    return seleccionado ? seleccionado.value : "recojo";
  }

  radiosEntrega.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (obtenerTipoEntrega() === "delivery") {
        bloqueDistrito.classList.remove("oculto");
        actualizarNotaDistrito();
      } else {
        bloqueDistrito.classList.add("oculto");
      }
      seccionResumen.classList.add("oculto");
    });
  });

  selectDistrito.addEventListener("change", () => {
    actualizarNotaDistrito();
    seccionResumen.classList.add("oculto");
  });

  selectCantidad.addEventListener("change", () => {
    seccionResumen.classList.add("oculto");
  });

  // 4. Calcular y mostrar el resumen al pulsar "Ver mi pedido"
  btnVerPedido.addEventListener("click", () => {
    let cantidad = parseInt(selectCantidad.value, 10);
    if (isNaN(cantidad) || cantidad < 1) cantidad = 1;
    if (cantidad > 10) cantidad = 10;

    const subtotal = cantidad * CONFIG.precioKit;
    const tipoEntrega = obtenerTipoEntrega();

    let costoEnvio = 0;
    let textoEntrega = "Recojo en tienda";

    if (tipoEntrega === "delivery") {
      const distrito = selectDistrito.value;
      const regla = CONFIG.envios[distrito];
      textoEntrega = `Delivery a ${distrito}`;

      if (regla.gratisDesde !== null && subtotal >= regla.gratisDesde) {
        costoEnvio = 0;
      } else {
        costoEnvio = regla.costo;
      }
    }

    const total = subtotal + costoEnvio;

    // Mostrar valores en el resumen
    resumenCantidad.textContent = cantidad === 1 ? "1 kit" : `${cantidad} kits`;
    resumenEntrega.textContent = textoEntrega;
    resumenSubtotal.textContent = formatearSoles(subtotal);
    resumenEnvio.textContent =
      costoEnvio === 0 && tipoEntrega === "delivery"
        ? "S/ 0.00 (¡Envío gratis!)"
        : formatearSoles(costoEnvio);
    resumenTotal.textContent = formatearSoles(total);

    // Armar mensaje exacto de WhatsApp
    const mensaje =
      `Hola Rosa, quiero pedir ${cantidad} ${CONFIG.nombreKit}. ` +
      `Entrega: ${textoEntrega}. ` +
      `Total referencial: ${formatearSoles(total)}.`;

    const urlWhatsapp =
      `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
    btnWhatsapp.href = urlWhatsapp;

    seccionResumen.classList.remove("oculto");
    seccionResumen.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});