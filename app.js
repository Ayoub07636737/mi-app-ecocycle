/**
 * Base de datos ampliada (15 productos).
 * Cada producto define partes reciclables y una alternativa consciente.
 */
const PRODUCT_DATABASE = [
  {
    barcode: "750100000001",
    name: "Champú líquido",
    parts: [
      { component: "Cuerpo de plástico", destination: "Contenedor Amarillo" },
      { component: "Tapón", destination: "Punto Limpio" },
      { component: "Caja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Prueba una barra de champú sólido en envase de papel reciclado.",
  },
  {
    barcode: "750100000002",
    name: "Gel de ducha",
    parts: [
      { component: "Cuerpo de plástico", destination: "Contenedor Amarillo" },
      { component: "Tapón", destination: "Punto Limpio" },
      { component: "Caja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Elige gel en formato recargable para reducir envases de un solo uso.",
  },
  {
    barcode: "750100000003",
    name: "Crema corporal",
    parts: [
      { component: "Cuerpo de plástico", destination: "Contenedor Amarillo" },
      { component: "Tapón", destination: "Punto Limpio" },
      { component: "Caja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Busca crema en tarro reutilizable con opción de recarga en tienda.",
  },
  {
    barcode: "750100000004",
    name: "Detergente concentrado",
    parts: [
      { component: "Cuerpo de plástico", destination: "Contenedor Amarillo" },
      { component: "Tapón", destination: "Punto Limpio" },
      { component: "Caja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Considera tiras de detergente sólido para evitar botellas plásticas.",
  },
  {
    barcode: "750100000005",
    name: "Limpiador multiusos",
    parts: [
      { component: "Cuerpo de plástico", destination: "Contenedor Amarillo" },
      { component: "Tapón", destination: "Punto Limpio" },
      { component: "Caja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Usa tabletas recargables que se disuelven en una botella reutilizable.",
  },
  {
    barcode: "750100000006",
    name: "Leche",
    parts: [
      { component: "Envase de cartón", destination: "Contenedor Azul" },
      { component: "Tapón", destination: "Punto Limpio" },
    ],
    alternative: "Compra leche en botella retornable de vidrio en comercios locales.",
  },
  {
    barcode: "750100000007",
    name: "Botella de vino",
    parts: [
      { component: "Botella de vidrio", destination: "Contenedor de Vidrio" },
      { component: "Corcho o cápsula", destination: "Punto Limpio" },
      { component: "Caja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Prefiere vinos con sistema de devolución de botella o refill.",
  },
  {
    barcode: "750100000008",
    name: "Envase de yogur",
    parts: [
      { component: "Vaso de plástico", destination: "Contenedor Amarillo" },
      { component: "Tapa", destination: "Punto Limpio" },
      { component: "Faja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Elige yogur a granel o en frasco de vidrio retornable.",
  },
  {
    barcode: "750100000009",
    name: "Caja de pizza",
    parts: [
      { component: "Caja de cartón limpia", destination: "Contenedor Azul" },
      { component: "Restos grasos", destination: "Punto Limpio" },
    ],
    alternative: "Usa platos reutilizables y evita empaques de un solo uso.",
  },
  {
    barcode: "750100000010",
    name: "Agua embotellada",
    parts: [
      { component: "Botella de plástico", destination: "Contenedor Amarillo" },
      { component: "Tapón", destination: "Punto Limpio" },
      { component: "Etiqueta", destination: "Contenedor Amarillo" },
    ],
    alternative: "Utiliza botella reutilizable y filtro de agua en casa.",
  },
  {
    barcode: "750100000011",
    name: "Mermelada",
    parts: [
      { component: "Frasco de vidrio", destination: "Contenedor de Vidrio" },
      { component: "Tapa metálica", destination: "Punto Limpio" },
      { component: "Etiqueta de papel", destination: "Contenedor Azul" },
    ],
    alternative: "Compra mermelada en envase retornable o prepara en casa.",
  },
  {
    barcode: "750100000012",
    name: "Cereal",
    parts: [
      { component: "Caja de cartón", destination: "Contenedor Azul" },
      { component: "Bolsa interior", destination: "Contenedor Amarillo" },
    ],
    alternative: "Compra cereal a granel en frascos reutilizables.",
  },
  {
    barcode: "750100000013",
    name: "Salsa de tomate",
    parts: [
      { component: "Botella de vidrio", destination: "Contenedor de Vidrio" },
      { component: "Tapa", destination: "Punto Limpio" },
      { component: "Caja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Escoge salsa en frasco retornable o recargable.",
  },
  {
    barcode: "750100000014",
    name: "Jabón de manos",
    parts: [
      { component: "Envase de plástico", destination: "Contenedor Amarillo" },
      { component: "Dispensador", destination: "Punto Limpio" },
      { component: "Caja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Cambia a jabón sólido o a recargas en bolsa flexible.",
  },
  {
    barcode: "750100000015",
    name: "Aceite de oliva",
    parts: [
      { component: "Botella de vidrio", destination: "Contenedor de Vidrio" },
      { component: "Tapón", destination: "Punto Limpio" },
      { component: "Caja de cartón", destination: "Contenedor Azul" },
    ],
    alternative: "Compra aceite a granel y reutiliza tu botella.",
  },
];

const ICON_MAP = {
  plastico: "🟡",
  carton: "🔵",
  vidrio: "🟢",
  "punto limpio": "⚪",
};

const scanButton = document.getElementById("scanButton");
const scanStatus = document.getElementById("scanStatus");
const scannerVisual = document.getElementById("scannerVisual");
const resultCard = document.getElementById("resultCard");
const productName = document.getElementById("productName");
const barcodeTag = document.getElementById("barcodeTag");
const wasteParts = document.getElementById("wasteParts");
const ecoAlternative = document.getElementById("ecoAlternative");
const mapsButton = document.getElementById("mapsButton");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const impactCounter = document.getElementById("impactCounter");

let recycledCount = 0;

/**
 * Devuelve un icono en función del tipo de material/destino.
 * @param {{component: string, destination: string}} part
 * @returns {string}
 */
function getPartIcon(part) {
  const normalizedText = `${part.component} ${part.destination}`.toLowerCase();

  if (normalizedText.includes("vidrio")) {
    return ICON_MAP.vidrio;
  }
  if (normalizedText.includes("cartón") || normalizedText.includes("carton")) {
    return ICON_MAP.carton;
  }
  if (normalizedText.includes("punto limpio")) {
    return ICON_MAP["punto limpio"];
  }
  return ICON_MAP.plastico;
}

/**
 * Simula la activación de cámara y el escaneo con animación láser durante 2 segundos.
 */
function simulateScan() {
  scanStatus.textContent = "Cámara activa... escaneando código";
  scanButton.disabled = true;
  scannerVisual.classList.remove("scanner-visual--hidden");

  setTimeout(() => {
    const detectedProduct =
      PRODUCT_DATABASE[Math.floor(Math.random() * PRODUCT_DATABASE.length)];

    renderProductCard(detectedProduct);
    scanStatus.textContent = `Producto detectado: ${detectedProduct.name}`;
    scanButton.disabled = false;
    scannerVisual.classList.add("scanner-visual--hidden");
  }, 2000);
}

/**
 * Busca un producto por nombre en el buscador manual.
 * @param {SubmitEvent} event
 */
function handleManualSearch(event) {
  event.preventDefault();

  const term = searchInput.value.trim().toLowerCase();
  if (!term) {
    scanStatus.textContent = "Escribe el nombre de un producto para buscar.";
    return;
  }

  const foundProduct = PRODUCT_DATABASE.find((product) =>
    product.name.toLowerCase().includes(term),
  );

  if (!foundProduct) {
    scanStatus.textContent = "No encontramos ese producto. Intenta con otro nombre.";
    return;
  }

  renderProductCard(foundProduct);
  scanStatus.textContent = `Resultado manual: ${foundProduct.name}`;
}

/**
 * Suma una consulta exitosa al contador de impacto.
 */
function updateImpactCounter() {
  recycledCount += 1;
  impactCounter.textContent = String(recycledCount);
}

/**
 * Renderiza la tarjeta de resultados en la interfaz.
 * @param {{barcode: string, name: string, parts: Array<{component: string, destination: string}>, alternative: string}} product
 */
function renderProductCard(product) {
  productName.textContent = product.name;
  barcodeTag.textContent = `Código: ${product.barcode}`;

  wasteParts.innerHTML = "";
  product.parts.forEach((part) => {
    const li = document.createElement("li");
    const icon = getPartIcon(part);
    li.textContent = `${icon} ${part.component} → ${part.destination}`;
    wasteParts.appendChild(li);
  });

  ecoAlternative.textContent = product.alternative;
  resultCard.classList.remove("card--hidden");
  updateImpactCounter();
}

/**
 * Abre Google Maps en una nueva pestaña con búsqueda predefinida.
 */
function openRecyclingPoints() {
  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=centro+de+reciclaje";
  window.open(mapsUrl, "_blank", "noopener,noreferrer");
}

scanButton.addEventListener("click", simulateScan);
searchForm.addEventListener("submit", handleManualSearch);
mapsButton.addEventListener("click", openRecyclingPoints);
