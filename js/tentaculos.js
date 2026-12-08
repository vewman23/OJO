// ondulacion de los tentaculos: la imagen se dibuja en franjas verticales finas.
// La figura (por encima de "linea") se queda quieta; lo de abajo se estira y
// encoge en ola, y las puntas libres suben y bajan.

const VELOCIDAD = 2.2;   // mas alto, ondula mas rapido
const ESTIRON = 34;      // cuanto se estira la parte de abajo
const COLETAZO = 48;     // cuanto se mueven las puntas
const MARGEN = 90;       // espacio libre arriba y abajo para que no se corten
const MOVIL = window.matchMedia('(pointer: coarse), (orientation: portrait)').matches;
const FRANJA = MOVIL ? 10 : 4;  // ancho de cada franja que se dibuja
const PAUSA = MOVIL ? 66 : 0;   // milisegundos minimos entre fotogramas

function tentaculo(id, src, { linea, pegado, punta }) {
  const lienzo = document.getElementById(id);
  const pincel = lienzo.getContext('2d');
  if (MOVIL) {
    // lienzo a la mitad: las medidas del dibujo siguen siendo las mismas
    lienzo.width /= 2;
    lienzo.height /= 2;
    pincel.scale(0.5, 0.5);
  }
  const img = new Image();
  let ultimo = 0;

  img.onload = () => {
    const dibujar = (ahora) => {
      const t = (ahora / 1000) * VELOCIDAD;
      requestAnimationFrame(dibujar);
      // escondido no hace falta redibujar
      if (!lienzo.classList.contains('fuera') || ahora - ultimo < PAUSA) return;
      ultimo = ahora;
      pincel.clearRect(0, 0, lienzo.width * 2, lienzo.height * 2);
      for (let x = 0; x < img.width; x += FRANJA) {
        const ancho = Math.min(FRANJA, img.width - x);
        // distancia al borde recto, que no se mueve: la ola nace ahi
        const lejos = pegado === 'izquierda' ? x : img.width - x;
        const fuerza = Math.min(lejos / 450, 1);
        const ola = Math.sin(t - lejos * 0.008);
        // en la zona de la punta no hay figura: se mueve la franja entera
        const enPunta = punta.desde < punta.hasta
          ? (x - punta.desde) / (punta.hasta - punta.desde)
          : (punta.desde - x) / (punta.desde - punta.hasta);
        const sube = enPunta > 0 ? COLETAZO * Math.pow(Math.min(enPunta, 1), 1.4) * ola : 0;
        const estira = ESTIRON * fuerza * ola;

        const y = MARGEN + sube;
        pincel.drawImage(img, x, 0, ancho, linea + 1, x, y, ancho, linea + 1);
        pincel.drawImage(img, x, linea, ancho, img.height - linea,
          x, y + linea, ancho, img.height - linea + estira);
      }
    };
    requestAnimationFrame(dibujar);
  };
  img.src = MOVIL ? src.replace('img/', 'img/m/').replace('.png', '.webp') : src;
}

// medidas en pixeles de cada imagen
tentaculo('tent1', 'img/tent1.png', { linea: 808, pegado: 'izquierda', punta: { desde: 1073, hasta: 1266 } });
tentaculo('tent2', 'img/tent2.png', { linea: 863, pegado: 'derecha', punta: { desde: 400, hasta: 0 } });
