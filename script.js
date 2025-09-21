const NOMBRE_COMPLETO = "Joaquin Muñoz";

const canvas = document.getElementById("pong");
const context = canvas.getContext("2d");
const portada = document.getElementById("portada");
const gameOver = document.getElementById("gameOver");
const gameLost = document.getElementById("gameLost");
const scoreDisplay = document.getElementById("scoreDisplay");

const audioFondo = document.getElementById("audioFondo");
const audioBoing = document.getElementById("audioBoing");
const audioNivel1 = document.getElementById("audioNivel1");
const audioNivel2 = document.getElementById("audioNivel2");

let leftPaddleY, rightPaddleY, ballX, ballY, ballSpeedX, ballSpeedY;
let paddleWidth, paddleHeight, paddleSpeed, ballSize;
let leftScore = 0;   
let rightScore = 0;  
let nivel = 1;
let gameActive = false;

function reproducirAudioFondo() {
  if (audioNivel1.src.includes("nivel1")) audioNivel1.pause();
  if (audioNivel2.src.includes("nivel2")) audioNivel2.pause();

  audioFondo.play().catch(e => console.log("Error al reproducir fondo:", e));
}

function reproducirMusicaNivel() {
  audioFondo.pause();

  if (audioNivel1.src.includes("nivel1")) audioNivel1.pause();
  if (audioNivel2.src.includes("nivel2")) audioNivel2.pause();

  if (nivel === 1) {
    audioNivel1.play().catch(e => console.log("Error al reproducir nivel 1:", e));
  } else if (nivel === 2) {
    audioNivel2.play().catch(e => console.log("Error al reproducir nivel 2:", e));
  }
}

function iniciarJuego() {
  portada.style.display = "none";
  canvas.style.display = "block";
  scoreDisplay.style.display = "block";
  if (gameLost) gameLost.style.display = "none";
  gameOver.style.display = "none";

  resetearNivel();
  gameActive = true;

  audioFondo.pause();
  audioFondo.currentTime = 0;

  reproducirMusicaNivel();

  gameLoop();
}

function resetearNivel() {
  if (nivel === 1) {
    paddleWidth = 10;
    paddleHeight = 100;
    paddleSpeed = 6;
    ballSize = 10;
    ballSpeedX = 5;
    ballSpeedY = 3;
  } else if (nivel === 2) {
    paddleWidth = 8;
    paddleHeight = 70;
    paddleSpeed = 8;
    ballSize = 10;
    ballSpeedX = 7;
    ballSpeedY = 4;
  }

  leftPaddleY = canvas.height / 2 - paddleHeight / 2;
  rightPaddleY = canvas.height / 2 - paddleHeight / 2;
  ballX = canvas.width / 2;
  ballY = canvas.height / 2;

  if (Math.random() > 0.5) ballSpeedX = -ballSpeedX;
  actualizarScore();
}

function draw() {
  context.clearRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "#fff";
  context.fillRect(10, leftPaddleY, paddleWidth, paddleHeight); 
  context.fillRect(canvas.width - 20, rightPaddleY, paddleWidth, paddleHeight);

  context.beginPath();
  context.arc(ballX, ballY, ballSize, 0, Math.PI * 2, false);
  context.fill();
  context.closePath();
}

function reiniciarPelota() {
  ballX = canvas.width / 2;
  ballY = canvas.height / 2;
  ballSpeedX = -ballSpeedX; 
  ballSpeedY = Math.random() > 0.5 ? Math.abs(ballSpeedY) : -Math.abs(ballSpeedY); 
}

function verificarResultado() {
  actualizarScore();

  if (nivel === 1) {
    if (leftScore >= 3) {
      nivel = 2;
      leftScore = 0;
      rightScore = 0;
      resetearNivel();
      reproducirMusicaNivel(); 
    } else if (rightScore >= 3) {
      perderJuego();
    }
  }
  else if (nivel === 2) {
    if (leftScore >= 5) {
      ganarJuego();
    } else if (rightScore >= 5) {
      perderJuego();
    }
  }
}

function update() {
  if (!gameActive) return;

  ballX += ballSpeedX;
  ballY += ballSpeedY;

  if (ballY <= 0 || ballY >= canvas.height) {
    ballSpeedY = -ballSpeedY;
    audioBoing.currentTime = 0; 
    audioBoing.play().catch(e => console.log("Error al reproducir boing:", e));
  }

  if (
    ballX <= 20 &&
    ballY >= leftPaddleY &&
    ballY <= leftPaddleY + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;
    audioBoing.currentTime = 0;
    audioBoing.play().catch(e => console.log("Error al reproducir boing:", e));
  }

  if (
    ballX >= canvas.width - 20 &&
    ballY >= rightPaddleY &&
    ballY <= rightPaddleY + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;
    audioBoing.currentTime = 0;
    audioBoing.play().catch(e => console.log("Error al reproducir boing:", e));
  }

  if (ballX < 0) {
    rightScore++;
    verificarResultado();
    reiniciarPelota();
  }

  if (ballX > canvas.width) {
    leftScore++;
    verificarResultado();
    reiniciarPelota();
  }
}

function actualizarScore() {
  scoreDisplay.innerText = `Nivel ${nivel} | Izquierda: ${leftScore} - Derecha: ${rightScore}`;
}

function ganarJuego() {
  gameActive = false;
  canvas.style.display = "none";
  scoreDisplay.style.display = "none";
  gameOver.style.display = "block";

  audioFondo.pause();
  audioNivel1.pause();
  audioNivel2.pause();

  const nombreElement = gameOver.querySelector("h2");
  nombreElement.innerText = NOMBRE_COMPLETO;
}

function perderJuego() {
  gameActive = false;
  canvas.style.display = "none";
  scoreDisplay.style.display = "none";
  if (gameLost) {
    gameLost.style.display = "block";
  }

  audioFondo.pause();
  audioNivel1.pause();
  audioNivel2.pause();
}

document.addEventListener("keydown", function (e) {
  if (!gameActive) return;

  switch (e.key) {
    case "w":
      if (leftPaddleY > 0) leftPaddleY -= paddleSpeed;
      break;
    case "s":
      if (leftPaddleY < canvas.height - paddleHeight)
        leftPaddleY += paddleSpeed;
      break;

    case "ArrowUp":
      if (rightPaddleY > 0) rightPaddleY -= paddleSpeed;
      break;
    case "ArrowDown":
      if (rightPaddleY < canvas.height - paddleHeight)
        rightPaddleY += paddleSpeed;
      break;
  }
});

function reproducirMusicaNivel() {
  
  if (audioNivel1.src.includes("nivel1")) audioNivel1.pause();
  if (audioNivel2.src.includes("nivel2")) audioNivel2.pause();

  if (nivel === 1) {
    audioNivel1.play().catch(e => console.log("Error al reproducir nivel 1:", e));
  } else if (nivel === 2) {
    audioNivel2.play().catch(e => console.log("Error al reproducir nivel 2:", e));
  }
}

function gameLoop() {
  if (!gameActive) return;
  draw();
  update();
  requestAnimationFrame(gameLoop);
}

window.addEventListener('load', () => {
  reproducirAudioFondo();
});