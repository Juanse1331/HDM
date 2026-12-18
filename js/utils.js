window.HDM = window.HDM || {};
HDM.utils = {
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
  fmtPhone(p) { return "(57) " + p; },
  waLink(msg) { return "https://wa.me/" + HDM.site.whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : ""); },
  icons: {
    drum: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="7" ry="2.5"/><path d="M5 5v14c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5M5 10c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5M5 15c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/></svg>',
    box: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg>',
    cube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M4 15h16M9 4v16M15 4v16"/></svg>',
    badge: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M9 9l2 2 4-4M8 14l-2 7 6-3 6 3-2-7"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L16 9.5"/></svg>',
    hands: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12l4-4 4 1 3-2 5 3 4 1M6 8v8l4 3 2-1 3 1 4-3v-6M10 15l2 2"/></svg>',
    image: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v4h4"/><path d="M8 18l3-4 2 2.5 2-3 1 4.5"/></svg>'
  }
};
