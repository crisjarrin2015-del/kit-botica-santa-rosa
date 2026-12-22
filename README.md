# Pide tu Kit Verano Protegido — Botica Santa Rosa

Página web sencilla de una sola vista para que los clientes pidan el **Kit Verano Protegido** desde el celular y envíen su pedido directamente por WhatsApp.

## Cómo abrir la página

1. Guarda los 4 archivos (`index.html`, `styles.css`, `script.js` y `README.md`) dentro de una misma carpeta.
2. Haz doble clic en **`index.html`** para abrirlo en tu navegador (Chrome, Edge, Safari, etc.).
3. No requiere servidor, instalación ni conexión a bases de datos.

## Cómo cambiar precios, productos, envíos o el WhatsApp

Todos los datos se cambian en **un solo lugar**: abre el archivo **`script.js`** con el Bloc de notas (o cualquier editor de texto) y busca la sección `CONFIG` al inicio del archivo:

```javascript
const CONFIG = {
  nombreKit: "Kit Verano Protegido",
  precioKit: 79.90,
  precioPorSeparado: 86.30,
  whatsappNumero: "51999999999",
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