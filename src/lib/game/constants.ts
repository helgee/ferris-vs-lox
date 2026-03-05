export const CANVAS_W = 480;
export const CANVAS_H = 528; // 11 rows × 48
export const CELL = 48;
export const COLS = CANVAS_W / CELL; // 10
export const ROWS = 11; // 0 = goal shore, 1–9 = water, 10 = start shore

export const START_ROW = 10;
export const START_COL = Math.floor(COLS / 2); // 5
export const GOAL_ROW = 0;

export const WATER_ROW_START = 1;
export const WATER_ROW_END = 9;

export const INITIAL_LIVES = 3;
export const DEATH_DURATION = 800; // ms

// Colors
export const COLOR_WATER = "#2266aa";
export const COLOR_SHORE = "#55aa44";
export const COLOR_BG = "#1a1a2e";

// Salmon generation tuning per level
export const BASE_SPEED = 1.0; // px/frame at level 1
export const SPEED_INCREMENT = 0.3; // added per level
export const MIN_GAP = 2; // minimum gap between salmon in cells
