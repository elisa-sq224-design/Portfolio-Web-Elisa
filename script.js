// Conservo el tamaño del diseño de referencia y adapto sus coordenadas a la ventana.
const contenedor = document.querySelector('.desplazamiento');
const escenas = document.querySelectorAll('.escena');
const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');

if ('ResizeObserver' in window) {
  const ajustarLienzo = new ResizeObserver(entradas => {
    entradas.forEach(({ target, contentRect }) => {
      const ancho = parseFloat(getComputedStyle(target).getPropertyValue('--ancho-en-uso'));
      if (ancho > 0) {
        target.style.setProperty('--escala', contentRect.width / ancho);
      }
    });
  });
  escenas.forEach(escena => ajustarLienzo.observe(escena));
}

// Esta entrada visual es opcional: sin observador o con movimiento reducido, el contenido sigue visible.
if (!movimientoReducido.matches && 'IntersectionObserver' in window) {
  const entrada = new IntersectionObserver(eventos => {
    eventos.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        mostrarEscena(target);
      }
    });
  }, { root: contenedor, rootMargin: '0px 0px -38px 0px' });

  function mostrarEscena(escena) {
    escena.classList.add('visible');
    entrada.unobserve(escena);
  }

  escenas.forEach(escena => {
    escena.querySelectorAll('.lienzo > .pieza').forEach((pieza, indice) => {
      pieza.style.setProperty('--orden', Math.min(7, indice));
    });
    // Si se llega con el teclado antes de hacer scroll, no oculto el elemento enfocado.
    escena.addEventListener('focusin', () => mostrarEscena(escena), { once: true });
    entrada.observe(escena);
  });
  document.documentElement.classList.add('animaciones');
}

// El menú, su fondo y el contenido de la página cambian de estado juntos.
const botonMenu = document.querySelector('.menu');
const fondoMenu = document.querySelector('.fondo-menu');
const navegacion = document.querySelector('#navegacion');

if (botonMenu && fondoMenu && navegacion) {
  const modoMenu = matchMedia('(max-width: 940px)');
  const menuAbierto = () => botonMenu.getAttribute('aria-expanded') === 'true';

  function mostrarMenu(abierto, devolverFoco = false) {
    botonMenu.setAttribute('aria-expanded', String(abierto));
    botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    fondoMenu.hidden = !abierto;
    contenedor?.toggleAttribute('inert', abierto);

    if (abierto) {
      (navegacion.querySelector('[aria-current="page"]') || navegacion.querySelector('a'))?.focus();
    } else if (devolverFoco) {
      botonMenu.focus();
    }
  }

  function ajustarMenu() {
    const focoEnMenu = document.activeElement === botonMenu || navegacion.contains(document.activeElement);
    const movil = modoMenu.matches;
    botonMenu.hidden = !movil;
    mostrarMenu(false, movil && focoEnMenu);
    if (!movil && focoEnMenu && document.activeElement === botonMenu) {
      (navegacion.querySelector('[aria-current="page"]') || navegacion.querySelector('a'))?.focus();
    }
  }

  ajustarMenu();
  modoMenu.addEventListener('change', ajustarMenu);
  botonMenu.addEventListener('click', () => mostrarMenu(!menuAbierto()));
  fondoMenu.addEventListener('click', () => mostrarMenu(false, true));
  navegacion.addEventListener('click', evento => {
    if (menuAbierto() && evento.target.closest('a')) {
      mostrarMenu(false, true);
    }
  });
  document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape' && menuAbierto()) {
      evento.preventDefault();
      mostrarMenu(false, true);
    }
  });
}

// El vídeo solo arranca automáticamente al verse; una pausa explícita no se deshace al volver.
const reproductores = document.querySelectorAll('video');
if (reproductores.length) {
  const pausados = new WeakSet();
  const automaticos = new WeakSet();
  const visibles = new WeakSet();
  const reproducir = video => video.play().catch(() => {});

  function ajustarReproduccion(video) {
    if (!visibles.has(video)) {
      automaticos.delete(video);
      video.pause();
    } else if (!pausados.has(video) && !movimientoReducido.matches && video.paused) {
      automaticos.add(video);
      reproducir(video);
    } else if (movimientoReducido.matches && automaticos.has(video)) {
      automaticos.delete(video);
      video.pause();
    }
  }

  const observador = 'IntersectionObserver' in window
    ? new IntersectionObserver(eventos => {
      eventos.forEach(({ target, isIntersecting, intersectionRatio }) => {
        if (isIntersecting && intersectionRatio >= 0.18) {
          visibles.add(target);
        } else {
          visibles.delete(target);
        }
        ajustarReproduccion(target);
      });
    }, { root: contenedor, threshold: 0.18 })
    : null;

  reproductores.forEach(video => {
    const boton = video.nextElementSibling;
    if (!boton?.matches('button.reproduccion')) {
      video.controls = true;
      return;
    }

    function actualizar() {
      boton.textContent = video.paused ? 'Reproducir' : 'Pausar';
      boton.setAttribute('aria-label', boton.textContent + ' vídeo');
    }

    boton.hidden = false;
    boton.addEventListener('click', () => {
      automaticos.delete(video);
      if (video.paused) {
        pausados.delete(video);
        reproducir(video);
      } else {
        pausados.add(video);
        video.pause();
      }
    });
    video.addEventListener('play', actualizar);
    video.addEventListener('pause', actualizar);
    actualizar();
    observador?.observe(video);
  });

  movimientoReducido.addEventListener('change', () => {
    if (observador) {
      reproductores.forEach(video => {
        if (visibles.has(video)) ajustarReproduccion(video);
      });
    }
  });
}
