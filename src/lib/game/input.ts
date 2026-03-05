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

export function queueDirection(state: GameState, dir: Direction): void {
  if (state.phase === "playing" && state.inputQueue.length < 3) {
    state.inputQueue.push(dir);
  }
}

export function createInputHandler(state: GameState): () => void {
  function onKeyDown(e: KeyboardEvent) {
    const dir = KEY_MAP[e.key];
    if (dir) {
      e.preventDefault();
      queueDirection(state, dir);
    }
  }

  window.addEventListener("keydown", onKeyDown);

  return () => window.removeEventListener("keydown", onKeyDown);
}
