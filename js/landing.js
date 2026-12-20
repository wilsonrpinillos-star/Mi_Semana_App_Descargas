// Mi Semana · landing. Mejora la página con lo publicado en version.json (mismo origen); sin él, la página funciona igual.
(function () {
  'use strict';
  var REPO = 'https://github.com/wilsonrpinillos-star/Mi_Semana_App_Descargas/';
  var ua = navigator.userAgent || '';
  var esWindows = /Windows/i.test(ua);
  var esMac = /Macintosh|Mac OS X/i.test(ua) && !/iPhone|iPad/i.test(ua);

  function mb(bytes) { return (bytes / 1048576).toFixed(0).replace('.', ',') + ' MB'; }

  // Botón principal según el sistema de quien visita
  var cta = document.getElementById('cta-principal');
  if (cta) { cta.textContent = esWindows ? 'Descargar para Windows' : esMac ? 'Descargar para Mac' : 'Descargar gratis'; }

  // La tarjeta del sistema detectado pasa a ser la sugerida (y la única con botón principal)
  var sugerida = esWindows ? 'windows' : esMac ? 'mac_arm64' : null;
  document.querySelectorAll('.descarga').forEach(function (t) {
    var p = t.getAttribute('data-plataforma');
    if (esWindows && p === 'windows' || esMac && p === 'mac_arm64') { t.classList.add('descarga--sugerida'); }
  });

  var raiz = document.documentElement;
  raiz.classList.add('cargando-datos');
  fetch('version.json', { cache: 'no-cache', credentials: 'omit' }).then(function (r) {
    if (!r.ok) { throw new Error('sin manifiesto'); }
    return r.json();
  }).then(function (m) {
    if (!m || typeof m.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(m.version)) { return; }
    document.querySelectorAll('[data-version]').forEach(function (e) { e.textContent = m.version; });
    var d = m.descargas || {};
    var huellas = document.getElementById('huellas');
    if (huellas) { huellas.textContent = ''; }
    var nombres = { mac_arm64: 'macOS Apple Silicon', mac_intel: 'macOS Intel', windows: 'Windows' };
    document.querySelectorAll('.descarga').forEach(function (t) {
      var clave = t.getAttribute('data-plataforma');
      var e = d[clave];
      if (!e || typeof e.url !== 'string' || e.url.indexOf(REPO + 'releases/download/') !== 0) { return; }
      var a = t.querySelector('[data-enlace]');
      if (a) { a.href = e.url; }
      var det = t.querySelector('[data-detalle]');
      if (det) { det.textContent = (e.bytes ? mb(e.bytes) + ' · ' : '') + 'versión ' + m.version; }
      if (huellas && typeof e.sha256 === 'string' && /^[0-9a-f]{64}$/.test(e.sha256)) {
        var li = document.createElement('li');
        var b = document.createElement('strong'); b.textContent = nombres[clave] + ': ';
        var c = document.createElement('code'); c.textContent = e.sha256;
        li.appendChild(b); li.appendChild(c); huellas.appendChild(li);
      }
    });
    if (huellas && !huellas.children.length) { var l = document.createElement('li'); l.className = 'rv-muted'; l.textContent = 'Las huellas se publican junto a cada versión.'; huellas.appendChild(l); }
    if (typeof m.fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(m.fecha)) {
      var f = new Date(m.fecha + 'T12:00:00');
      var el = document.getElementById('fecha-version');
      if (el) { el.textContent = 'Publicada el ' + f.toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) + '.'; }
    }
    if (Array.isArray(m.notas) && m.notas.length) {
      var ul = document.getElementById('novedades-lista');
      if (ul) {
        ul.textContent = '';
        m.notas.slice(0, 8).forEach(function (n) { if (typeof n === 'string') { var li = document.createElement('li'); li.textContent = n; ul.appendChild(li); } });
      }
    }
  }).catch(function () {
    var huellas = document.getElementById('huellas');
    if (huellas) { huellas.textContent = ''; var l = document.createElement('li'); l.className = 'rv-muted'; l.textContent = 'Las huellas se publican junto a cada versión.'; huellas.appendChild(l); }
  }).then(function () { raiz.classList.remove('cargando-datos'); });
})();
