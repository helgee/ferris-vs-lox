import type { GameState } from "./types";
import {
  CANVAS_W,
  CANVAS_H,
  CELL,
  COLS,
  ROWS,
  WATER_ROW_START,
  WATER_ROW_END,
  COLOR_WATER,
  COLOR_SHORE,
  GOAL_ROW,
  START_ROW,
} from "./constants";

export function render(ctx: CanvasRenderingContext2D, state: GameState): void {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

  drawBackground(ctx);
  drawSalmon(ctx, state);
  drawPlayer(ctx, state);
  drawHUD(ctx, state);
}

function drawBackground(ctx: CanvasRenderingContext2D): void {
  // Water
  ctx.fillStyle = COLOR_WATER;
  ctx.fillRect(
    0,
    WATER_ROW_START * CELL,
    CANVAS_W,
    (WATER_ROW_END - WATER_ROW_START + 1) * CELL
  );

  // Goal shore (row 0)
  ctx.fillStyle = COLOR_SHORE;
  ctx.fillRect(0, GOAL_ROW * CELL, CANVAS_W, CELL);

  // Start shore (row 10)
  ctx.fillRect(0, START_ROW * CELL, CANVAS_W, CELL);
}

function drawSalmon(
  ctx: CanvasRenderingContext2D,
  state: GameState
): void {
  ctx.font = `${CELL - 8}px serif`;
  ctx.textBaseline = "middle";

  for (const lane of state.lanes) {
    for (const salmon of lane.salmons) {
      const y = salmon.row * CELL;
      const w = salmon.width * CELL;

      // Draw salmon body (log-like platform)
      ctx.fillStyle = "#cc8844";
      ctx.beginPath();
      ctx.roundRect(salmon.x + 2, y + 6, w - 4, CELL - 12, 8);
      ctx.fill();

      // Draw fish emoji on each cell of the salmon
      for (let i = 0; i < salmon.width; i++) {
        const flip = lane.speed < 0;
        ctx.save();
        const emojiX = salmon.x + i * CELL + CELL / 2;
        const emojiY = y + CELL / 2;
        if (flip) {
          ctx.scale(-1, 1);
          ctx.fillText("🐟", -emojiX, emojiY);
        } else {
          ctx.fillText("🐟", emojiX - CELL / 2 + 4, emojiY);
        }
        ctx.restore();
      }
    }
  }
}

function drawPlayer(
  ctx: CanvasRenderingContext2D,
  state: GameState
): void {
  if (state.phase === "dying") {
    // Flash effect
    if (Math.floor(state.deathTimer / 100) % 2 === 0) return;
  }

  const { x, y } = state.player;
  ctx.font = `${CELL - 4}px serif`;
  ctx.textBaseline = "middle";
  ctx.fillText("🦀", x + 2, y + CELL / 2);
}

function drawHUD(ctx: CanvasRenderingContext2D, state: GameState): void {
  if (state.phase === "title" || state.phase === "gameover") return;

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 16px system-ui, sans-serif";
  ctx.textBaseline = "top";

  // Lives
  const livesText = "❤️".repeat(state.lives);
  ctx.fillText(livesText, 8, CANVAS_H - 28);

  // Score
  ctx.textAlign = "right";
  ctx.fillText(`Score: ${state.score}`, CANVAS_W - 8, CANVAS_H - 28);
  ctx.textAlign = "left";

  // Level
  ctx.textAlign = "center";
  ctx.fillText(`Level ${state.level}`, CANVAS_W / 2, CANVAS_H - 28);
  ctx.textAlign = "left";
}
