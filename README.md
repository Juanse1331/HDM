# HDM SAS · Landing page

Sitio web de **Comercial de Envases y Agrícola HDM S.A.S.**, empresa de Girón y Bucaramanga (Santander, Colombia) dedicada a la venta de canecas plásticas y metálicas, envases industriales, ISO tanques (IBC) y accesorios, con productos nuevos y reacondicionados, venta al por mayor y personalización.

Está hecho con **HTML, CSS y JavaScript puros** (sin frameworks ni build) a partir de los wireframes del diseño en Figma, y pensado para crecer después hacia una web completa.

## Páginas

| Página | Archivo | Contenido |
|---|---|---|
| Inicio | `index.html` | Hero con logo, servicios y productos destacados, formulario de contacto, marcas aliadas y sedes |
| Quiénes somos | `quienes-somos.html` | Presentación de la empresa, misión, visión y valores corporativos |
| Producto | `producto.html?id=<producto>` | Foto, precio, cotización por WhatsApp y ficha técnica desplegable |

## Cómo verlo

No necesita instalación ni servidor: abre `index.html` en el navegador.

## Qué incluye

- Diseño adaptable a celular, tableta y computador, con menú hamburguesa.
- Menú que marca la sección o página donde estás.
- Formulario de contacto con validación y consentimiento de datos. Mientras no haya un servicio que reciba los formularios, envía la solicitud por WhatsApp.
- Botón de cotización por WhatsApp en cada producto.
- Accesibilidad básica: enlace para saltar al contenido, navegación por teclado y etiquetas para lectores de pantalla.

## Estructura

```
index.html · quienes-somos.html · producto.html
assets/        logos, íconos, fotos de producto y mapas de las sedes
css/           tokens (colores, radios) → base → components → home / product / about
js/
  config/site.js     datos de la empresa: teléfonos, correo, redes, menú, sedes, textos de Quiénes somos
  data/products.js   catálogo de productos y fichas técnicas
  components/        encabezado, formulario, sedes, marcas, pie de página, bloques de producto
  pages/             lógica de cada página
  main.js            monta los componentes en cada página
```

## Cómo editar el contenido

- **Teléfono, correo, redes, sedes, menú y textos de Quiénes somos:** `js/config/site.js`.
- **Agregar o cambiar un producto:** `js/data/products.js` (nombre, descripción, foto y ficha técnica). Su página se genera sola en `producto.html?id=...`.
- **Colores y esquinas redondeadas:** `css/tokens.css`.

## Pendientes antes de publicar

- Confirmar el correo de contacto (el diseño dice `HDMSAS.@gmail.co`) y cuál teléfono es el principal.
- Poner las URLs reales de las redes sociales y la URL del servicio que recibirá el formulario (`formEndpoint`).
- Reemplazar el borrador de misión, visión y presentación en `site.js` por los textos oficiales.
- Agregar fichas técnicas y precios de los demás productos, y los logos de las marcas aliadas.
- Revisar el peso de la caneca de 208 L (la ficha dice 115 kg, que parece un error del diseño).

## Hacia una web completa

Los datos (`site.js`, `products.js`) están separados de la presentación, y cada componente es una función que recibe un elemento y dibuja su HTML. Para migrar, los datos se reemplazan por un gestor de contenidos o una API, y los componentes se convierten en componentes de React, Vue u otro framework.
