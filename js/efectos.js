// Mi Semana · landing. Esqueletos, apariciones, cifras que cuentan y menú móvil.
// Todo es opcional: sin JavaScript (o con «reducir movimiento») la página se ve completa y sin efectos.
(function () {
  'use strict';
  var raiz = document.documentElement;
  var sinMovimiento = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // 1. Esqueleto de la presentación: se retira cuando hay tipografías e imagen (mínimo 450 ms, máximo 3 s)
  function listo() { raiz.classList.add('listo'); }
  function cuando(img) {
    return new Promise(function (ok) {
      if (!img || img.complete) { ok(); return; }
      img.addEventListener('load', ok, { once: true });
      img.addEventListener('error', ok, { once: true });
    });
  }
  var fuentes = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.all([fuentes, cuando(document.querySelector('.heroe__imagen img'))]).then(function () {
    setTimeout(listo, Math.max(0, 450 - performance.now()));
  });
  setTimeout(listo, 3000);

  // 2. Imágenes: pulsación hasta que cargan, luego fundido
  document.querySelectorAll('.marco').forEach(function (m) {
    var img = m.querySelector('img');
    function lista() { m.classList.add('lista'); }
    if (!img || img.complete) { lista(); return; }
    img.addEventListener('load', lista, { once: true });
    img.addEventListener('error', lista, { once: true });
  });

  // 3. Aparición de cada bloque al llegar a él, y cifras que cuentan
  var hayObservador = 'IntersectionObserver' in window;
  var bloques = [].slice.call(document.querySelectorAll([
    '.seccion .rv-container > :not(.funciones):not(.pasos):not(.descargas):not(.faq):not(.guias)',
    '.funciones > *', '.pasos li', '.descarga', '.faq details', '.guias details',
    '.confianza__interior > div', '.lista-ok li', '.cierre__interior > *'
  ].join(',')));
  var cifras = [].slice.call(document.querySelectorAll('[data-cifra]'));

  function formato(c, n) { return (c.getAttribute('data-prefijo') || '') + Math.round(n) + (c.getAttribute('data-sufijo') || ''); }
  function contar(c) {
    var v = c.querySelector('[data-valor]');
    var desde = Number(c.getAttribute('data-desde')), hasta = Number(c.getAttribute('data-hasta'));
    var dur = 1100, t0 = null;
    function paso(t) {
      if (t0 === null) { t0 = t; }
      var p = Math.min(1, (t - t0) / dur);
      v.textContent = formato(c, desde + (hasta - desde) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) { requestAnimationFrame(paso); }
    }
    requestAnimationFrame(paso);
  }

  if (!hayObservador || sinMovimiento) { iniciarRadar(); return iniciarMenu(); }

  cifras.forEach(function (c) { c.querySelector('[data-valor]').textContent = formato(c, Number(c.getAttribute('data-desde'))); });
  bloques.forEach(function (e) {
    var i = Array.prototype.indexOf.call(e.parentNode.children, e);
    e.style.setProperty('--i', Math.min(i, 6));
    e.classList.add('revelar');
  });
  var ver = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      if (!en.isIntersecting) { return; }
      ver.unobserve(en.target);
      en.target.classList.add('visto');
      if (en.target.hasAttribute('data-cifra')) { contar(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  bloques.forEach(function (e) { ver.observe(e); });
  cifras.forEach(function (c) { ver.observe(c); });

  iniciarMenu();
  iniciarRadar();

  // 4. Radar de funciones: pasa solo de una a otra, y se puede tocar o recorrer con el teclado
  function iniciarRadar() {
    var radar = document.querySelector('.radar');
    if (!radar) { return; }
    var nodos = [].slice.call(radar.querySelectorAll('.nodo'));
    var paneles = [].slice.call(document.querySelectorAll('.funcion'));
    var cuna = radar.querySelector('.cuna');
    var zona = document.querySelector('.funciones');
    var actual = 0, giro = 0, reloj = null, quieto = false, visible = false;

    function activar(i) {
      var d = (i - actual + 8) % 8;
      if (d > 4) { d -= 8; }
      giro += d * 45; actual = i;
      cuna.style.transform = 'rotate(' + giro + 'deg)';
      nodos.forEach(function (n, k) { n.classList.toggle('nodo--activo', k === i); n.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      paneles.forEach(function (p, k) { p.classList.toggle('activa', k === i); p.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    }
    function parar() { if (reloj) { clearInterval(reloj); reloj = null; } }
    function arrancar() {
      parar();
      if (sinMovimiento) { return; }
      reloj = setInterval(function () { if (!quieto && visible && !document.hidden) { activar((actual + 1) % 8); } }, 5500);
    }

    nodos.forEach(function (n, k) {
      n.addEventListener('click', function () { activar(k); arrancar(); });
      n.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activar(k); arrancar(); }
        else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); nodos[(k + 1) % 8].focus(); activar((k + 1) % 8); arrancar(); }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); nodos[(k + 7) % 8].focus(); activar((k + 7) % 8); arrancar(); }
      });
    });
    // Pausa mientras se lee o se interactúa con la sección
    zona.addEventListener('pointerenter', function () { quieto = true; });
    zona.addEventListener('pointerleave', function () { quieto = false; });
    zona.addEventListener('focusin', function () { quieto = true; });
    zona.addEventListener('focusout', function () { quieto = false; });
    if (hayObservador) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.35 }).observe(zona);
    } else { visible = true; }
    arrancar();
  }

  // 5. Menú móvil: se cierra al elegir una sección
  function iniciarMenu() {
    var menu = document.querySelector('.menu-movil');
    if (!menu) { return; }
    menu.addEventListener('click', function (e) { if (e.target.closest('nav a')) { menu.removeAttribute('open'); } });
  }
})();
