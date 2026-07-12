// ----------------------------
// ELEMENTOS HTML
// ----------------------------

const menu = document.getElementById("menu");
const game = document.getElementById("game");
const startBtn = document.getElementById("startBtn");
const gameOver = document.getElementById("gameOver");
const restartBtn = document.getElementById("restartBtn");
const menuBtn = document.getElementById("menuBtn");

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const livesHUD = document.getElementById("livesHUD");
const scoreHUD = document.getElementById("scoreHUD");

canvas.width = 900;
canvas.height = 500;

// ----------------------------
// VARIABLES
// ----------------------------

let gameRunning = false;
let lives = 3;

const groundY = 390;
const groundX = 60;

const obsGroundY = 360;
const obsGroundX = 900;

// Jugador
const player = {
    x: groundX,
    y: groundY,
    width: 40,
    height: 40,
    velocityY: 0,
    gravity: 0.6,
    jumpForce: -13,
    jumping: false
};

// Obstáculo
const obstacle = {
    x: obsGroundX,
    y: obsGroundY,
    width: 40,
    height: 70,
    speed: 6
};

// ----------------------------
// BOTÓN JUGAR
// ----------------------------

startBtn.addEventListener("click", () => {

    menu.style.display = "none";

    game.style.display = "flex";

    gameRunning = true;

    loop();

});

restartBtn.addEventListener("click", () => {

    lives = 3;

    player.x = groundX;
    player.y = groundY;
    player.velocityY = 0;
    player.jumping = false;

    obstacle.x = canvas.width;

    gameOver.style.display = "none";

    game.style.display = "flex";

    gameRunning = true;

    loop();

});

menuBtn.addEventListener("click", () => {

    lives = 3;

    player.x = groundX;
    player.y = groundY;
    player.velocityY = 0;
    player.jumping = false;

    obstacle.x = canvas.width;

    gameOver.style.display = "none";

    game.style.display = "none";

    menu.style.display = "flex";

});

// ----------------------------
// SALTO
// ----------------------------

document.addEventListener("keydown", (e) => {

    if (e.code === "Space" && !player.jumping) {

        player.velocityY = player.jumpForce;
        player.jumping = true;

    }

});

// ----------------------------
// JUGADOR
// ----------------------------

function drawPlayer() {

    ctx.fillStyle = "#d00404ff";

    ctx.beginPath();

    ctx.moveTo(player.x, player.y + player.height);

    ctx.lineTo(player.x + player.width, player.y + player.height);

    ctx.lineTo(player.x + player.width / 2, player.y);

    ctx.closePath();

    ctx.fill();

}

// ----------------------------
// OBSTÁCULO
// ----------------------------

function drawObstacle() {

    ctx.fillStyle = "#0b40d4ff";

    ctx.fillRect(
        obstacle.x,
        obstacle.y,
        obstacle.width,
        obstacle.height
    );

}

// ----------------------------
// UPDATE
// ----------------------------

function update() {

    player.velocityY += player.gravity;

    player.y += player.velocityY;

    if (player.y >= groundY) {

        player.y = groundY;
        player.velocityY = 0;
        player.jumping = false;

    }

    obstacle.x -= obstacle.speed;

   if (obstacle.x < -obstacle.width) {

    obstacle.x = canvas.width + Math.random() * 50;

    obstacle.height = 40 + Math.random() * 60;

    obstacle.y = 430 - obstacle.height;

}
}

function checkCollision() {

    const playerLeft = player.x;
    const playerRight = player.x + player.width;
    const playerTop = player.y;
    const playerBottom = player.y + player.height;

    const obstacleLeft = obstacle.x;
    const obstacleRight = obstacle.x + obstacle.width;
    const obstacleTop = obstacle.y;
    const obstacleBottom = obstacle.y + obstacle.height;

    if (
        playerRight > obstacleLeft &&
        playerLeft < obstacleRight &&
        playerBottom > obstacleTop &&
        playerTop < obstacleBottom
    ) {

       lives--;
       if (lives < 0) {
    lives = 0;
}

if (lives === 0) {

    gameRunning = false;

    game.style.display = "none";

    gameOver.style.display = "flex";

}



console.log("Vidas:", lives);

obstacle.x = canvas.width;

// Reiniciar el salto
player.y = groundY;
player.velocityY = 0;
player.jumping = false;

    }

}



// ----------------------------
// DRAW
// ----------------------------

function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Cielo

    ctx.fillStyle = "#87CEEB";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Suelo

    ctx.fillStyle = "#4CAF50";
    ctx.fillRect(0, 430, canvas.width, 70);

    // Vidas

    ctx.fillStyle = "white";
    ctx.font = "25px Arial";
    livesHUD.textContent = "❤️".repeat(lives);

    drawPlayer();

    drawObstacle();

}

// ----------------------------
// GAME LOOP
// ----------------------------

function loop() {

    if (!gameRunning) return;

    update();

    checkCollision();

    draw();

    requestAnimationFrame(loop);

}