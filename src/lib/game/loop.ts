import type { GameState } from "./types";
import { updateSalmon } from "./salmon";
import { processInput, applyDrift } from "./player";
import { checkCollisions } from "./collision";
import { render } from "./renderer";
import { resetPlayer, generateLanes } from "./state";
import { DEATH_DURATION } from "./constants";

export function startGameLoop(
  ctx: CanvasRenderingContext2D,
  state: GameState
): () => void {
  let rafId = 0;
  let lastTime = 0;

  function tick(timestamp: number) {
    const dt = lastTime ? timestamp - lastTime : 16;
    lastTime = timestamp;

    if (state.phase === "playing") {
      // 1. Process one queued input
      processInput(state);

      // 2. Move salmon
      updateSalmon(state.lanes);

      // 3. Check collisions
      const result = checkCollisions(state);

      if (result.drift) {
        applyDrift(state, result.drift);
      }

      if (result.scored) {
        state.score++;
        state.level++;
        state.lanes = generateLanes(state.level);
        resetPlayer(state);
      } else if (result.drowned) {
        state.phase = "dying";
        state.deathTimer = DEATH_DURATION;
      }
    } else if (state.phase === "dying") {
      state.deathTimer -= dt;
      if (state.deathTimer <= 0) {
        state.lives--;
        if (state.lives <= 0) {
          state.phase = "gameover";
        } else {
          resetPlayer(state);
          state.inputQueue = [];
          state.phase = "playing";
        }
      }
    }

    // Render every frame regardless of phase
    render(ctx, state);

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return () => cancelAnimationFrame(rafId);
}
