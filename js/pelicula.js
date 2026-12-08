// pelicula desgastada: rayas verticales, motas de polvo y un leve parpadeo de luz.
// Los valores de FUERZA suben o bajan todo el efecto (1 = como esta)
(() => {
  if (window.matchMedia('(pointer: coarse), (orientation: portrait)').matches) return; // en el movil va sin ella
  const FUERZA = 1;
  const FOTOGRAMAS = 12; // por segundo: a saltos, como un proyector antiguo

  const lienzo = document.createElement('canvas');
  lienzo.id = 'pelicula';
  lienzo.setAttribute('aria-hidden', 'true');
  document.body.append(lienzo);
  const pincel = lienzo.getContext('2d');

  const medir = () => {
    lienzo.width = window.innerWidth;
    lienzo.height = window.innerHeight;
  };
  window.addEventListener('resize', medir);
  medir();

  const azar = (min, max) => min + Math.random() * (max - min);
  const tinta = (alfa) => (Math.random() < 0.6 ? `rgba(255,255,255,${alfa})` : `rgba(0,0,0,${alfa})`);
  let rayas = [];

  function fotograma() {
    const { width: w, height: h } = lienzo;
    pincel.clearRect(0, 0, w, h);

    // parpadeo de la luz
    pincel.fillStyle = tinta(azar(0, 0.03) * FUERZA);
    pincel.fillRect(0, 0, w, h);

    // rayas: aparecen de vez en cuando y duran unos fotogramas temblando
    if (rayas.length < 2 && Math.random() < 0.06) {
      rayas.push({ x: azar(0, w), vida: azar(4, 18), alfa: azar(0.1, 0.28), grosor: azar(0.6, 1.6) });
    }
    rayas.forEach((r) => {
      r.x += azar(-1.5, 1.5);
      r.vida -= 1;
      pincel.fillStyle = `rgba(255,255,255,${r.alfa * FUERZA})`;
      pincel.fillRect(r.x, 0, r.grosor, h);
    });
    rayas = rayas.filter((r) => r.vida > 0);

    // motas de polvo
    const motas = Math.floor(azar(0, 5));
    for (let i = 0; i < motas; i++) {
      pincel.fillStyle = tinta(azar(0.25, 0.6) * FUERZA);
      pincel.beginPath();
      pincel.ellipse(azar(0, w), azar(0, h), azar(0.6, 2.8), azar(0.6, 2.2), azar(0, 3), 0, 2 * Math.PI);
      pincel.fill();
    }

    // muy de vez en cuando, un pelo pegado a la pelicula
    if (Math.random() < 0.02) {
      const x = azar(0, w), y = azar(0, h);
      pincel.strokeStyle = tinta(0.4 * FUERZA);
      pincel.lineWidth = 1;
      pincel.beginPath();
      pincel.moveTo(x, y);
      pincel.bezierCurveTo(x + azar(-40, 40), y + azar(-40, 40), x + azar(-60, 60), y + azar(-60, 60), x + azar(-50, 50), y + azar(-50, 50));
      pincel.stroke();
    }
  }

  // quien tiene desactivadas las animaciones en su equipo no ve el parpadeo
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(fotograma, 1000 / FOTOGRAMAS);
  }
})();
