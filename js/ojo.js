// fase 1 del scroll: salen las manos; fase 2: se esconden y sube la escena;
// fase 3: la escena se esconde y entran los dos personajes;
// fase 4: los personajes se esconden y aparece el trono, que se va alejando;
// fase 5: el trono se hunde y entran las dos figuras con tentaculos;
// fase 6: entra el ojo grande y, cuando se para, aparece la figura encima;
// fase 7: entran los dos glotones y se tocan;
// fase 8: el ojo en primer plano, rodeado por la ultima pregunta
const manos = [document.getElementById('mano'), document.getElementById('mano2')];
const ojo = document.getElementById('ojo');
const iris = document.getElementById('iris');

// textos: arriba del todo, la invitacion; tras los dos toques, el lema
const aviso = document.getElementById('aviso');
const lema = document.getElementById('lema');
// en el movil no hay dos toques (no los detecta bien): solo scroll
const movil = window.matchMedia('(pointer: coarse), (orientation: portrait)');
const avisar = () => {
  const arribaDelTodo = window.scrollY <= 50;
  // en el movil se da por tocado: sale el lema y se puede bajar desde el principio
  const tocado = movil.matches || ojo.classList.contains('esquina');
  aviso.classList.toggle('oculto', !arribaDelTodo || tocado);
  lema.classList.toggle('visible', arribaDelTodo && tocado);
  // mientras pide los dos toques, no se puede bajar
  document.documentElement.classList.toggle('sin-toques', arribaDelTodo && !tocado);
};

const mirarScroll = () => {
  const bajado = window.scrollY > 50;
  const abajoDelTodo = window.scrollY > window.innerHeight * 0.9;
  const alFondo = window.scrollY > window.innerHeight * 5.4;
  const alOjazo = window.scrollY > window.innerHeight * 6.4;
  const alFestin = window.scrollY > window.innerHeight * 7.4;
  const alPecado = window.scrollY > window.innerHeight * 8.4;
  const enFestin = alFestin && !alPecado;
  ojo.classList.toggle('final', alPecado);
  document.documentElement.classList.toggle('en-final', alPecado); // columnas, cuerda y angeles, al fondo
  document.getElementById('pecado').classList.toggle('visible', alPecado);
  document.getElementById('boton-si').classList.toggle('visible', alPecado);
  document.getElementById('boton-vale').classList.toggle('visible', alPecado);
  document.getElementById('boton-inicio').classList.toggle('visible', alPecado);
  const enOjazo = alOjazo && !alFestin;
  document.getElementById('gloton1').classList.toggle('fuera', enFestin);
  document.getElementById('gloton2').classList.toggle('fuera', enFestin);
  document.getElementById('tortura').classList.toggle('visible', enFestin);
  document.getElementById('placer').classList.toggle('visible', enFestin);
  document.getElementById('ojazo').classList.toggle('fuera', enOjazo);
  document.getElementById('figura').classList.toggle('fuera', enOjazo);
  document.getElementById('poder').classList.toggle('visible', enOjazo);
  document.getElementById('rey').classList.toggle('visible', enOjazo);
  document.documentElement.classList.toggle('en-rey', enOjazo);
  const enTrono = window.scrollY > window.innerHeight * 2.9;
  const alFinal = window.scrollY > window.innerHeight * 1.9 && !enTrono;
  document.getElementById('trono').classList.toggle('fuera', enTrono);
  document.getElementById('trono').classList.toggle('hundido', alFondo);
  document.getElementById('guerra').classList.toggle('visible', enTrono && !alFondo);
  document.getElementById('tent1').classList.toggle('fuera', alFondo && !alOjazo);
  document.getElementById('tent2').classList.toggle('fuera', alFondo && !alOjazo);
  document.getElementById('secreto').classList.toggle('visible', alFondo && !alOjazo);
  manos.forEach((m) => m.classList.toggle('fuera', bajado && !abajoDelTodo));
  document.getElementById('avaricia').classList.toggle('visible', bajado && !abajoDelTodo);
  document.getElementById('escena').classList.toggle('fuera', abajoDelTodo && !alFinal && !enTrono);
  document.getElementById('peso').classList.toggle('visible', abajoDelTodo && !alFinal && !enTrono);
  document.getElementById('escena-fondo').classList.toggle('fuera', abajoDelTodo && !alFinal && !enTrono);
  document.getElementById('personaje1').classList.toggle('fuera', alFinal);
  document.getElementById('mitad').classList.toggle('visible', alFinal);
  document.getElementById('basta').classList.toggle('visible', alFinal);
  document.getElementById('personaje2').classList.toggle('fuera', alFinal);
  // al bajar, el ojo deja la esquina (si estaba) y sube al centro;
  // cuando sale la escena, pasa arriba a la izquierda,
  // y con los dos personajes, abajo en el centro
  if (bajado && !ojo.classList.contains('arriba')) ojo.classList.remove('esquina');
  ojo.classList.toggle('arriba', bajado);
  ojo.classList.toggle('izquierda', abajoDelTodo && !alFestin); // con los glotones, arriba en el centro
  ojo.classList.toggle('abajo', alFinal);
  ojo.classList.toggle('centro', alFondo && !alOjazo);
  avisar();
};
movil.addEventListener('change', avisar);
window.addEventListener('scroll', mirarScroll);
mirarScroll();

// el ojo se cierra mientras el cursor esta encima (dentro de las lineas)
const interior = document.getElementById('interior');
interior.addEventListener('pointerenter', () => ojo.classList.add('cerrado'));
interior.addEventListener('pointerleave', () => ojo.classList.remove('cerrado'));

// dos toques (o doble clic) en el ojo: va arriba a la derecha; otros dos, vuelve
interior.addEventListener('dblclick', () => {
  if (movil.matches) return;
  ojo.classList.toggle('esquina');
  avisar();
});

// posicion del iris entre -1 y 1: destino y actual
let destinoX = 0, destinoY = 0;
let x = 0, y = 0;

window.addEventListener('pointermove', (e) => {
  const r = ojo.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2);
  const dy = e.clientY - (r.top + r.height * 0.49);
  const distancia = Math.hypot(dx, dy);
  // cuanto mas lejos esta el raton, mas gira el ojo (hasta un tope)
  const fuerza = Math.min(distancia / (r.width / 2), 1);
  destinoX = distancia ? (dx / distancia) * fuerza : 0;
  destinoY = distancia ? (dy / distancia) * fuerza : 0;
});

// al salir el raton de la ventana, vuelve a mirar al frente
document.documentElement.addEventListener('pointerleave', () => {
  destinoX = destinoY = 0;
});

let pintado = '';
function animar() {
  x += (destinoX - x) * 0.15;
  // con el parpado puesto, el iris no sube ni baja: se ve justo la mitad
  const metaY = ojo.classList.contains('cerrado') ? 0 : destinoY;
  y += (metaY - y) * 0.15;

  const estado = x.toFixed(3) + y.toFixed(3);
  if (estado === pintado) { requestAnimationFrame(animar); return; }
  pintado = estado;
  iris.style.left = (47.7 + x * 18) + '%';
  iris.style.top = (50.5 + y * 12) + '%';
  // se estrecha un poco al mirar de lado, como una esfera
  const giro = Math.hypot(x, y);
  const angulo = Math.atan2(y, x);
  iris.style.transform =
    `translate(-50%, -50%) rotate(${angulo}rad) scaleX(${1 - giro * 0.15}) rotate(${-angulo}rad)`;

  requestAnimationFrame(animar);
}
animar();

// zoom del trono: primero solo la figura de la silla, y al bajar se va viendo entero
const trono = document.getElementById('trono');
const guerra = document.getElementById('guerra');
const vertical = window.matchMedia('(orientation: portrait)');
const palabras = guerra.querySelectorAll('span');
const CUANDO = [0.15, 0.38, 0.61, 0.84]; // en que punto del alejamiento sale cada palabra (0 a 1)
const ZOOM = 3;                       // cuanto esta ampliado al aparecer
const SILLA = { x: 0.525, y: 0.21 };  // donde esta la figura dentro de la imagen (0 a 1)
let avance = 0;

function alejar() {
  // 0 al aparecer, 1 al llegar al final de la pagina
  const meta = Math.min(Math.max((window.scrollY / window.innerHeight - 3) / 1.9, 0), 1);
  avance += (meta - avance) * 0.12;
  const escala = Math.pow(ZOOM, 1 - avance);
  // a la vez que se aleja, el punto central pasa de la silla al centro de la imagen
  const k = (escala - 1) / (ZOOM - 1);
  const x = 50 + (SILLA.x * 100 - 50) * k;
  const y = 50 + (SILLA.y * 100 - 50) * k;
  const postura = vertical.matches
    ? 'translate(-52%, -50%)' // en el movil no se encoge
    : `scale(${escala}) translate(${-x}%, ${-y}%)`;
  if (trono.style.transform !== postura) trono.style.transform = postura;
  // la frase de detras sale palabra a palabra mientras se aleja
  palabras.forEach((p, i) => p.classList.toggle('revelada', avance > CUANDO[i]));
  requestAnimationFrame(alejar);
}
alejar();

// boton de la casa: un fundido a negro y vuelta al principio (sin repetir la radio)
const telon = document.getElementById('telon');
document.getElementById('boton-inicio').addEventListener('click', () => {
  telon.classList.add('cerrado');
  setTimeout(() => {
    ojo.classList.remove('esquina');
    window.scrollTo(0, 0);
    mirarScroll();
  }, 600);
  setTimeout(() => telon.classList.remove('cerrado'), 1500);
});

// en el movil se van preparando todos los dibujos mientras esta la radio:
// asi no hay tiron la primera vez que entra cada uno
if (movil.matches) {
  window.addEventListener('load', async () => {
    for (const img of document.images) await img.decode().catch(() => {});
  });
}
