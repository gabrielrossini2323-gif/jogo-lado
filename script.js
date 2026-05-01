container');const player = document.getElementById('player');
const scoreElement = document.getElementById('score');
const container = document.getElementById('game-

// Configurações iniciais
let lane = 1; // 0: Esquerda, 1: Centro, 2: Direita
const lanePositions = [20, 120, 220]; // Posição 'left' em pixels
let score = 0;
let isJumping = false;
let gameActive = true;
let speed = 7;

// Posiciona o jogador no início
function updatePlayerPosition() {
    player.style.left = lanePositions[lane] + 'px';
}

// Lógica do Pulo
function jump() {
    if (isJumping) return;
    isJumping = true;
    player.style.bottom = '160px'; // Altura do pulo
    player.style.transform = 'scale(1.1)'; // Efeito visual

    setTimeout(() => {
        player.style.bottom = '40px';
        player.style.transform = 'scale(1)';
        setTimeout(() => {
            isJumping = false;
        }, 250);
    }, 250);
}

// Controlos de Teclado
document.addEventListener('keydown', (e) => {
    if (!gameActive) return;

    if (e.key === 'ArrowLeft' && lane > 0) {
        lane--;
    } else if (e.key === 'ArrowRight' && lane < 2) {
        lane++;
    } else if (e.key === 'ArrowUp' || e.key === ' ') {
        jump();
    }
    updatePlayerPosition();
});

// Criar Obstáculos
function createObstacle() {
    if (!gameActive) return;

    const obstacle = document.createElement('div');
    obstacle.classList.add('obstacle');
    
    // Escolhe uma faixa aleatória
    const obsLane = Math.floor(Math.random() * 3);
    obstacle.style.left = (lanePositions[obsLane] + 5) + 'px';
    
    let obsTop = -100;
    container.appendChild(obstacle);

    // Movimentação do obstáculo
    const moveInterval = setInterval(() => {
        if (!gameActive) {
            clearInterval(moveInterval);
            return;
        }

        obsTop += speed;
        obstacle.style.top = obsTop + 'px';

        // Detecção de Colisão
        // O obstáculo atinge o jogador entre top 450 e 550
        if (obsTop > 450 && obsTop < 530) {
            if (lane === obsLane && !isJumping) {
                gameOver();
                clearInterval(moveInterval);
            }
        }

        // Remover obstáculo quando sai da tela
        if (obsTop > 600) {
            obstacle.remove();
            clearInterval(moveInterval);
            score++;
            scoreElement.innerText = `Pontos: ${score}`;
            
            // Aumentar velocidade gradualmente
            if (score % 5 === 0) speed += 0.5;
        }
    }, 20);
}

function gameOver() {
    gameActive = false;
    alert("Game Over! Pontuação final: " + score);
    location.reload(); // Reinicia o jogo
}

// Iniciar geração de obstáculos
setInterval(createObstacle, 1200);

// Inicializar posição
updatePlayerPosition();