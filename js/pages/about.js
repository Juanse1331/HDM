(function () {
  const { site, utils } = HDM, esc = utils.esc;
  HDM.pages = HDM.pages || {};
  HDM.pages.about = function () {
    const a = site.about;
    document.getElementById("about-root").innerHTML = `
<section class="hero hero--sm" id="inicio" aria-label="Presentación"><div class="hero__inner"><img src="assets/img/logo-verde.png" alt="${esc(site.name)}" width="420" height="128"></div></section>
<section class="container about" aria-labelledby="about-t">
  <h1 class="section-title" id="about-t">Quiénes somos</h1>
  ${a.intro.map(t => `<p class="about__text">${esc(t)}</p>`).join("")}
</section>
<section class="mv" aria-label="Misión y visión"><div class="container mv__inner">
  <div class="mv__col"><h2>Misión</h2><p>${esc(a.mision)}</p></div>
  <div class="mv__logo"><img src="assets/img/isotipo-negro.png" alt="" width="120" height="189"></div>
  <div class="mv__col mv__col--right"><h2>Visión</h2><p>${esc(a.vision)}</p></div>
</div></section>
<section class="container values" aria-labelledby="val-t">
  <h2 class="section-title" id="val-t">Valores corporativos</h2>
  <ul class="values__list">${a.values.map(v => `<li><span class="values__circle">${utils.icons[v.icon]}</span><h3>${esc(v.name)}</h3><p>${esc(v.text)}</p></li>`).join("")}</ul>
  <div class="values__photos">${["canecas-metalicas", "iso-tanque-ibc", "envases-plasticos"].map(f => `<div class="values__photo"><img src="assets/img/productos/${f}.png" alt="" loading="lazy"></div>`).join("")}</div>
</section>`;
  };
})();
