/* Datos de la empresa: único lugar a editar. Al migrar a una web completa pasan a CMS/API. */
window.HDM = window.HDM || {};
HDM.site = {
  name: "Comercial de Envases y Agrícola HDM S.A.S.",
  shortName: "HDM SAS",
  tagline: "Comprometidos con la calidad, respaldados por confianza.",
  phone: "3175286166",
  whatsapp: "573175286166",            // formato internacional para wa.me
  email: "hdmsas@gmail.com",           // TODO: confirmar (el mockup dice "HDMSAS.@gmail.co")
  headerAddress: "Carrera 5e #28A - Bucaramanga, Colombia",
  formEndpoint: "",                    // TODO: URL del backend/servicio de formularios. Vacío = abre WhatsApp
  social: [
    { id: "instagram", label: "Instagram", url: "#" },   // TODO: URLs reales
    { id: "facebook",  label: "Facebook",  url: "#" },
    { id: "x",         label: "X",         url: "#" },
    { id: "pinterest", label: "Pinterest", url: "#" },
    { id: "whatsapp",  label: "WhatsApp",  url: "https://wa.me/573175286166" }
  ],
  nav: [
    { label: "Inicio", href: "index.html#inicio", id: "inicio" },
    { label: "Quiénes somos", href: "quienes-somos.html", id: "quienes" },
    { label: "Productos", href: "producto.html", id: "producto" },
    { label: "Servicios", href: "index.html#servicios", id: "servicios" },
    { label: "Contacto", href: "#contacto", id: "contacto" }
  ],
  about: {   // BORRADOR: textos de Quiénes somos / Misión / Visión. El Figma tiene Lorem ipsum: reemplazar por los oficiales.
    intro: [
      "Comercial de Envases y Agrícola HDM S.A.S. es una empresa con sedes en Girón y Bucaramanga, Santander, dedicada a la comercialización de canecas plásticas y metálicas, envases industriales y soluciones de almacenamiento para empresas.",
      "Ofrecemos productos nuevos y reacondicionados, venta al por mayor y opciones de personalización, con el respaldo de pruebas de calidad de apilamiento, impacto y fugas."
    ],
    mision: "Suministrar envases y soluciones de almacenamiento seguras y confiables, acompañando a cada cliente con asesoría cercana, productos de calidad y precios justos.",
    vision: "Ser la empresa de referencia en Santander en envases industriales y agrícolas, reconocida por la calidad de sus productos y la confianza de sus clientes.",
    values: [
      { name: "Calidad", text: "Productos probados y con respaldo técnico.", icon: "badge" },
      { name: "Confianza", text: "Relaciones claras y duraderas con cada cliente.", icon: "shield" },
      { name: "Compromiso", text: "Asesoría cercana y cumplimiento en cada entrega.", icon: "hands" }
    ]
  },
  sedes: [
    { name: "Bucaramanga", phones: ["3125780676"], email: "hdmsas@gmail.com",
      address: "Avenida Quebradaseca Almacén 12-30", image: "assets/img/sede-bucaramanga.jpg",
      mapQuery: "Avenida Quebradaseca 12-30, Bucaramanga" },
    { name: "Girón", phones: ["3125780676"], email: "hdmsas@gmail.com",
      address: "Girón - Santander - Vía Zapatoca - Vereda Chocoita", image: "assets/img/sede-giron.jpg",
      mapQuery: "Vereda Chocoita, Vía Zapatoca, Girón, Santander" }
  ],
  brands: [ /* { name, logo } — el mockup deja 4 espacios vacíos para logos de marcas aliadas */ ]
};
