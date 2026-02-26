const lienzo = document.getElementById('lienzoLogo');
const contexto = lienzo.getContext('2d');

const centroX = lienzo.width / 2;
const centroY = lienzo.height / 2;

// Variables de estado
let esModoMoneda = false;
let amplitudActual = 0;
// Ángulo persistente para que la estrella siga girando de forma independiente
let anguloEstrella = 0;

function dibujarFondoBlancoApp(ctx, x, y, ancho, alto, radio) {
    ctx.beginPath();
    ctx.moveTo(x + radio, y);
    ctx.lineTo(x + ancho - radio, y);
    ctx.quadraticCurveTo(x + ancho, y, x + ancho, y + radio);
    ctx.lineTo(x + ancho, y + alto - radio);
    ctx.quadraticCurveTo(x + ancho, y + alto, x + ancho - radio, y + alto);
    ctx.lineTo(x + radio, y + alto);
    ctx.quadraticCurveTo(x, y + alto, x, y + alto - radio);
    ctx.lineTo(x, y + radio);
    ctx.quadraticCurveTo(x, y, x + radio, y);
    ctx.closePath();
    ctx.fill();
}

function dibujarEstrella(ctx, cx, cy, puntas, radioExt, radioInt, anguloInicial) {
    ctx.beginPath();
    let rot = Math.PI / 2 * 3;
    let x, y;
    const step = Math.PI / puntas;

    for (let i = 0; i < puntas; i++) {
        x = cx + Math.cos(rot + anguloInicial) * radioExt;
        y = cy + Math.sin(rot + anguloInicial) * radioExt;
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        rot += step;

        x = cx + Math.cos(rot + anguloInicial) * radioInt;
        y = cy + Math.sin(rot + anguloInicial) * radioInt;
        ctx.lineTo(x, y);
        rot += step;
    }
    ctx.closePath();
    ctx.fill();
}

function ejecutarFotograma() {
    // Interpolación hacia 1 (moneda) o hacia 0 (normal)
    const amplitudObjetivo = esModoMoneda ? 1 : 0;
    amplitudActual += (amplitudObjetivo - amplitudActual) * 0.08;
    
    // El brillo de estrella siempre gira, independientemente de la amplitud
    anguloEstrella += 0.03;

    contexto.clearRect(0, 0, lienzo.width, lienzo.height);

    const tamanoFondo = 340;
    const offsetFondo = tamanoFondo / 2;
    
    const oscurecimiento = 60 * amplitudActual;
    const colorCielo = `rgb(${255 - oscurecimiento}, ${255 - oscurecimiento}, ${255 - oscurecimiento})`;

    contexto.fillStyle = colorCielo;
    dibujarFondoBlancoApp(
        contexto, 
        centroX - offsetFondo, 
        centroY - offsetFondo, 
        tamanoFondo, 
        tamanoFondo, 
        85
    );

    // Dibujamos la 'W' primero para que quede cubierta por la moneda (efecto ir hacia atrás)
    // Sube hacia el centro (200) y se encoge hacia 0
    const letY = 245 - (45 * amplitudActual);
    const scaleF = Math.max(0, 180 * (1 - amplitudActual));

    if (scaleF > 0.5) {
        contexto.fillStyle = `rgba(21, 21, 21, ${1 - amplitudActual})`;
        contexto.font = `800 ${scaleF}px 'Nunito'`;
        contexto.textAlign = 'center';
        contexto.textBaseline = 'middle';
        contexto.fillText('w', centroX, letY);
    }

    // En estado moneda puro, el punto baja al centroY (200), y se hace más grande (de 35 a 65)
    // Se dibuja después para que superponga a la 'W'
    const basePuntoY = 135 + (65 * amplitudActual);
    const radioPunto = 35 + (30 * amplitudActual);

    contexto.fillStyle = '#F3C843'; 
    contexto.beginPath();
    contexto.arc(centroX, basePuntoY, radioPunto, 0, Math.PI * 2);
    contexto.fill();

    if (amplitudActual > 0.01) {
        contexto.lineWidth = 4 * amplitudActual;
        contexto.strokeStyle = `rgba(200, 150, 0, ${amplitudActual})`;
        contexto.beginPath();
        contexto.arc(centroX, basePuntoY, radioPunto - 2, 0, Math.PI * 2);
        contexto.stroke();
        
        contexto.lineWidth = 1.5;
        contexto.beginPath();
        contexto.arc(centroX, basePuntoY, radioPunto - 8, 0, Math.PI * 2);
        contexto.stroke();

        for (let a = 0; a < Math.PI * 2; a += Math.PI / 10) {
             const x1 = centroX + Math.cos(a) * (radioPunto - 6);
             const y1 = basePuntoY + Math.sin(a) * (radioPunto - 6);
             const x2 = centroX + Math.cos(a) * radioPunto;
             const y2 = basePuntoY + Math.sin(a) * radioPunto;
             contexto.beginPath();
             contexto.moveTo(x1, y1);
             contexto.lineTo(x2, y2);
             contexto.strokeStyle = `rgba(200, 150, 0, ${amplitudActual * 0.7})`;
             contexto.lineWidth = 2;
             contexto.stroke();
        }

        contexto.fillStyle = `rgba(180, 130, 0, ${amplitudActual})`;
        contexto.font = `800 ${45 * amplitudActual}px 'Nunito'`;
        contexto.textAlign = 'center';
        contexto.textBaseline = 'middle';
        contexto.fillText('S', centroX, basePuntoY + 3);
        
        // Dibujar dos líneas verticales para que atraviesen la 'S' y formen el símbolo del dólar doble
        contexto.lineWidth = 4 * amplitudActual;
        contexto.strokeStyle = `rgba(180, 130, 0, ${amplitudActual})`;
        contexto.beginPath();
        // Línea izquierda
        contexto.moveTo(centroX - 5 * amplitudActual, basePuntoY - 23 * amplitudActual);
        contexto.lineTo(centroX - 5 * amplitudActual, basePuntoY + 26 * amplitudActual);
        // Línea derecha
        contexto.moveTo(centroX + 5 * amplitudActual, basePuntoY - 23 * amplitudActual);
        contexto.lineTo(centroX + 5 * amplitudActual, basePuntoY + 26 * amplitudActual);
        contexto.stroke();
        
        // Brillo como estrellita giratoria en la esquina superior izquierda de la moneda
        contexto.fillStyle = `rgba(255, 255, 255, ${amplitudActual})`;
        dibujarEstrella(
            contexto, 
            centroX - 25 * amplitudActual, 
            basePuntoY - 25 * amplitudActual, 
            5, // 5 puntas
            9 * amplitudActual, 
            4.5 * amplitudActual, // Aumentado para que sea más gordita
            anguloEstrella
        );
    }

    requestAnimationFrame(ejecutarFotograma);
}

// Interacción por click (toggle encendido/apagado modo moneda) en vez del botón borrado
lienzo.addEventListener('click', () => {
    esModoMoneda = !esModoMoneda;
});

// Arranca el motor
ejecutarFotograma();
