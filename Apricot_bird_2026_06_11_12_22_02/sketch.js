function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}// Posição e tamanho do Urso (Jogador)
let ursoX = 300;
let ursoY = 250;
let ursoTamanho = 60;
let ursoVelocidade = 5;

// Posição e tamanho da Fruta
let frutaX, frutaY;
let frutaTamanho = 25;

// Placar
let pontos = 0;

// Lista para guardar as árvores realistas do cenário
let arvores = [];

// Variável para controlar as telas do jogo ("MENU" ou "JOGANDO")
let gameState = "MENU"; 
let botaoJogar;

function setup() {
  createCanvas(800, 500);
  
  // Criar o botão para começar o jogo
  botaoJogar = createButton('COMEÇAR 🐻');
  botaoJogar.position(width / 2 - 70, height / 2 + 60);
  botaoJogar.size(140, 45);
  botaoJogar.style('font-size', '18px');
  botaoJogar.style('font-weight', 'bold');
  botaoJogar.style('background-color', '#8d6e63'); // Marrom urso
  botaoJogar.style('color', '#ffffff');
  botaoJogar.style('border', 'none');
  botaoJogar.style('border-radius', '8px');
  botaoJogar.style('cursor', 'pointer');
  botaoJogar.mousePressed(iniciarJogo);
  
  // Cria árvores em posições aleatórias pela floresta
  for (let i = 0; i < 12; i++) {
    arvores.push({
      x: random(50, width - 50),
      y: random(80, height - 50),
      tamanho: random(0.8, 1.4) // Varia o tamanho para dar profundidade
    });
  }
  
  // Coloca a primeira fruta no mapa
  reposicionarFruta();
}

function iniciarJogo() {
  gameState = "JOGANDO";
  botaoJogar.hide(); // Esconde o botão quando o jogo começa
}

function draw() {
  if (gameState === "MENU") {
    desenharMenu();
  } else if (gameState === "JOGANDO") {
    desenharJogoAtivo();
  }
}

// Desenha a tela inicial com as regras
function desenharMenu() {
  // Desenha o cenário de fundo estático para ficar bonito
  desenharGramaRealista();
  for (let i = 0; i < arvores.length; i++) {
    desenharArvoreRealista(arvores[i].x, arvores[i].y, arvores[i].tamanho);
  }
  
  // Fundo escuro transparente para destacar o texto das instruções
  fill(0, 0, 0, 160);
  rect(0, 0, width, height);
  
  // Título do Jogo
  textAlign(CENTER, CENTER);
  textSize(38);
  fill(255, 235, 59); // Amarelo
  textStyle(BOLD);
  text("O URSO E AS MAÇÃS DA FLORESTA", width / 2, height / 2 - 120);
  
  // Caixa de Instruções
  fill(255, 255, 255, 30);
  rect(width / 2 - 250, height / 2 - 60, 500, 140, 15);
  
  // Instruções
  textSize(22);
  fill(255);
  text("COMO JOGAR:", width / 2, height / 2 - 30);
  
  textSize(16);
  textStyle(NORMAL);
  text("Use as SETAS do teclado para mover o urso 🐻", width / 2, height / 2 + 10);
  text("Pegue o máximo de maçãs vermelhas que puder 🍎", width / 2, height / 2 + 35);
}

// Junta todas as funções que rodam o jogo de verdade
function desenharJogoAtivo() {
  // 1. FUNDO REALISTA
  desenharGramaRealista();
  
  // 2. DESENHAR AS ÁRVORES ATRÁS
  for (let i = 0; i < arvores.length; i++) {
    desenharArvoreRealista(arvores[i].x, arvores[i].y, arvores[i].tamanho);
  }
  
  // 3. CONTROLAR E DESENHAR O URSO E A FRUTA
  moverJogador();
  desenharFrutaRealista(frutaX, frutaY);
  desenharUrsoRealista(ursoX, ursoY);
  
  // 4. SISTEMAS DO JOGO
  verificarColisao();
  mostrarPlacar();
}

// Cria um fundo de grama texturizada e realista
function desenharGramaRealista() {
  background(46, 125, 50); // Verde floresta base
  
  // Adiciona manchas de luz na grama para parecer real
  noStroke();
  fill(56, 142, 60, 80);
  rect(0, 0, width, height);
  
  // Pequenos detalhes de folhas no chão
  fill(27, 94, 32, 50);
  for (let i = 0; i < width; i += 40) {
    ellipse(i + sin(frameCount * 0.02 + i) * 10, 100 + i % 300, 8, 4);
  }
}

// Desenha árvores detalhadas com sombras, troncos e folhas em camadas
function desenharArvoreRealista(x, y, escala) {
  push();
  translate(x, y);
  scale(escala);
  noStroke();
  
  // Sombra da árvore no chão
  fill(0, 0, 0, 40);
  ellipse(0, 40, 70, 20);
  
  // Tronco com textura de madeira
  fill(93, 64, 55); 
  rect(-12, -20, 24, 60, 4);
  fill(121, 85, 72); 
  rect(-12, -20, 8, 60, 4);
  
  // Folhas da árvore em várias camadas
  fill(27, 94, 32); 
  ellipse(0, -60, 90, 90);
  ellipse(-30, -40, 70, 70);
  ellipse(30, -40, 70, 70);
  
  fill(56, 142, 60); 
  ellipse(0, -70, 75, 75);
  ellipse(-20, -50, 60, 60);
  ellipse(20, -50, 60, 60);
  
  fill(129, 199, 132); 
  ellipse(-10, -80, 45, 45);
  ellipse(15, -75, 40, 40);
  
  pop();
}

// Desenha um urso fofinho e detalhado
function desenharUrsoRealista(x, y) {
  push();
  noStroke();
  
  // Sombra do urso no chão
  fill(0, 0, 0, 50);
  ellipse(x, y + ursoTamanho/2, ursoTamanho * 1.2, 15);
  
  // Corpo do Urso
  fill(109, 76, 65);
  ellipse(x, y, ursoTamanho, ursoTamanho);
  
  // Orelhas
  fill(109, 76, 65); 
  ellipse(x - ursoTamanho/2.5, y - ursoTamanho/2.5, ursoTamanho/3);
  fill(141, 110, 99); 
  ellipse(x + ursoTamanho/2.5, y - ursoTamanho/2.5, ursoTamanho/3);
  
  fill(215, 204, 200); 
  ellipse(x - ursoTamanho/2.5, y - ursoTamanho/2.5, ursoTamanho/6);
  ellipse(x + ursoTamanho/2.5, y - ursoTamanho/2.5, ursoTamanho/6);
  
  // Bochechas
  fill(141, 110, 99);
  ellipse(x, y + 5, ursoTamanho/1.2, ursoTamanho/1.5);
  
  // Focinho
  fill(245, 222, 179);
  ellipse(x, y + ursoTamanho/6, ursoTamanho/2.2, ursoTamanho/3);
  
  // Olhos brilhantes
  fill(20);
  ellipse(x - ursoTamanho/5, y - ursoTamanho/10, 6, 8);
  ellipse(x + ursoTamanho/5, y - ursoTamanho/10, 6, 8);
  fill(255); 
  ellipse(x - ursoTamanho/5 - 1, y - ursoTamanho/10 - 2, 2, 2);
  ellipse(x + ursoTamanho/5 - 1, y - ursoTamanho/10 - 2, 2, 2);
  
  // Nariz e boca
  fill(0);
  ellipse(x, y + ursoTamanho/12, 10, 6);
  stroke(0);
  strokeWeight(2);
  line(x, y + ursoTamanho/8, x, y + ursoTamanho/5);
  
  pop();
}

// Desenha uma maçã brilhante
function desenharFrutaRealista(x, y) {
  push();
  noStroke();
  
  // Sombra da fruta
  fill(0, 0, 0, 30);
  ellipse(x, y + frutaTamanho/2, frutaTamanho + 5, 6);
  
  // Corpo da fruta
  fill(198, 40, 40); 
  ellipse(x - 4, y, frutaTamanho, frutaTamanho);
  ellipse(x + 4, y, frutaTamanho, frutaTamanho);
  
  // Brilho de luz
  fill(255, 235, 235, 180);
  ellipse(x - 5, y - 5, 6, 6);
  
  // Cabinho
  stroke(93, 64, 55);
  strokeWeight(3);
  noFill();
  arc(x + 4, y - frutaTamanho/2, 10, 15, HALF_PI, PI);
  
  // Folhinha
  noStroke();
  fill(139, 195, 74);
  ellipse(x + 6, y - frutaTamanho/1.2, 10, 5);
  
  pop();
}

// Movimento do Urso
function moverJogador() {
  if (keyIsDown(LEFT_ARROW))  ursoX -= ursoVelocidade;
  if (keyIsDown(RIGHT_ARROW)) ursoX += ursoVelocidade;
  if (keyIsDown(UP_ARROW))    ursoY -= ursoVelocidade;
  if (keyIsDown(DOWN_ARROW))  ursoY += ursoVelocidade;
  
  ursoX = constrain(ursoX, ursoTamanho/2, width - ursoTamanho/2);
  ursoY = constrain(ursoY, ursoTamanho/2, height - ursoTamanho/2);
}

// Sorteia uma nova posição para a fruta
function reposicionarFruta() {
  frutaX = random(40, width - 40);
  frutaY = random(40, height - 40);
}

// Verifica se o Urso pegou a fruta
function verificarColisao() {
  let distancia = dist(ursoX, ursoY, frutaX, frutaY);
  if (distancia < (ursoTamanho/2 + frutaTamanho/2)) {
    pontos++;
    reposicionarFruta();
  }
}

// Mostra o placar
function mostrarPlacar() {
  push();
  fill(0, 0, 0, 100);
  rect(15, 15, 160, 45, 10);
  
  textSize(22);
  textStyle(BOLD);
  fill(255, 235, 59); 
  textAlign(LEFT, CENTER);
  text("🍎 Pontos: " + pontos, 30, 38);
  pop();
}