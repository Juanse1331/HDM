/* Secciones comunes (wireframe 12): "contact-form", "brands", "sedes", "site-footer" */
(function () {
  const { site, utils } = HDM, esc = utils.esc;
  HDM.components = HDM.components || {};
  const social = () => `<ul class="social" aria-label="Redes sociales">` + site.social.map(s => `<li><a href="${s.url}" aria-label="${s.label}" rel="noopener"><img src="assets/icons/${s.id}-verde.png" alt="" width="27" height="27" loading="lazy"></a></li>`).join("") + `</ul>`;

  HDM.components["brands"] = el => {
    const items = site.brands.length
      ? site.brands.map(b => `<li class="brands__item"><img src="${esc(b.logo)}" alt="${esc(b.name)}" loading="lazy"></li>`).join("")
      : Array.from({ length: 4 }, () => `<li class="brands__item"></li>`).join("");
    el.innerHTML = `<section class="brands" aria-labelledby="marcas-t"><div class="container"><h2 class="section-title" id="marcas-t">Marcas aliadas</h2><ul class="brands__grid">${items}</ul></div></section>`;
  };

  HDM.components["sedes"] = el => {
    const sedes = site.sedes.map(s => `
<article class="sede reveal">
  <img class="sede__map" src="${esc(s.image)}" alt="Vista satelital de la sede ${esc(s.name)}" loading="lazy" width="450" height="247">
  <div class="sede__body">
    <h3>${esc(s.name)}</h3>
    <div class="sede__cols">
      <div><p class="sede__label">Tel:</p>${s.phones.map(p => `<p class="sede__val"><a href="tel:+57${p}">${utils.fmtPhone(p)}</a></p>`).join("")}
        <p class="sede__label">E-mail:</p><p class="sede__val"><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></p></div>
      <div><p class="sede__legal"><a href="#">Políticas</a><a href="#">Políticas de tratamiento y Protección de Datos Personales</a></p>
        <p class="sede__label">Dirección:</p><p class="sede__val"><a href="https://maps.google.com/?q=${encodeURIComponent(s.mapQuery)}" rel="noopener">${esc(s.address)}</a></p></div>
    </div>
    ${social()}
  </div>
</article>`).join("");
    el.innerHTML = `<section class="container sedes" id="sedes" aria-label="Sedes">${sedes}</section>`;
  };

  HDM.components["site-footer"] = el => {
    el.innerHTML = `<footer><p class="footer">“${esc(site.tagline)}”</p></footer>`;
  };

  HDM.components["contact-form"] = el => {
    el.innerHTML = `
<section class="contact" id="contacto" aria-labelledby="contacto-t"><div class="container contact__inner">
  <div>
    <h2 id="contacto-t">Contáctanos</h2>
    <form class="contact__form" novalidate>
      <div class="field f-nombre"><input name="nombre" placeholder="Nombre *" aria-label="Nombre" autocomplete="given-name" required><span class="error" role="alert">Ingresa tu nombre</span></div>
      <div class="field f-email"><input name="email" type="email" placeholder="E-Mail*" aria-label="E-Mail" autocomplete="email" required><span class="error" role="alert">Correo no válido</span></div>
      <div class="field f-apellido"><input name="apellido" placeholder="Apellido*" aria-label="Apellido" autocomplete="family-name" required><span class="error" role="alert">Ingresa tu apellido</span></div>
      <div class="field f-empresa"><input name="empresa" placeholder="Empresa*" aria-label="Empresa" autocomplete="organization" required><span class="error" role="alert">Ingresa tu empresa</span></div>
      <label class="consent"><input type="checkbox" name="consent" required><span>Acepto el manejo de mi información por medio de HDM SAS, entrando en la base de datos de clientes asociados.</span></label>
      <button class="btn" type="submit">Enviar registro</button>
      <p class="contact__status" role="status" aria-live="polite"></p>
    </form>
  </div>
  <img class="contact__logo" src="assets/img/logo-isotipo-blanco.png" alt="" width="111" height="154">
</div></section>`;
    HDM.contactForm.init(el.querySelector("form"));
  };
})();
