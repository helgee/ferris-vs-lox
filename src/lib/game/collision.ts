import type { GameState, Lane } from "./types";
import {
  CELL,
  CANVAS_W,
  WATER_ROW_START,
  WATER_ROW_END,
  GOAL_ROW,
} from "./constants";

/** Returns the lane speed if player is on a salmon, null if in water */
function checkWaterLane(
  playerX: number,
  row: number,
  lanes: Lane[]
): { onSalmon: boolean; drift: number } {
  const lane = lanes.find((l) => l.row === row);
  if (!lane) return { onSalmon: false, drift: 0 };

  const pLeft = playerX + 4; // slight inset for forgiving collision
  const pRight = playerX + CELL - 4;

  for (const salmon of lane.salmons) {
    const sLeft = salmon.x;
    const sRight = salmon.x + salmon.width * CELL;

    if (pRight > sLeft && pLeft < sRight) {
      return { onSalmon: true, drift: lane.speed };
    }
  }

  return { onSalmon: false, drift: 0 };
}

export interface CollisionResult {
  drowned: boolean;
  scored: boolean;
  drift: number;
}

export function checkCollisions(state: GameState): CollisionResult {
  const { player, lanes } = state;
  const row = player.row;

  // On shore — safe
  if (row < WATER_ROW_START || row > WATER_ROW_END) {
    return {
      drowned: false,
      scored: row === GOAL_ROW,
      drift: 0,
    };
  }

  // In water zone — check salmon
  const { onSalmon, drift } = checkWaterLane(player.x, row, lanes);

  // Drifted off screen = drowned
  if (onSalmon && (player.x < -CELL || player.x > CANVAS_W)) {
    return { drowned: true, scored: false, drift: 0 };
  }

  return {
    drowned: !onSalmon,
    scored: false,
    drift: onSalmon ? drift : 0,
  };
}
