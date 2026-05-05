class Enemy {
  constructor(col, row, x, y) {
    this.col = col;
    this.row = row;
    this.x = x;
    this.y = y;
    this.w = CFG.ENEMY_W;
    this.h = CFG.ENEMY_H;
    this.alive = true;
    this.points = CFG.ROW_POINTS[row];
    this.animFrame = 0;
  }

  draw(p) {
    if (!this.alive) return;
    p.noStroke();

    if (this.row === 0) {
      // Top row: sharp angular shape (30 pts)
      p.fill(CFG.COLORS.ENEMY_TOP);
      this._drawTop(p);
    } else if (this.row <= 2) {
      // Middle rows: crab shape (20 pts)
      p.fill(CFG.COLORS.ENEMY_MID);
      this._drawMiddle(p);
    } else {
      // Bottom rows: squid shape (10 pts)
      p.fill(CFG.COLORS.ENEMY_BOT);
      this._drawBottom(p);
    }
  }

  _drawTop(p) {
    const x = this.x, y = this.y;
    const f = this.animFrame;
    // Body
    p.rect(x - 8, y - 8, 16, 14);
    // Head spike
    p.rect(x - 2, y - 14, 4, 6);
    // Arms alternate
    p.rect(x - 16, y - 4 + (f * 4), 8, 4);
    p.rect(x + 8, y - 4 + (f * 4), 8, 4);
    // Feet
    p.rect(x - 12, y + 6, 6, 4);
    p.rect(x + 6, y + 6, 6, 4);
  }

  _drawMiddle(p) {
    const x = this.x, y = this.y;
    const f = this.animFrame;
    // Body
    p.rect(x - 10, y - 6, 20, 12);
    // Eyes
    p.fill(CFG.COLORS.EYES);
    p.rect(x - 6, y - 4, 4, 4);
    p.rect(x + 2, y - 4, 4, 4);
    p.fill(CFG.COLORS.ENEMY_MID);
    // Claws alternate
    p.rect(x - 18, y - 2 + (f * 4), 8, 4);
    p.rect(x + 10, y - 2 + (f * 4), 8, 4);
    // Legs
    p.rect(x - 8, y + 6, 4, 4);
    p.rect(x + 4, y + 6, 4, 4);
  }

  _drawBottom(p) {
    const x = this.x, y = this.y;
    const f = this.animFrame;
    // Body
    p.rect(x - 8, y - 8, 16, 16);
    // Tentacles alternate
    p.rect(x - 14, y + 4 + (f * 4), 6, 4);
    p.rect(x - 4, y + 4 - (f * 4), 4, 4);
    p.rect(x + 4, y + 4 + (f * 4), 4, 4);
    p.rect(x + 8, y + 4 - (f * 4), 6, 4);
  }
}
