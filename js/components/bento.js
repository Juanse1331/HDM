/* Bloques de imagen (wireframe 11 y 13). Los 4 primeros son fotos de producto; el 5º es la franja de servicios (Frame 1 del Figma). */
(function () {
  const { utils } = HDM, esc = utils.esc;
  const services = ["Surtidora de envases", "Reacondicionamiento", "Personalización de envases", "Venta al por mayor"];
  HDM.bento = function (list) {
    const slots = ["a", "b", "c", "d"];
    const tiles = list.slice(0, 4).map((p, i) => `
<a class="tile tile--photo tile--${slots[i]}" href="producto.html?id=${encodeURIComponent(p.id)}" aria-label="${esc(p.name)}">
  ${p.images[0] ? `<img src="${esc(p.images[0])}" alt="${esc(p.name)}" loading="lazy">` : utils.icons.image}
  <span class="tile__label">${esc(p.name)}</span>
</a>`).join("");
    const strip = `<div class="tile tile--e tile--services"><ul>${services.map(s => `<li>${s}</li>`).join("")}</ul></div>`;
    return tiles + strip;
  };
})();
