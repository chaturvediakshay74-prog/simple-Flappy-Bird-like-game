const bird = document.getElementById("bird");
const game = document.getElementById("game");
const scoreDisplay = document.getElementById("score");

let birdTop = 300;
let velocity = 0;
let gravity = 0.6;
let jump = -10;
let pipes = [];
let score = 0;
let gameOver = false;

// Jump on click or spacebar
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    velocity = jump;
  }
});
document.addEventListener("click", () => {
  velocity = jump;
});

// Create new pipe
function createPipe() {
  const pipeGap = 150;
  const pipeHeight = Math.floor(Math.random() * 300) + 50;
  const pipeTop = document.createElement("div");
  pipeTop.classList.add("pipe");
  pipeTop.style.height = pipeHeight + "px";
  pipeTop.style.top = "0px";
  pipeTop.style.left = "400px";
  game.appendChild(pipeTop);

  const pipeBottom = document.createElement("div");
  pipeBottom.classList.add("pipe");
  pipeBottom.style.height = 600 - pipeHeight - pipeGap + "px";
  pipeBottom.style.top = pipeHeight + pipeGap + "px";
  pipeBottom.style.left = "400px";
  game.appendChild(pipeBottom);

  pipes.push({ top: pipeTop, bottom: pipeBottom });
}

// Game loop
function update() {
  if (gameOver) return;

  // Bird movement
  velocity += gravity;
  birdTop += velocity;
  bird.style.top = birdTop + "px";

  // Collision with floor/ceiling
  if (birdTop <= 0 || birdTop >= 570) {
    endGame();
  }

  // Move pipes
  for (let i = 0; i < pipes.length; i++) {
    const pipePair = pipes[i];
    let left = parseInt(pipePair.top.style.left);
    left -= 3;
    pipePair.top.style.left = left + "px";
    pipePair.bottom.style.left = left + "px";

    // Collision with bird
    const birdLeft = 50;
    const birdRight = 90;
    const birdBottom = birdTop + 30;
    const birdTopPos = birdTop;

    const topPipeBottom = parseInt(pipePair.top.style.height);
    const bottomPipeTop = parseInt(pipePair.bottom.style.top);
    const pipeLeft = left;
    const pipeRight = left + 60;

    if (
      birdRight > pipeLeft &&
      birdLeft < pipeRight &&
      (birdTopPos < topPipeBottom || birdBottom > bottomPipeTop)
    ) {
      endGame();
    }

    // Score
    if (pipeRight === birdLeft) {
      score++;
      scoreDisplay.textContent = "Score: " + score;
    }
  }

  // Remove pipes off screen
  pipes = pipes.filter((p) => {
    if (parseInt(p.top.style.left) < -60) {
      p.top.remove();
      p.bottom.remove();
      return false;
    }
    return true;
  });

  requestAnimationFrame(update);
}

// Create pipes every 2 seconds
setInterval(() => {
  if (!gameOver) createPipe();
}, 2000);

// End game
function endGame() {
  gameOver = true;
  alert("Game Over! Score: " + score);
  location.reload();
}

update();