/* Validación y envío. Si site.formEndpoint está vacío, abre WhatsApp con los datos (sin backend). */
(function () {
  const validators = {
    nombre: v => v.trim().length > 1, apellido: v => v.trim().length > 1, empresa: v => v.trim().length > 1,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
  };
  async function submitLead(data) {
    const { site, utils } = HDM;
    if (site.formEndpoint) {
      const r = await fetch(site.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return "sent";
    }
    window.open(utils.waLink(`Hola HDM, soy ${data.nombre} ${data.apellido} de ${data.empresa}. Mi correo: ${data.email}. Quiero información.`), "_blank", "noopener");
    return "whatsapp";
  }
  function init(form) {
    const status = form.querySelector(".contact__status");
    form.addEventListener("submit", async e => {
      e.preventDefault();
      let ok = true;
      Object.keys(validators).forEach(name => {
        const input = form.elements[name], valid = validators[name](input.value);
        input.closest(".field").classList.toggle("is-invalid", !valid);
        input.setAttribute("aria-invalid", !valid);
        if (!valid && ok) { input.focus(); }
        ok = ok && valid;
      });
      const consent = form.elements.consent;
      form.querySelector(".consent").classList.toggle("is-invalid", !consent.checked);
      if (!consent.checked) { ok = false; status.textContent = "Debes aceptar el manejo de tu información."; }
      if (!ok) { if (consent.checked) status.textContent = "Revisa los campos marcados."; return; }
      const data = Object.fromEntries(new FormData(form)); delete data.consent;
      status.textContent = "Enviando…";
      try { const via = await submitLead(data); status.textContent = via === "sent" ? "¡Gracias! Un asesor te contactará pronto." : "Continúa en WhatsApp para completar tu solicitud."; form.reset(); }
      catch (err) { status.textContent = "No se pudo enviar. Escríbenos por WhatsApp o inténtalo de nuevo."; }
    });
  }
  HDM.contactForm = { init, submitLead };
})();
