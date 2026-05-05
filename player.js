class Player {
  constructor(p) {
    this.x = CFG.WIDTH / 2;
    this.y = CFG.HEIGHT - 48;
    this.w = 40;
    this.h = 24;
    this.speed = CFG.PLAYER_SPEED;
    this.canShoot = true;
    this.shootCooldown = 0;
  }

  update(p, bullets) {
    // Movement
    if (p.keyIsDown(p.LEFT_ARROW) || p.keyIsDown(65)) { // A
      this.x = Math.max(this.w / 2, this.x - this.speed);
    }
    if (p.keyIsDown(p.RIGHT_ARROW) || p.keyIsDown(68)) { // D
      this.x = Math.min(CFG.WIDTH - this.w / 2, this.x + this.speed);
    }

    // Shoot cooldown
    if (this.shootCooldown > 0) {
      this.shootCooldown--;
    }
  }

  shoot(bullets) {
    if (this.shootCooldown <= 0) {
      bullets.push(new Bullet(this.x, this.y - this.h / 2, -CFG.PLAYER_BULLET_SPEED, true));
      this.shootCooldown = 20;
    }
  }

  draw(p) {
    p.noStroke();
    p.fill(CFG.COLORS.PLAYER);
    // Body
    p.rect(this.x - this.w / 2, this.y - this.h / 2 + 8, this.w, this.h - 8);
    // Cannon
    p.rect(this.x - 3, this.y - this.h / 2, 6, 12);
    // Legs
    p.rect(this.x - this.w / 2, this.y + this.h / 2 - 4, 10, 4);
    p.rect(this.x + this.w / 2 - 10, this.y + this.h / 2 - 4, 10, 4);
  }
}
