// efecto de letargo: cada imagen que se mueve arrastra unas copias de si misma
// que repiten sus movimientos un poco mas tarde

// para cambiar el efecto: retraso en milisegundos y opacidad de cada copia
const LIGERO = window.matchMedia('(pointer: coarse), (orientation: portrait)').matches; // movil: sin letargo, que lo frena
const ECOS = LIGERO ? [] : [
  { retraso: 150, opacidad: 0.10 }, // la mas lejana va primero: queda al fondo
  { retraso: 100, opacidad: 0.18 },
  { retraso: 50,  opacidad: 0.30 },
];

const COPIAR = ['left', 'top', 'width', 'height', 'transform', 'transformOrigin', 'translate', 'visibility'];

// el ojo es un grupo de imagenes: su copia lleva el papel y el iris al frente
function copiaDelOjo() {
  const grupo = document.createElement('div');
  const papel = document.createElement('img');
  papel.src = document.getElementById('fondo').src;
  papel.style.cssText = 'position:absolute; left:0; top:0; width:100%; height:100%';
  const centro = document.createElement('img');
  centro.src = document.getElementById('iris').src;
  centro.style.cssText = 'position:absolute; left:50%; top:49%; width:34%; transform:translate(-50%,-50%)';
  grupo.append(papel, centro);
  return grupo;
}

const estelas = ['ojo', 'iris', 'mano', 'mano2', 'escena', 'personaje1', 'personaje2', 'tent1', 'tent2', 'ojazo', 'figura', 'gloton1', 'gloton2'].map((id) => {
  const original = document.getElementById(id);
  const copias = ECOS.map((eco) => {
    const lienzo = original.tagName === 'CANVAS';
    const grupo = original.tagName === 'DIV' && id !== 'ojo'; // los glotones
    const img = id === 'ojo' ? copiaDelOjo()
      : grupo ? original.cloneNode(true)
      : document.createElement(lienzo ? 'canvas' : 'img');
    if (grupo) img.removeAttribute('id');
    if (lienzo) { img.width = original.width; img.height = original.height; }
    else if (id !== 'ojo' && !grupo) img.src = original.src;
    Object.assign(img.style, {
      position: id === 'iris' ? 'absolute' : 'fixed',
      zIndex: getComputedStyle(original).zIndex,
      objectFit: getComputedStyle(original).objectFit,
      objectPosition: getComputedStyle(original).objectPosition,
      // el iris ya recibe el filtro del ojo, que lo contiene
      filter: id === 'iris' ? 'none' : 'grayscale(1) contrast(1.6)',
      pointerEvents: 'none',
      userSelect: 'none',
      visibility: 'hidden',
      opacity: eco.opacidad,
    });
    img.classList.add(`eco-${id}`);
    original.before(img); // delante en el HTML = detras en pantalla
    return { img, retraso: eco.retraso, opacidad: eco.opacidad };
  });
  return { original, copias, historia: [] };
});

function arrastrar(ahora) {
  estelas.forEach(({ original, copias, historia }) => {
    const estilo = getComputedStyle(original);
    const estado = { t: ahora };
    COPIAR.forEach((p) => { estado[p] = estilo[p]; });
    estado.opacidad = Number(estilo.opacity);
    historia.push(estado);
    // olvida lo que ya no necesita ni la copia mas retrasada
    while (historia.length > 1 && historia[1].t <= ahora - ECOS[0].retraso) historia.shift();

    copias.forEach(({ img, retraso, opacidad }) => {
      let antes = null;
      for (const h of historia) {
        if (h.t > ahora - retraso) break;
        antes = h;
      }
      if (antes) COPIAR.forEach((p) => { img.style[p] = antes[p]; });
      // si el original se esta fundiendo, la copia tambien
      if (antes) img.style.opacity = antes.opacidad * opacidad;
      // las copias de un lienzo repiten su dibujo, solo mientras se ven
      if (img.tagName === 'CANVAS' && img.style.visibility === 'visible') {
        const pincel = img.getContext('2d');
        pincel.clearRect(0, 0, img.width, img.height);
        pincel.drawImage(original, 0, 0);
      }
    });
  });
  requestAnimationFrame(arrastrar);
}
if (!LIGERO) requestAnimationFrame(arrastrar);
