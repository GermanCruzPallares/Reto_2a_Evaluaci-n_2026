const MAPA_OCUPADAS = {
  A: [3,4,9], B: [1,2,7,8], C: [5,10,11], D: [2,3,8],
  E: [6,7], F: [1,4,9,12], G: [3,10], H: [5,6,7]
};

const contenedor = document.getElementById('hall');
const info = document.getElementById('info');
const btnComprar = document.getElementById('btnBuy');
const overlay = document.getElementById('overlay');

let seleccionadas = new Set();
let compraHecha = false;

function svgButaca() {
  return `<svg width="28" height="30" viewBox="0 0 28 30">
    <path class="asiento__respaldo" d="M2,18 L2,9 Q2,1 14,1 Q26,1 26,9 L26,18 Z"/>
    <rect class="asiento__cojin" x="1" y="17" width="26" height="12" rx="3"/>
  </svg>`;
}

function renderizar() {
  let html = '<div class="teatro__fila-numeros"><div class="teatro__espaciador-num" style="width:22px"></div>';
  
  for (let i = 1; i <= 12; i++) {
    html += `<div class="teatro__celda-num" style="width:28px;${i<12?' margin-right:2px;':''}">${i}</div>`;
    if (i === 6) html += `<div class="teatro__pasillo-num" style="width:18px"></div>`;
  }
  html += '<div class="teatro__espaciador-num" style="width:22px"></div></div>';

  ['A','B','C','D','E','F','G','H'].forEach(letra => {
    html += `<div class="teatro__fila"><span class="teatro__etiqueta-fila" style="width:22px">${letra}</span><div class="teatro__bloque-asientos" style="gap:2px">`;
    
    for (let i = 1; i <= 6; i++) {
        const ocupada = (MAPA_OCUPADAS[letra] || []).includes(i);
        html += `<button class="asiento ${ocupada ? 'asiento--ocupado' : ''}" id="${letra}${i}" style="width:28px;height:30px" title="Fila ${letra} · Asiento ${i}">${svgButaca()}</button>`;
    }
    
    html += `</div><div class="teatro__pasillo" style="width:18px"></div><div class="teatro__bloque-asientos" style="gap:2px">`;
    
    for (let i = 7; i <= 12; i++) {
        const ocupada = (MAPA_OCUPADAS[letra] || []).includes(i);
        html += `<button class="asiento ${ocupada ? 'asiento--ocupado' : ''}" id="${letra}${i}" style="width:28px;height:30px" title="Fila ${letra} · Asiento ${i}">${svgButaca()}</button>`;
    }
    
    html += `</div><span class="teatro__etiqueta-fila" style="width:22px">${letra}</span></div>`;
  });

  contenedor.innerHTML = html;

  document.querySelectorAll('.asiento:not(.asiento--ocupado)').forEach(btn => {
    btn.addEventListener('click', () => {
      if (compraHecha) {
        compraHecha = false;
        info.textContent = 'Selecciona tus butacas';
        info.className = 'teatro__info';
      }
      if (seleccionadas.has(btn.id)) {
        seleccionadas.delete(btn.id);
        btn.classList.remove('asiento--seleccionado');
      } else {
        seleccionadas.add(btn.id);
        btn.classList.add('asiento--seleccionado');
      }
      actualizarInfo();
    });
  });
}

function actualizarInfo() {
  if (compraHecha) return;
  if (seleccionadas.size === 0) {
    info.textContent = 'Selecciona tus butacas';
    info.className = 'teatro__info';
    btnComprar.classList.remove('teatro__boton-comprar--visible');
  } else {
    const nombres = Array.from(seleccionadas).sort().join(', ');
    const texto = seleccionadas.size > 1 ? 'butacas' : 'butaca';
    info.innerHTML = `<b>${seleccionadas.size} ${texto}</b>: ${nombres}`;
    btnComprar.classList.add('teatro__boton-comprar--visible');
  }
}

function handleBuy() {
  overlay.classList.add('pantalla-carga--activa');
  btnComprar.classList.remove('teatro__boton-comprar--visible');

  setTimeout(() => {
    seleccionadas.forEach(id => {
      const btn = document.getElementById(id);
      btn.classList.replace('asiento--seleccionado', 'asiento--ocupado');
      btn.style.pointerEvents = 'none';
    });
    seleccionadas.clear();
    overlay.classList.remove('pantalla-carga--activa');
    compraHecha = true;
    info.textContent = '✓ ¡Compra realizada!';
    info.className = 'teatro__info teatro__info--exito';
    
    setTimeout(() => {
      if (compraHecha) {
        compraHecha = false;
        info.textContent = 'Selecciona tus butacas';
        info.className = 'teatro__info';
      }
    }, 2500);
  }, 2000);
}

renderizar();
