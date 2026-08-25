const game = document.getElementById("game");

const bird = document.getElementById("bird");

const scoreText =
    document.getElementById("score");

const bestText =
    document.getElementById("best");

const finalScore =
    document.getElementById("finalScore");

const startScreen =
    document.getElementById("startScreen");

const gameOver =
    document.getElementById("gameOver");

const startBtn =
    document.getElementById("startBtn");

const restartBtn =
    document.getElementById("restartBtn");


let birdX = 100;
let birdY = 300;

let velocity = 0;

const gravity = 0.45;
const jumpPower = -7.5;

let score = 0;
let best = 0;

let running = false;

let pipes = [];

let pipeTimer = 0;

let lastTime = 0;


/* =========================
   START GAME
========================= */

function startGame() {

    console.log("START BUTTON CLICKED");

    // Remove old pipes
    pipes.forEach(pipe => {

        if (pipe.top) {
            pipe.top.remove();
        }

        if (pipe.bottom) {
            pipe.bottom.remove();
        }

    });

    pipes = [];

    score = 0;

    scoreText.textContent = "0";

    birdX = 100;

    birdY =
        game.clientHeight / 2;

    velocity = 0;

    pipeTimer = 0;

    running = true;

    startScreen.style.display = "none";

    gameOver.style.display = "none";

    bird.style.left =
        birdX + "px";

    bird.style.top =
        birdY + "px";

    lastTime =
        performance.now();

    requestAnimationFrame(gameLoop);
}


/* =========================
   JUMP
========================= */

function jump() {

    if (!running) return;

    velocity = jumpPower;
}


/* =========================
   CREATE PIPE
========================= */

function createPipe() {

    const gap = 160;

    const minHeight = 80;

    const maxHeight =
        game.clientHeight -
        80 -
        gap -
        minHeight;

    const topHeight =
        Math.random() *
        (maxHeight - minHeight) +
        minHeight;

    const bottomHeight =
        game.clientHeight -
        80 -
        gap -
        topHeight;


    const top =
        document.createElement("div");

    top.className =
        "pipe pipeTop";

    top.style.height =
        topHeight + "px";

    const topHead =
        document.createElement("div");

    topHead.className =
        "pipeHead";

    top.appendChild(topHead);


    const bottom =
        document.createElement("div");

    bottom.className =
        "pipe pipeBottom";

    bottom.style.height =
        bottomHeight + "px";

    const bottomHead =
        document.createElement("div");

    bottomHead.className =
        "pipeHead";

    bottom.appendChild(bottomHead);


    const x =
        game.clientWidth + 20;

    top.style.left =
        x + "px";

    bottom.style.left =
        x + "px";


    game.appendChild(top);
    game.appendChild(bottom);


    pipes.push({
        top: top,
        bottom: bottom,
        x: x,
        scored: false
    });
}


/* =========================
   COLLISION
========================= */

function collision(a, b) {

    const A =
        a.getBoundingClientRect();

    const B =
        b.getBoundingClientRect();

    return !(
        A.right < B.left ||
        A.left > B.right ||
        A.bottom < B.top ||
        A.top > B.bottom
    );
}


/* =========================
   GAME LOOP
========================= */

function gameLoop(time) {

    if (!running) return;


    const delta =
        Math.min(
            (time - lastTime) / 16.67,
            2
        );

    lastTime = time;


    // Gravity
    velocity +=
        gravity * delta;

    birdY +=
        velocity * delta;

    bird.style.top =
        birdY + "px";


    // Spawn pipes
    pipeTimer += delta;

    if (pipeTimer > 100) {

        createPipe();

        pipeTimer = 0;
    }


    // Move pipes
    pipes.forEach(pipe => {

        pipe.x -=
            3 * delta;

        pipe.top.style.left =
            pipe.x + "px";

        pipe.bottom.style.left =
            pipe.x + "px";


        // Score
        if (
            !pipe.scored &&
            pipe.x + 65 < birdX
        ) {

            pipe.scored = true;

            score++;

            scoreText.textContent =
                score;
        }


        // Collision
        if (
            collision(
                bird,
                pipe.top
            ) ||
            collision(
                bird,
                pipe.bottom
            )
        ) {

            endGame();
        }

    });


    // Remove pipes
    pipes =
        pipes.filter(pipe => {

            if (pipe.x < -100) {

                pipe.top.remove();
                pipe.bottom.remove();

                return false;
            }

            return true;
        });


    // Ceiling
    if (birdY < 0) {

        birdY = 0;

        velocity = 0;
    }


    // Ground
    if (
        birdY +
        bird.offsetHeight >=
        game.clientHeight - 80
    ) {

        endGame();

        return;
    }


    requestAnimationFrame(
        gameLoop
    );
}


/* =========================
   GAME OVER
========================= */

function endGame() {

    if (!running) return;

    running = false;

    finalScore.textContent =
        score;


    if (score > best) {

        best = score;

        bestText.textContent =
            best;
    }

    gameOver.style.display =
        "flex";
}


/* =========================
   START BUTTON
========================= */

// IMPORTANT
// Use pointer event para
// gumana sa Android/Acode.

startBtn.addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        startGame();

    }
);


/* =========================
   RESTART BUTTON
========================= */

restartBtn.addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        startGame();

    }
);


/* =========================
   GAME TOUCH
========================= */

game.addEventListener(
    "pointerdown",
    function(e) {

        if (
            e.target === startBtn ||
            e.target === restartBtn
        ) {
            return;
        }

        if (running) {
            jump();
        }

    }
);


/* =========================
   KEYBOARD
========================= */

document.addEventListener(
    "keydown",
    function(e) {

        if (
            e.code === "Space" ||
            e.key === "ArrowUp"
        ) {

            e.preventDefault();

            if (!running) {

                startGame();

            } else {

                jump();

            }
        }

    }
);


/* =========================
   INITIAL
========================= */

bestText.textContent = "0";