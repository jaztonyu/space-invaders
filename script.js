const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext('2d');

ctx.fillStyle = "#474646"
ctx.fillRect(0, 0, canvas.width, canvas.height);

const enemyWidth = 30;
const enemyHeight = 30;

let playerX = canvas.width / 2;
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
    
}

function updateEnemies(){
    enemies.forEach(function (enemy){
        enemy.y += 10;
    })
}

function gameLoop(){
    ctx.fillStyle = "#474646"
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawEnemies();
    updateEnemies();
    requestAnimationFrame(gameLoop);
}

setInterval(createEnemy, 200)

gameLoop()
