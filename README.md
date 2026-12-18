# HDM SAS – Landing (HTML/CSS/JS)
Abrir `index.html` (home) o `producto.html?id=caneca-plastica-208l`. No requiere build ni servidor.

- `css/` tokens → base → components → home/product (un archivo por capa/página)
- `js/config/site.js` datos de empresa (teléfonos, redes, sedes, formEndpoint) · `js/data/products.js` catálogo
- `js/components/` header, footer/sedes/marcas, formulario · `js/pages/` lógica por página · `js/main.js` monta `[data-component]`
- Migración: cada componente es una función `(el) => HTML`, fácil de convertir a componente React/Vue/partial; `site.js` y `products.js` se sustituyen por CMS/API.
