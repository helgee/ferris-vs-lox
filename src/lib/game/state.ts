import type { GameState, Lane, Salmon } from "./types";
import {
  COLS,
  CANVAS_W,
  CELL,
  START_ROW,
  START_COL,
  WATER_ROW_START,
  WATER_ROW_END,
  INITIAL_LIVES,
  BASE_SPEED,
  SPEED_INCREMENT,
  MIN_GAP,
} from "./constants";

function generateLane(row: number, level: number): Lane {
  const speedMag = BASE_SPEED + (level - 1) * SPEED_INCREMENT;
  // Alternate direction per row
  const direction = row % 2 === 0 ? 1 : -1;
  const speed = speedMag * direction * (0.8 + Math.random() * 0.4);

  const salmons: Salmon[] = [];
  let cursor = Math.floor(Math.random() * 3); // starting offset in cells

  while (cursor < COLS + 4) {
    const width = 1 + Math.floor(Math.random() * 3); // 1–3 cells wide
    salmons.push({
      x: cursor * CELL,
      row,
      width,
    });
    cursor += width + MIN_GAP + Math.floor(Math.random() * 2);
  }

  return { row, speed, salmons };
}

export function generateLanes(level: number): Lane[] {
  const lanes: Lane[] = [];
  for (let row = WATER_ROW_START; row <= WATER_ROW_END; row++) {
    lanes.push(generateLane(row, level));
  }
  return lanes;
}

export function createInitialState(): GameState {
  return {
    phase: "title",
    player: {
      x: START_COL * CELL,
      y: START_ROW * CELL,
      row: START_ROW,
      col: START_COL,
    },
    lanes: generateLanes(1),
    lives: INITIAL_LIVES,
    score: 0,
    level: 1,
    deathTimer: 0,
    inputQueue: [],
  };
}

export function resetPlayer(state: GameState): void {
  state.player.row = START_ROW;
  state.player.col = START_COL;
  state.player.x = START_COL * CELL;
  state.player.y = START_ROW * CELL;
}
