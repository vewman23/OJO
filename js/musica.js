// musica de fondo. Los navegadores no dejan que suene sola al cargar:
// arranca con el primer clic (o toque, o tecla) y el boton la apaga o la enciende
(() => {
  const VOLUMEN = 0.4; // de 0 a 1

  const musica = document.getElementById('musica');
  const boton = document.getElementById('boton-sonido');
  musica.volume = VOLUMEN;

  let apagada = false; // el visitante la ha apagado con el boton

  const pintar = () => {
    boton.classList.toggle('sonando', !musica.paused);
    boton.setAttribute('aria-label', musica.paused ? 'Poner la música' : 'Quitar la música');
  };
  const sonar = () => {
    // si el navegador aun no lo permite, se intentara en el siguiente gesto
    if (!apagada && musica.paused) musica.play().catch(() => {});
  };

  musica.addEventListener('play', pintar);
  musica.addEventListener('pause', pintar);

  ['click', 'keydown'].forEach((gesto) =>
    document.addEventListener(gesto, (e) => {
      if (!boton.contains(e.target)) sonar();
    })
  );

  boton.addEventListener('click', () => {
    apagada = !musica.paused;
    if (apagada) musica.pause();
    else sonar();
  });

  // al cambiar de pestana (por ejemplo al abrir Insta o la web) se calla
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) musica.pause();
    else if (navigator.userActivation?.hasBeenActive) sonar();
  });

  pintar();
  sonar(); // por si el navegador si deja que empiece sola
})();
