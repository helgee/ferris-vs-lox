export type Phase = "title" | "playing" | "dying" | "gameover";

export interface Player {
  x: number; // pixel position
  y: number;
  row: number;
  col: number;
}

export interface Salmon {
  x: number; // pixel position (fractional, for smooth scrolling)
  row: number;
  width: number; // in cells (1, 2, or 3)
}

export interface Lane {
  row: number;
  speed: number; // pixels per frame (negative = left)
  salmons: Salmon[];
}

export interface GameState {
  phase: Phase;
  player: Player;
  lanes: Lane[];
  lives: number;
  score: number;
  level: number;
  deathTimer: number; // countdown in ms, 0 when not dying
  inputQueue: Direction[];
}

export type Direction = "up" | "down" | "left" | "right";
