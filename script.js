const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext('2d');

ctx.fillStyle = "#474646"
ctx.fillRect(0, 0, canvas.width, canvas.height);

const enemyWidth = 30;
const enemyHeight = 30;

const playerWidth = 50;
const playerHeight = 50;

const stopMessage = document.getElementById('stopMessage');
const startMessage = document.getElementById('startMessage');
const restartButton = document.getElementById('restartButton');

let gameStart = false;
let gameOver = false;

let playerX = canvas.width / 2 - playerWidth / 2;
const playerY = canvas.height - 60;

let enemies = []

function createEnemy(){
    const enemyX = Math.random() * (canvas.width - enemyWidth);
    const enemyY = 0;
    enemies.push({x: enemyX, y: enemyY})
}

function drawEnemies(){
    ctx.fillStyle = "#f50000";
    enemies.forEach(function (enemy){
        ctx.fillRect(enemy.x, enemy.y, enemyWidth, enemyHeight);
    })
}

function drawPlayer(){
    ctx.fillStyle = "#00fff2";
    ctx.fillRect(playerX, playerY, playerWidth, playerHeight);
}

function updateEnemies(){
    enemies.forEach(function (enemy){
        enemy.y += 6;
        if (playerX > enemy.x - enemyWidth && playerX < enemy.x + enemyWidth && playerY > enemy.y - enemyHeight && playerY < enemy.y + enemyHeight){
            gameOver = true;
        }
    })
}

function gameLoop(){
    ctx.fillStyle = "#474646"
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawEnemies();
    drawPlayer();
    if (gameOver == false){
        updateEnemies();
        requestAnimationFrame(gameLoop);
    }
    else{
        restartButton.style.display = "block";
    }
}

function restartGame(){
    startMessage.style.display = "block";
    stopMessage.style.display = "none";
    enemies = []                                
    playerX = canvas.width / 2 - playerWidth / 2;
    ctx.fillStyle = "#474646"
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    restartButton.style.display = "none";
    gameStart = false;
}

document.addEventListener('keydown', function(event){
    if (event.key === 'ArrowLeft'){
        playerX -= 30;
    }
    if (event.key === 'ArrowRight'){
        playerX += 30;
    }
    if (playerX > 550){
        playerX = 550
    }
    if (playerX < 0){
        playerX = 0
    }
    if (event.key === 'Enter' && !gameStart){
        gameStart = true;
        gameLoop()
        setInterval(createEnemy, 200);
        startMessage.style.display = "none";
        stopMessage.style.display = "block";
    }
    if (event.key === 'Escape'){
        restartGame()
    }
})
document.addEventListener('click', function(){
    restartGame();
})