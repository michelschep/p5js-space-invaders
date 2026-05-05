const STATE = { START: 'START', PLAYING: 'PLAYING', GAME_OVER: 'GAME_OVER' };

let gameState, player, grid, bullets, score, lives, highScore;

function setup() {
  createCanvas(CFG.WIDTH, CFG.HEIGHT);
  textFont('monospace');
  highScore = parseInt(localStorage.getItem(CFG.HIGH_SCORE_KEY)) || 0;
  gameState = STATE.START;
}

function draw() {
  background(CFG.COLORS.BG);

  if (gameState === STATE.START) {
    drawStart();
  } else if (gameState === STATE.PLAYING) {
    updatePlaying();
    drawPlaying();
  } else if (gameState === STATE.GAME_OVER) {
    drawGameOver();
  }
}

// ── START ────────────────────────────────────────────────
function drawStart() {
  fill(CFG.COLORS.PLAYER);
  textAlign(CENTER, CENTER);
  textSize(48);
  text('VITAS INVADERS', CFG.WIDTH / 2, CFG.HEIGHT / 2 - 80);

  textSize(16);
  fill(CFG.COLORS.HUD_DIM);
  text('← → or A D  to move', CFG.WIDTH / 2, CFG.HEIGHT / 2);
  text('SPACE to shoot', CFG.WIDTH / 2, CFG.HEIGHT / 2 + 28);

  fill(CFG.COLORS.ACCENT);
  textSize(20);
  text('PRESS SPACE TO START', CFG.WIDTH / 2, CFG.HEIGHT / 2 + 80);

  fill(CFG.COLORS.HUD_TEXT);
  textSize(16);
  text('HIGH SCORE: ' + highScore, CFG.WIDTH / 2, CFG.HEIGHT / 2 + 120);

  fill(CFG.COLORS.HUD_DIM);
  textSize(11);
  text('vitas.nl', CFG.WIDTH / 2, CFG.HEIGHT - 20);
}

// ── PLAYING ──────────────────────────────────────────────
function initGame() {
  player = new Player();
  grid = new Grid();
  bullets = [];
  score = 0;
  lives = CFG.LIVES;
}

function updatePlaying() {
  player.update(this, bullets);
  grid.update(bullets);

  bullets.forEach(b => b.update());

  // Player bullets hit enemies
  bullets.forEach(b => {
    if (!b.fromPlayer || !b.alive) return;
    grid.enemies.forEach(e => {
      if (e.alive && b.hits(e)) {
        e.alive = false;
        b.alive = false;
        score += e.points;
      }
    });
  });

  // Enemy bullets hit player
  bullets.forEach(b => {
    if (b.fromPlayer || !b.alive) return;
    if (b.hits(player)) {
      b.alive = false;
      lives--;
      if (lives <= 0) endGame();
    }
  });

  // Enemies reached the bottom
  if (grid.hasInvaded()) {
    endGame();
  }

  // All enemies defeated — player wins (treat as game over with win)
  if (grid.alive().length === 0) {
    endGame();
  }

  // Remove dead bullets
  bullets = bullets.filter(b => b.alive);
}

function drawPlaying() {
  player.draw(this);
  grid.draw(this);
  bullets.forEach(b => b.draw(this));
  drawHUD();
}

function drawHUD() {
  // Score
  fill(CFG.COLORS.HUD_TEXT);
  noStroke();
  textAlign(LEFT, TOP);
  textSize(14);
  text('SCORE: ' + score, 10, 10);

  // High score
  textAlign(CENTER, TOP);
  text('BEST: ' + highScore, CFG.WIDTH / 2, 10);

  // Lives
  textAlign(RIGHT, TOP);
  text('LIVES: ' + '♥ '.repeat(lives).trim(), CFG.WIDTH - 10, 10);

  // Divider
  stroke(CFG.COLORS.DIVIDER);
  line(0, 32, CFG.WIDTH, 32);
}

// ── GAME OVER ────────────────────────────────────────────
function endGame() {
  if (score > highScore) {
    highScore = score;
    localStorage.setItem(CFG.HIGH_SCORE_KEY, highScore);
  }
  gameState = STATE.GAME_OVER;
}

function drawGameOver() {
  // Still draw the frozen game in the background
  player.draw(this);
  grid.draw(this);
  bullets.forEach(b => b.draw(this));
  drawHUD();

  // Overlay
  fill(0, 0, 0, 160);
  rect(0, 0, CFG.WIDTH, CFG.HEIGHT);

  textAlign(CENTER, CENTER);
  fill(CFG.COLORS.PLAYER);
  textSize(48);
  text('GAME OVER', CFG.WIDTH / 2, CFG.HEIGHT / 2 - 60);

  fill(CFG.COLORS.HUD_TEXT);
  textSize(22);
  text('SCORE: ' + score, CFG.WIDTH / 2, CFG.HEIGHT / 2);

  if (score >= highScore) {
    fill(CFG.COLORS.ACCENT);
    textSize(18);
    text('★ NEW HIGH SCORE! ★', CFG.WIDTH / 2, CFG.HEIGHT / 2 + 36);
  } else {
    fill(CFG.COLORS.HUD_DIM);
    textSize(16);
    text('HIGH SCORE: ' + highScore, CFG.WIDTH / 2, CFG.HEIGHT / 2 + 36);
  }

  fill(CFG.COLORS.ACCENT);
  textSize(20);
  text('PRESS SPACE TO PLAY AGAIN', CFG.WIDTH / 2, CFG.HEIGHT / 2 + 90);
}

// ── INPUT ────────────────────────────────────────────────
function keyPressed() {
  if (key === ' ') {
    if (gameState === STATE.START) {
      initGame();
      gameState = STATE.PLAYING;
    } else if (gameState === STATE.PLAYING) {
      player.shoot(bullets);
    } else if (gameState === STATE.GAME_OVER) {
      gameState = STATE.START;
    }
  }
}
