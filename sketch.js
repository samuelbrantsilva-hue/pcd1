// QUIZ + JOGO DO RIO LIMPO (P5.JS)
let tela = 0;
let perguntaAtual = 0;
let pontosQuiz = 0;
let perguntas = [
  { pergunta: "Qual material pode ser reciclado?", opcoes: ["Plástico", "Terra", "Pedra"], correta: 0 },
  { pergunta: "O que devemos economizar?", opcoes: ["Água", "Poluição", "Lixo"], correta: 0 },
  { pergunta: "Onde os peixes vivem?", opcoes: ["No rio", "Na rua", "No fogo"], correta: 0 }
];

// -------------------
let peixes = [];
let lixos = [];
let bolhas = [];
let passaros = [];
let pontos = 0;
let peixesPegos = 0;
let jogadorX = 120;
let jogadorY = 220;

// -------------------
function setup() {
  createCanvas(900, 500);
  
  // Mantido: 15 peixes na tela
  for (let i = 0; i < 15; i++) {
    peixes.push({
      x: random(width),
      y: random(280, 430),
      velocidade: random(0.8, 2.5),
      cor: color(random(255), random(255), random(255)),
      removido: false
    });
  }
  
  // AUMENTADO: Agora nascem 18 lixos no rio para coletar
  for (let i = 0; i < 18; i++) {
    criarLixo();
  }
  
  for (let i = 0; i < 12; i++) {
    bolhas.push({ x: random(width), y: random(260, 470), tamanho: random(5, 12), velocidade: random(1, 2) });
  }
  for (let i = 0; i < 3; i++) {
    passaros.push({ x: random(width), y: random(60, 140), velocidade: random(2, 3) });
  }
}

// -------------------
function draw() {
  if (tela === 0) {
    mostrarQuiz();
  } else if (tela === 1) {
    jogoRio();
  } else if (tela === 2) {
    telaFinal(true);
  } else if (tela === 3) {
    telaFinal(false);
  }
}

// ------------------- QUIZ -------------------
function mostrarQuiz() {
  background(180, 230, 255);
  fill(0);
  textAlign(CENTER);
  textSize(30);
  text("QUIZ DA NATUREZA", width / 2, 70);
  
  let p = perguntas[perguntaAtual];
  textSize(24);
  text(p.pergunta, width / 2, 160);
  
  for (let i = 0; i < p.opcoes.length; i++) {
    fill(255);
    rect(250, 220 + i * 80, 400, 50, 10);
    fill(0);
    textSize(20);
    text(p.opcoes[i], width / 2, 252 + i * 80);
  }
}

// -------------------
function mousePressed() {
  if (tela === 0) {
    let p = perguntas[perguntaAtual];
    for (let i = 0; i < p.opcoes.length; i++) {
      let x = 250;
      let y = 220 + i * 80;
      let w = 400;
      let h = 50;
      if (mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h) {
        if (i === p.correta) {
          pontosQuiz++;
        }
        perguntaAtual++;
        if (perguntaAtual >= perguntas.length) {
          tela = 1;
        }
      }
    }
  }
}

// ------------------- JOGO -------------------
function jogoRio() {
  desenharFundo();
  desenharSol();
  desenharGrama();
  desenharRio();
  moverBolhas();
  desenharBolhas();
  moverPeixes();
  desenharPeixes();
  moverPassaros();
  desenharPassaros();
  moverLixos();
  desenharLixos();
  moverJogador();
  desenharJogador();
  verificarColeta();
  desenharInformacoes();
  cursor(ARROW);
}

// ------------------- CENÁRIO -------------------
function desenharFundo() {
  background(135, 206, 235);
}
function desenharSol() {
  fill(255, 204, 0);
  noStroke();
  circle(100, 80, 80);
}
function desenharGrama() {
  fill(60, 180, 75);
  rect(0, 180, width, 320);
}
function desenharRio() {
  fill(30, 144, 255);
  rect(0, 240, width, 200);
}

// ------------------- JOGADOR -------------------
function desenharJogador() {
  fill(139, 69, 19);
  noStroke();
  arc(jogadorX, jogadorY + 60, 120, 50, 0, PI);
  fill(255, 220, 180);
  circle(jogadorX, jogadorY, 35);
  fill(255, 0, 0);
  rect(jogadorX - 12, jogadorY + 18, 24, 50);
  stroke(0);
  strokeWeight(3);
  line(jogadorX - 5, jogadorY + 68, jogadorX - 10, jogadorY + 95);
  line(jogadorX + 5, jogadorY + 68, jogadorX + 10, jogadorY + 95);
  stroke(120, 70, 20);
  strokeWeight(5);
  line(jogadorX + 10, jogadorY + 35, jogadorX + 70, jogadorY - 10);
  stroke(255);
  strokeWeight(2);
  line(jogadorX + 70, jogadorY - 10, mouseX, mouseY);
  noStroke();
}

function moverJogador() {
  if (keyIsDown(LEFT_ARROW)) jogadorX -= 4;
  if (keyIsDown(RIGHT_ARROW)) jogadorX += 4;
  jogadorX = constrain(jogadorX, 40, width - 40);
}

// ------------------- LIXO -------------------
function criarLixo() {
  lixos.push({ x: random(width), y: random(260, 420), tamanho: random(20, 30), removido: false });
}

function moverLixos() {
  for (let l of lixos) {
    if (!l.removido) {
      l.x -= 0.5;
      if (l.x < -40) l.x = width + 20;
    }
  }
}

// Corrigido: desenho correto dos lixos com emojis
function desenharLixos() {
  for (let l of lixos) {
    if (!l.removido) {
      fill(120);
      rect(l.x, l.y, l.tamanho, l.tamanho, 5);
      textSize(16);
      text("🗑", l.x + 12, l.y + 20);
    }
  }
}

// ------------------- VERIFICAR LOGICA DE PESCA -------------------
function verificarColeta() {
  for (let l of lixos) {
    if (!l.removido) {
      let d = dist(mouseX, mouseY, l.x, l.y);
      if (mouseIsPressed && d < 35) {
        l.removido = true;
        pontos++;
      }
    }
  }

  for (let p of peixes) {
    if (!p.removido) {
      let d = dist(mouseX, mouseY, p.x, p.y);
      if (mouseIsPressed && d < 25) {
        p.removido = true;
        peixesPegos++;
        if (peixesPegos >= 3) {
          tela = 3;
        }
      }
    }
  }

  let terminou = true;
  for (let l of lixos) {
    if (!l.removido) terminou = false;
  }
  if (terminou && peixesPegos < 3) {
    tela = 2;
  }
}

// ------------------- PEIXES -------------------
function desenharPeixes() {
  for (let p of peixes) {
    if (!p.removido) {
      fill(p.cor);
      ellipse(p.x, p.y, 40, 20);
      triangle(p.x - 20, p.y, p.x - 35, p.y - 10, p.x - 35, p.y + 10);
      fill(0);
      circle(p.x + 10, p.y - 3, 4);
    }
  }
}

function moverPeixes() {
  for (let p of peixes) {
    if (!p.removido) {
      p.x += p.velocidade;
      if (p.x > width + 40) {
        p.x = -40;
        p.y = random(280, 430);
      }
    }
  }
}

// ------------------- BOLHAS -------------------
function desenharBolhas() {
  noFill();
  stroke(255);
  for (let b of bolhas) circle(b.x, b.y, b.tamanho);
  noStroke();
}

function moverBolhas() {
  for (let b of bolhas) {
    b.y -= b.velocidade;
    if (b.y < 240) {
      b.y = 470;
      b.x = random(width);
    }
  }
}

// ------------------- PASSAROS -------------------
// Corrigido: 'makeWeight' alterado para o comando correto 'strokeWeight'
function desenharPassaros() {
  stroke(0);
  strokeWeight(2); 
  for (let p of passaros) {
    arc(p.x, p.y, 20, 10, PI, TWO_PI);
    arc(p.x + 20, p.y, 20, 10, PI, TWO_PI);
  }
  noStroke();
}

function moverPassaros() {
  for (let p of passaros) {
    p.x += p.velocidade;
    if (p.x > width + 40) p.x = -40;
  }
}

// ------------------- INFO -------------------
function desenharInformacoes() {
  fill(0);
  textAlign(CENTER);
  textSize(24);
  text("Use o mouse para pescar os lixos!", width / 2, 40);
  fill(0, 120, 0);
  textSize(20);
  text("Acertos no Quiz: " + pontosQuiz, width / 2, 75);
  text("Lixos removidos: " + pontos, width / 2, 105);
  
  fill(200, 0, 0);
  text("Peixes acidentais: " + peixesPegos + "/3", width / 2, 135);
}

// ------------------- TELA FINAL -------------------
function telaFinal(ganhou) {
  if (ganhou) {
    background(100, 220, 120);
    fill(255);
    textSize(50);
    text("🎉 FIM DE JOGO 🎉", width / 2, 140);
    fill(0);
    textSize(28);
    text("Você limpou o rio com sucesso!", width / 2, 220);
  } else {
    background(220, 100, 100);
    fill(255);
    textSize(50);
    text("❌ GAME OVER ❌", width / 2, 140);
    fill(0);
    textSize(28);
    text("Você pescou 3 peixes e machucou a fauna!", width / 2, 220);
  }
  
  fill(0);
  textSize(24);
  text("Acertos no Quiz: " + pontosQuiz, width / 2, 280);
  text("Lixos removidos: " + pontos, width / 2, 320);
  textSize(22);
  text(ganhou ? "Obrigado por ajudar a natureza! 🌳🐟" : "Tente novamente sem ferir os peixes! 🐠", width / 2, 400);
}
