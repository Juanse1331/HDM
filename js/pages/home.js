(function () {
  HDM.pages = HDM.pages || {};
  HDM.pages.home = function () {
    // orden del bento: canecas metálicas (alto), ISO tanques (ancho), envases plásticos, accesorios
    const by = id => HDM.products.find(p => p.id === id);
    const list = ["canecas-metalicas", "iso-tanques", "caneca-plastica-208l", "accesorios"].map(by).filter(Boolean);
    document.getElementById("servicios-grid").innerHTML = HDM.bento(list);
  };
})();
