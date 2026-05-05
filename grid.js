class Grid {
  constructor() {
    this.enemies = [];
    this.dir = 1; // 1 = right, -1 = left
    this.baseSpeed = 0.5;
    this.stepTimer = 0;
    this.stepInterval = 60; // frames between moves
    this.shootTimer = 0;
    this.nextShoot = this._randomShootInterval();
    this.animFrame = 0;
    this._init();
  }

  _init() {
    const startX = 80;
    const startY = 80;
    const colStep = CFG.ENEMY_W + CFG.ENEMY_H_GAP;
    const rowStep = CFG.ENEMY_H + CFG.ENEMY_V_GAP;

    for (let row = 0; row < CFG.ENEMY_ROWS; row++) {
      for (let col = 0; col < CFG.ENEMY_COLS; col++) {
        const x = startX + col * colStep;
        const y = startY + row * rowStep;
        this.enemies.push(new Enemy(col, row, x, y));
      }
    }
  }

  _randomShootInterval() {
    return Math.floor(
      Math.random() * (CFG.ENEMY_SHOOT_INTERVAL_MAX - CFG.ENEMY_SHOOT_INTERVAL_MIN) +
      CFG.ENEMY_SHOOT_INTERVAL_MIN
    );
  }

  alive() {
    return this.enemies.filter(e => e.alive);
  }

  _speedMultiplier() {
    const total = CFG.ENEMY_COLS * CFG.ENEMY_ROWS;
    const remaining = this.alive().length;
    // As enemies die, speed increases (min interval = 8 frames)
    return Math.max(8, Math.floor(this.stepInterval * (remaining / total)));
  }

  update(bullets) {
    const living = this.alive();
    if (living.length === 0) return;

    this.stepTimer++;
    const interval = this._speedMultiplier();

    if (this.stepTimer >= interval) {
      this.stepTimer = 0;
      this.animFrame = 1 - this.animFrame;
      living.forEach(e => e.animFrame = this.animFrame);

      // Check if we need to drop
      let drop = false;
      const rightmost = Math.max(...living.map(e => e.x));
      const leftmost = Math.min(...living.map(e => e.x));

      if (this.dir === 1 && rightmost + CFG.ENEMY_W / 2 + 4 >= CFG.WIDTH) {
        drop = true;
      } else if (this.dir === -1 && leftmost - CFG.ENEMY_W / 2 - 4 <= 0) {
        drop = true;
      }

      if (drop) {
        living.forEach(e => e.y += CFG.ENEMY_DROP);
        this.dir *= -1;
      } else {
        const step = 8 * this.dir;
        living.forEach(e => e.x += step);
      }
    }

    // Shooting
    this.shootTimer++;
    if (this.shootTimer >= this.nextShoot) {
      this.shootTimer = 0;
      this.nextShoot = this._randomShootInterval();
      this._shootBullet(bullets);
    }
  }

  _shootBullet(bullets) {
    const living = this.alive();
    if (living.length === 0) return;

    // Pick a random enemy from the bottom of each column
    const cols = {};
    living.forEach(e => {
      if (!cols[e.col] || e.row > cols[e.col].row) {
        cols[e.col] = e;
      }
    });
    const shooters = Object.values(cols);
    const shooter = shooters[Math.floor(Math.random() * shooters.length)];
    bullets.push(new Bullet(shooter.x, shooter.y + shooter.h / 2, CFG.ENEMY_BULLET_SPEED, false));
  }

  draw(p) {
    this.enemies.forEach(e => e.draw(p));
  }

  // Returns true if any enemy has reached the player line
  hasInvaded() {
    return this.alive().some(e => e.y + e.h / 2 >= CFG.HEIGHT - 60);
  }
}
