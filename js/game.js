// import {
//   getRandomNumber,
//   getDistance,
//   getDistanceHint
// } from './helper';


// coordenadas del tesoro
const WIDTH = 400;
const HEIGH = 400;

let target = {
  x: getRandomNumber(WIDTH),
  y: getRandomNumber(HEIGH)
};

// controlador de clics
let $map = document.querySelector('#map');
let $distance = document.querySelector('#distance');
let clicks = 0;
let won = false;

$map.addEventListener('click', function (e) {
  if (won) return;
  console.log('click');
  clicks++;
  let distance = getDistance(e, target);
  let distanceHint = getDistanceHint(distance);
  $distance.innerHTML = `<h1>${distanceHint}</h1>`;

  if (distance < 20 ) {
    won = true;
    $distance.innerHTML = `<h1>¡Encontraste el tesoro en ${clicks} clicks!</h1>
                           <button id="btn-continuar" class="btn-cartoon btn-continuar">Continuar</button>
                           <button id="btn-salir" class="btn-cartoon btn-salir">Salir</button>`;
    
    document.getElementById('btn-continuar').addEventListener('click', () => location.reload());
    document.getElementById('btn-salir').addEventListener('click', () => window.location.href = 'gracias.html');
  }
});
