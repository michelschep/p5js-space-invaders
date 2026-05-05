// Game constants
const CFG = {
  WIDTH: 800,
  HEIGHT: 600,
  PLAYER_SPEED: 4,
  PLAYER_BULLET_SPEED: 8,
  ENEMY_BULLET_SPEED: 4,
  ENEMY_COLS: 11,
  ENEMY_ROWS: 5,
  ENEMY_W: 36,
  ENEMY_H: 24,
  ENEMY_H_GAP: 16,
  ENEMY_V_GAP: 12,
  ENEMY_DROP: 16,
  ENEMY_SHOOT_INTERVAL_MIN: 60,   // frames
  ENEMY_SHOOT_INTERVAL_MAX: 120,
  LIVES: 3,
  // Points per row (row 0 = top)
  ROW_POINTS: [30, 30, 20, 20, 10],
  HIGH_SCORE_KEY: 'spaceInvaders_highScore',

  // Vitas brand palette
  COLORS: {
    BG:            '#032D5A',  // Vitas Blue
    PLAYER:        '#D2460F',  // Vitas Orange
    BULLET_PLAYER: '#D2460F',  // Vitas Orange
    BULLET_ENEMY:  '#FFFFFF',
    ENEMY_TOP:     '#FFFFFF',  // row 0  (30 pts)
    ENEMY_MID:     '#AABBCC',  // rows 1-2 (20 pts)
    ENEMY_BOT:     '#667788',  // rows 3-4 (10 pts)
    HUD_TEXT:      '#FFFFFF',
    HUD_DIM:       '#AABBCC',
    ACCENT:        '#FF8C5A',  // light orange for highlights
    DIVIDER:       '#1C3E6E',
    EYES:          '#000000',  // enemy eye colour
  },
};
