/* Arranque: monta cada <div data-component="..."> con su componente y luego la lógica de página. */
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-component]").forEach(el => {
    const mount = HDM.components[el.dataset.component];
    if (mount) mount(el); else console.warn("Componente no encontrado:", el.dataset.component);
  });
  const page = document.body.dataset.page;
  if (page && HDM.pages && HDM.pages[page]) HDM.pages[page]();
  HDM.reveal();
});
