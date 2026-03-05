import type { GameState } from "./types";
import { CELL, COLS, ROWS } from "./constants";

export function processInput(state: GameState): void {
  const dir = state.inputQueue.shift();
  if (!dir) return;

  const p = state.player;
  switch (dir) {
    case "up":
      if (p.row > 0) {
        p.row--;
        p.col = Math.round(p.x / CELL); // snap col to nearest cell
      }
      break;
    case "down":
      if (p.row < ROWS - 1) {
        p.row++;
        p.col = Math.round(p.x / CELL);
      }
      break;
    case "left":
      if (p.col > 0) {
        p.col--;
        p.x = p.col * CELL;
      }
      break;
    case "right":
      if (p.col < COLS - 1) {
        p.col++;
        p.x = p.col * CELL;
      }
      break;
  }

  p.y = p.row * CELL;
  if (dir === "up" || dir === "down") {
    p.x = p.col * CELL;
  }
}

export function applyDrift(state: GameState, drift: number): void {
  const p = state.player;
  p.x += drift;
  p.col = Math.round(p.x / CELL);
}
