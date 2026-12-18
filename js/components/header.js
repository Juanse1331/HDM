/* <div data-component="site-header"></div> */
(function () {
  const { site, utils } = HDM;
  function render() {
    const social = site.social.map(s => `<li><a href="${s.url}" aria-label="${s.label}" rel="noopener"><img src="assets/icons/${s.id}-blanco.png" alt="" width="27" height="27"></a></li>`).join("");
    const nav = site.nav.map(n => `<li><a class="nav__link" href="${n.href}" data-nav="${n.id}">${n.label}</a></li>`).join("");
    return `
<div class="topbar"><div class="container topbar__inner">
  <ul class="topbar__list">
    <li><a href="tel:+57${site.phone}"><img src="assets/icons/telefono.svg" alt="">(57) ${site.phone}</a></li>
    <li><a href="mailto:${site.email}"><img src="assets/icons/correo.svg" alt="">${site.email}</a></li>
    <li><a href="${"https://maps.google.com/?q=" + encodeURIComponent(site.headerAddress)}" rel="noopener"><img src="assets/icons/ubicacion-header.svg" alt="">${site.headerAddress}</a></li>
  </ul>
  <ul class="social" aria-label="Redes sociales">${social}</ul>
</div></div>
<header class="header"><div class="container header__inner">
  <a class="header__logo" href="index.html" aria-label="${site.name} - Inicio"><img src="assets/img/logo-verde.png" alt="${site.name}" width="184" height="56"></a>
  <nav class="nav" id="site-nav" aria-label="Principal"><ul class="nav__list">${nav}</ul></nav>
  <div class="header__actions">
    <button class="header__search" type="button" aria-label="Buscar"><img src="assets/icons/buscar.svg" alt=""></button>
    <a class="btn btn--green header__cta" href="${utils.waLink("Hola HDM, quiero hablar con un asesor.")}" rel="noopener">Comunícate con un asesor</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menú"><span></span><span></span><span></span></button>
  </div>
</div></header>`;
  }
  function init(el) {
    el.innerHTML = render();
    const btn = el.querySelector(".nav-toggle"), nav = el.querySelector(".nav");
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open);
    });
    nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } });
    HDM.nav.init(el);
  }
  HDM.nav = {
    // Marca el enlace activo: la página de producto, o la sección visible en el inicio (scroll-spy).
    init(el) {
      const links = [...el.querySelectorAll(".nav__link")];
      const set = id => links.forEach(a => { const on = a.dataset.nav === id; on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
      if (document.body.dataset.page === "product") return set("producto");
      if (document.body.dataset.page === "about") return set("quienes");
      const sections = () => ["inicio", "servicios", "contacto", "sedes"].map(i => document.getElementById(i)).filter(Boolean);
      const update = () => {
        const list = sections(); if (!list.length) return;
        let cur = list[0].id;
        list.forEach(sec => { if (sec.getBoundingClientRect().top <= 160) cur = sec.id; });
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = list[list.length - 1].id;
        set(cur);
      };
      links.forEach(a => a.addEventListener("click", () => { if (a.dataset.nav !== "producto") set(a.dataset.nav); }));
      window.addEventListener("scroll", update, { passive: true }); window.addEventListener("load", update);
    }
  };
  HDM.components = HDM.components || {};
  HDM.components["site-header"] = init;
})();
