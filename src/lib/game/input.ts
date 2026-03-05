import type { Direction, GameState } from "./types";

const KEY_MAP: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  s: "down",
  a: "left",
  d: "right",
};

export function createInputHandler(state: GameState): () => void {
  function onKeyDown(e: KeyboardEvent) {
    const dir = KEY_MAP[e.key];
    if (dir && state.phase === "playing") {
      e.preventDefault();
      // Only queue if queue is small to prevent input buildup
      if (state.inputQueue.length < 3) {
        state.inputQueue.push(dir);
      }
    }
  }

  window.addEventListener("keydown", onKeyDown);

  // Return cleanup function
  return () => window.removeEventListener("keydown", onKeyDown);
}
