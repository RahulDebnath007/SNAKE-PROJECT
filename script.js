const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');
const restartButton = document.querySelector('.btn-restart');

const highScoreElement = document.getElementById("high-score");
const scoreElement = document.getElementById("score");
const timeElement = document.getElementById("time");

const blockHeight = 40
const blockWidth = 40

let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00:00`;

highScoreElement.textContent = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId= null;
let timerIntervalId = null;

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

const blocks = [];
let snake = [{
    x:1, y:3
}];

let direction ='right';

// for(let i=0 ; i<rows * cols; i++){
//     const block = document.createElement('div');
//     block.classList.add("block");
//     board.appendChild(block);
// }
for(let row=0; row<rows; row++){
    for(let col=0; col<cols; col++){
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
       
        blocks[`${row}-${col}`] = block;

    }
}

function renderSnake() {
    let head = null

    blocks[`${food.x}-${food.y}`].classList.add("food");


   if(direction === "left"){
    head = { x:snake[0].x, y: snake[0].y - 1};
   }else if(direction === "right"){
    head = { x:snake[0].x, y: snake[0].y + 1};
   }else if(direction === "up"){
    head = { x:snake[0].x - 1, y: snake[0].y};
   }else if(direction === "down"){
    head = { x:snake[0].x + 1, y: snake[0].y};
   }
    //wall collision logic
    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
        // Game over
        
        clearInterval(intervalId);
        modal.style.display = "flex";
        gameOverModal.style.display = "flex";
        startGameModal.style.display = "none";
    }
     // food consume logic
    if (head.x === food.x && head.y === food.y) {
        // Eat food
        blocks[`${food.x}-${food.y}`].classList.remove("food");

       
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);
        score += 10;
        scoreElement.textContent = score;
        if (score > highScore) {
            highScore = score;
            // highScoreElement.textContent = highScore;
            localStorage.setItem("highScore", highScore.toString());
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

   snake.unshift(head);
   snake.pop();

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}


startButton.addEventListener("click", () => {
    // startButton.closest(".modal").style.display = "none";
    modal.style.display = "none";
    intervalId = setInterval(() => {
        renderSnake()
    }, 300);
    timerIntervalId = setInterval(() => {
        let [mins, secs] = time.split(":").map(Number);
        if (secs === 59) {
            mins += 1;
            secs = 0;

        }else {
            secs += 1;
        }
        time = `${mins}:${secs}`;
        timeElement.innerText = time;
    },1000)
});

restartButton.addEventListener("click", restartGame);
function restartGame() {

    score = 0;
    time = `00:00`;
    scoreElement.innerText = score;
    highScoreElement.innerText = highScore;
    timeElement.innerText = time;

    // 1️⃣ Stop existing movement loop
    clearInterval(intervalId);

    // 2️⃣ Clear the entire grid
    Object.values(blocks).forEach(block => {
        block.classList.remove("fill", "food");
    });

    // 3️⃣ Reset state
    direction = "down";
    snake = [{ x: 1, y: 3 }];

    // 4️⃣ Spawn new food & show it
    food = { 
        x: Math.floor(Math.random() * rows), 
        y: Math.floor(Math.random() * cols) 
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");

    // 5️⃣ Render the new snake
    renderSnake();

    // 6️⃣ Restart the loop
    intervalId = setInterval(renderSnake, 300);

    // 7️⃣ Hide modal
    modal.style.display = "none";
}

addEventListener("keydown", (e) => {
   if (e.key === "ArrowLeft" && direction !== "right") {
       direction = "left";
   } else if (e.key === "ArrowRight" && direction !== "left") {
       direction = "right";
   } else if (e.key === "ArrowUp" && direction !== "down") {
       direction = "up";
   } else if (e.key === "ArrowDown" && direction !== "up") {
       direction = "down";
   }
});