(function () {
  var CLAVE_TEMA = 'tema';
  var boton = document.getElementById('toggle-tema');
  var mediaOscuro = window.matchMedia('(prefers-color-scheme: dark)');

  function obtenerTemaActual() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function haElegidoTemaManualmente() {
    try {
      return localStorage.getItem(CLAVE_TEMA) !== null;
    } catch (e) {
      return false;
    }
  }

  function actualizarBoton(tema) {
    if (!boton) return;
    var esOscuro = tema === 'dark';
    boton.setAttribute('aria-pressed', String(esOscuro));
    boton.setAttribute('aria-label', esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }

  function aplicarTema(tema, guardarPreferencia) {
    document.documentElement.setAttribute('data-theme', tema);
    actualizarBoton(tema);
    if (guardarPreferencia) {
      try {
        localStorage.setItem(CLAVE_TEMA, tema);
      } catch (e) {}
    }
  }

  actualizarBoton(obtenerTemaActual());

  if (boton) {
    boton.addEventListener('click', function () {
      var nuevoTema = obtenerTemaActual() === 'dark' ? 'light' : 'dark';
      aplicarTema(nuevoTema, true);
    });
  }

  mediaOscuro.addEventListener('change', function (evento) {
    if (!haElegidoTemaManualmente()) {
      aplicarTema(evento.matches ? 'dark' : 'light', false);
    }
  });
})();
