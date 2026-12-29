// Mi Semana · landing. Sin este archivo la página funciona igual: los enlaces van a la última versión publicada.
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  // Focus Dial: señalar o pulsar un gajo muestra lo que hace. Con teclado: Tab, flechas, Enter o Espacio.
  var gajos = Array.prototype.slice.call(document.querySelectorAll('.gajo'));
  var textos = document.querySelectorAll('#acciones li');
  function elegir(i) {
    gajos.forEach(function (g, k) { g.classList.toggle('activo', k === i); g.setAttribute('aria-pressed', String(k === i)); });
    textos.forEach(function (t, k) { t.classList.toggle('activo', k === i); });
  }
  gajos.forEach(function (g, i) {
    g.addEventListener('click', function () { elegir(i); });
    g.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { elegir(i); } });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(i); return; }
      var paso = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!paso) { return; }
      e.preventDefault();
      var j = (i + paso + gajos.length) % gajos.length;
      elegir(j); gajos[j].focus();
    });
  });

  // Datos de la última versión (version.json, mismo origen). Se validan antes de usarlos y se escriben como texto.
  var REPO = 'https://github.com/wilsonrpinillos-star/Mi_Semana_App_Descargas/releases/download/';
  fetch('version.json', { cache: 'no-cache', credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (m) {
    if (!m || typeof m.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(m.version)) { return; }
    document.querySelectorAll('[data-version]').forEach(function (e) { e.textContent = m.version; });
    var d = m.descargas && m.descargas.mac_arm64;
    if (d && typeof d.url === 'string' && d.url.indexOf(REPO) === 0) {
      document.querySelectorAll('[data-descarga]').forEach(function (a) { a.href = d.url; });
      var peso = typeof d.bytes === 'number' ? ' · ' + Math.round(d.bytes / 1e6) + ' MB' : '';
      document.getElementById('detalle').textContent = 'Versión ' + m.version + ' · archivo .dmg' + peso;
      if (/^[0-9a-f]{64}$/.test(d.sha256)) { document.getElementById('huella').textContent = d.sha256; }
    }
    if (Array.isArray(m.notas) && m.notas.length) {
      var ul = document.getElementById('novedades');
      ul.textContent = '';
      m.notas.slice(0, 8).forEach(function (n) {
        if (typeof n === 'string') { var li = document.createElement('li'); li.textContent = n; ul.appendChild(li); }
      });
    }
  }).catch(function () { /* sin version.json queda lo escrito en la página */ });
})();
