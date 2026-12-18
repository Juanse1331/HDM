(function () {
  const { utils, products } = HDM, esc = utils.esc;
  HDM.pages = HDM.pages || {};
  HDM.pages.product = function () {
    const id = new URLSearchParams(location.search).get("id") || products[0].id;
    const p = products.find(x => x.id === id);
    const root = document.getElementById("product-root");
    if (!p) { root.innerHTML = `<div class="container" style="padding-block:80px"><h1>Producto no encontrado</h1><p><a href="index.html#servicios">Volver al catálogo</a></p></div>`; return; }
    document.title = p.name + " | HDM SAS";
    const img = p.images[0] ? `<img src="${esc(p.images[0])}" alt="${esc(p.name)}">` : utils.icons.image;
    const price = p.price ? "$" + p.price.toLocaleString("es-CO") : "$$$$$";
    const specs = p.specs.length
      ? `<dl class="spec__list">${p.specs.map(([k, v]) => `<div class="spec__row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`
      : `<p class="spec__empty">La ficha técnica de este producto estará disponible pronto. <a href="${utils.waLink("Hola HDM, necesito la ficha técnica de: " + p.name)}" rel="noopener">Solicítala a un asesor</a>.</p>`;
    const gallery = HDM.bento([p, ...products.filter(x => x.id !== p.id)]);
    root.innerHTML = `
<div class="container product">
  <aside class="product__media">
    <div class="product__img">${img}</div>
    <div class="product__row">
      <div class="product__thumbs" role="group" aria-label="Imágenes del producto"><button type="button" aria-label="Imagen 1" aria-pressed="true"></button><button type="button" aria-label="Imagen 2" aria-pressed="false"></button><button type="button" aria-label="Imagen 3" aria-pressed="false"></button></div>
      <span class="product__price">${price} &nbsp;${esc(p.priceUnit)}</span>
    </div>
    <a class="btn btn--green btn--block" href="${utils.waLink("Hola HDM, quiero cotizar: " + p.name)}" rel="noopener">Haz tu cotización con un Asesor</a>
    <a class="btn btn--soft btn--block" href="index.html#servicios">Volver</a>
    <p class="product__note">Nota* El precio es negociable dependiendo de la cantidad de unidades compradas.</p>
  </aside>
  <div>
    <h1>${esc(p.name)}</h1>
    ${p.description.map(d => `<p class="product__desc">${esc(d)}</p>`).join("")}
    <div class="spec">
      <button class="spec__toggle" type="button" aria-expanded="true" aria-controls="spec-body">Ficha técnica</button>
      <div class="spec__body" id="spec-body">${specs}</div>
    </div>
  </div>
</div>
<div class="container"><p class="product__more">Encuentra canecas plásticas y metálicas, envases industriales y soluciones de almacenamiento para tu empresa. Contamos con productos nuevos y reacondicionados, venta al por mayor y opciones de personalización.</p></div>
<section class="container gallery" aria-label="Galería"><div class="bento">${gallery}</div></section>`;
    const t = root.querySelector(".spec__toggle"), b = root.querySelector("#spec-body");
    t.addEventListener("click", () => { const open = t.getAttribute("aria-expanded") === "true"; t.setAttribute("aria-expanded", !open); b.hidden = open; });
    root.querySelectorAll(".product__thumbs button").forEach(btn => btn.addEventListener("click", () => {
      root.querySelectorAll(".product__thumbs button").forEach(x => x.setAttribute("aria-pressed", x === btn));
    }));
  };
})();
