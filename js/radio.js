// la radio de entrada: hasta que los tres interruptores no estan en su sitio,
// no se pasa a la web
(() => {
  // posiciones: 0 arriba, 1 derecha, 2 abajo, 3 izquierda
  const CLAVE = [0, 3, 1]; // arriba, izquierda, derecha
  const giros = [2, 2, 2]; // empiezan los tres hacia abajo
  const NOMBRES = ['arriba', 'derecha', 'abajo', 'izquierda'];

  const puerta = document.getElementById('puerta');
  const interruptores = [...puerta.querySelectorAll('.interruptor')];
  let abierta = false;

  // mientras la radio este puesta, la pagina no baja
  history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  // en pantallas tactiles no se usa overflow:hidden (en iPhone la pagina se quedaba
  // sin scroll): basta con frenar el dedo sobre la propia radio, que luego se quita
  if (window.matchMedia('(pointer: coarse)').matches) {
    puerta.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  } else {
    document.documentElement.classList.add('sin-bajar');
  }

  function pintar() {
    interruptores.forEach((boton, i) => {
      boton.firstElementChild.style.transform = `rotate(${giros[i] * 90}deg)`;
      boton.setAttribute('aria-label', `Interruptor ${i + 1}: ${NOMBRES[giros[i] % 4]}`);
    });
    // cuantos estan bien: de 0 a 3, la luz y la aguja suben con ellos
    const bien = CLAVE.filter((posicion, i) => giros[i] % 4 === posicion).length;
    puerta.dataset.luz = bien;
    return bien;
  }

  function abrir() {
    abierta = true;
    // un momento con toda la luz, y la radio se funde
    setTimeout(() => puerta.classList.add('abierta'), 1400);
    setTimeout(() => {
      puerta.remove();
      window.scrollTo(0, 0);
      document.documentElement.classList.remove('sin-bajar');
    }, 3200);
  }

  interruptores.forEach((boton, i) => {
    boton.addEventListener('click', () => {
      if (abierta) return;
      puerta.classList.add('tocada'); // se va el "Sintoniza la radio"
      giros[i] += 1; // un cuarto de vuelta en el sentido del reloj
      if (pintar() === CLAVE.length) abrir();
    });
  });

  pintar();
})();
