class Bullet {
  constructor(x, y, speed, fromPlayer) {
    this.x = x;
    this.y = y;
    this.speed = speed; // negative = up, positive = down
    this.fromPlayer = fromPlayer;
    this.w = 3;
    this.h = 10;
    this.alive = true;
  }

  update() {
    this.y += this.speed;
    if (this.y < 0 || this.y > CFG.HEIGHT) {
      this.alive = false;
    }
  }

  draw(p) {
    p.noStroke();
    p.fill(this.fromPlayer ? CFG.COLORS.BULLET_PLAYER : CFG.COLORS.BULLET_ENEMY);
    p.rect(this.x - this.w / 2, this.y, this.w, this.h);
  }

  hits(entity) {
    return (
      this.x > entity.x - entity.w / 2 &&
      this.x < entity.x + entity.w / 2 &&
      this.y > entity.y - entity.h / 2 &&
      this.y < entity.y + entity.h / 2
    );
  }
}
