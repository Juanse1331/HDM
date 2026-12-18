/* Catálogo. Mismo formato que devolvería una API/CMS: facilita la migración. */
window.HDM = window.HDM || {};
HDM.products = [
  { id: "caneca-plastica-208l", category: "plasticos", icon: "drum",
    name: "Caneca plástica 208 L (55 galones)",
    summary: "Almacenamiento y transporte de productos químicos o agua.",
    description: [
      "Encuentra canecas plásticas y metálicas, envases industriales y soluciones de almacenamiento para tu empresa.",
      "Contamos con productos nuevos y reacondicionados, venta al por mayor y opciones de personalización."
    ],
    price: null, priceUnit: "P/U", images: ["assets/img/productos/envases-plasticos.png"],
    specs: [
      ["Capacidad nominal", "208 litros - 55 galones"],
      ["Capacidad de rebose", "216 litros aproximadamente"],
      ["Peso aproximado", "115 kg"],
      ["Material del cuerpo", "Polietileno de alta densidad (HDPE)"],
      ["Tipo de tapa", "Tapa plástica + aro metálico de sujeción (galvanizado)"],
      ["Forma", "Cilíndrica"],
      ["Diámetro superior (exterior)", "572 mm aproximadamente"],
      ["Diámetro inferior (exterior)", "572 mm aproximadamente"],
      ["Altura total", "Consultar con un asesor"],
      ["Estrías o canales", "2 laterales (superior o inferior)"],
      ["Pruebas de calidad", "Apilamiento, impacto y fugas"],
      ["Uso recomendado", "Almacenamiento y transporte de productos químicos o agua"],
      ["Colores", "Consultar con un asesor"]
    ] },
  { id: "canecas-metalicas", category: "metalicos", icon: "drum",
    name: "Canecas metálicas", summary: "Envases metálicos para uso industrial.",
    description: ["Canecas metálicas nuevas y reacondicionadas para uso industrial."], price: null, priceUnit: "P/U",
    images: ["assets/img/productos/canecas-metalicas.png"], specs: [] },
  { id: "iso-tanques", category: "ibc", icon: "cube",
    name: "ISO tanques", summary: "Contenedores IBC para líquidos a granel.",
    description: ["Contenedores y tanques IBC / ISO para el almacenamiento y transporte de líquidos a granel."], price: null, priceUnit: "P/U",
    images: ["assets/img/productos/iso-tanque-ibc.png"], specs: [] },
  { id: "accesorios", category: "accesorios", icon: "box",
    name: "Accesorios", summary: "Tapas, tapones y complementos para envases.",
    description: ["Tapas, tapones y accesorios para tus envases."], price: null, priceUnit: "P/U",
    images: ["assets/img/productos/accesorios.png"], specs: [] }
];
