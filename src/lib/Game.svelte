<script lang="ts">
  import { onMount } from "svelte";
  import { CANVAS_W, CANVAS_H } from "./game/constants";
  import { createInitialState, resetPlayer, generateLanes } from "./game/state";
  import { createInputHandler, queueDirection } from "./game/input";
  import { startGameLoop } from "./game/loop";
  import type { Direction } from "./game/types";

  let canvas: HTMLCanvasElement;
  let state = createInitialState();
  let stopLoop: (() => void) | null = null;
  let cleanupInput: (() => void) | null = null;

  // Reactive phase for overlays
  let phase = $derived(state.phase);

  function startGame() {
    state.phase = "playing";
    state.lives = 3;
    state.score = 0;
    state.level = 1;
    state.lanes = generateLanes(1);
    state.inputQueue = [];
    resetPlayer(state);
  }

  function restart() {
    startGame();
  }

  function tap(dir: Direction) {
    queueDirection(state, dir);
  }

  onMount(() => {
    const ctx = canvas.getContext("2d")!;
    cleanupInput = createInputHandler(state);
    stopLoop = startGameLoop(ctx, state);

    // Poll phase for reactivity (state is a plain object, not reactive)
    const poll = setInterval(() => {
      phase = state.phase;
    }, 50);

    return () => {
      stopLoop?.();
      cleanupInput?.();
      clearInterval(poll);
    };
  });
</script>

<div class="game-container">
  <canvas
    bind:this={canvas}
    width={CANVAS_W}
    height={CANVAS_H}
  ></canvas>

  {#if phase === "title"}
    <div class="overlay">
      <h1>🦀 Ferris vs Lox 🐟</h1>
      <p>Help Ferris cross the stream!</p>
      <button onclick={startGame}>Start Game</button>
      <p class="controls">Arrow keys or WASD to move</p>
    </div>
  {/if}

  {#if phase === "gameover"}
    <div class="overlay">
      <h1>Game Over</h1>
      <p class="final-score">Score: {state.score}</p>
      <p class="final-score">Level: {state.level}</p>
      <button onclick={restart}>Play Again</button>
    </div>
  {/if}

  <div class="dpad">
    <button class="dpad-btn up" ontouchstart={(e) => { e.preventDefault(); tap("up"); }} onclick={() => tap("up")}>&#9650;</button>
    <div class="dpad-mid">
      <button class="dpad-btn left" ontouchstart={(e) => { e.preventDefault(); tap("left"); }} onclick={() => tap("left")}>&#9664;</button>
      <button class="dpad-btn right" ontouchstart={(e) => { e.preventDefault(); tap("right"); }} onclick={() => tap("right")}>&#9654;</button>
    </div>
    <button class="dpad-btn down" ontouchstart={(e) => { e.preventDefault(); tap("down"); }} onclick={() => tap("down")}>&#9660;</button>
  </div>
</div>

<style>
  .game-container {
    position: relative;
    display: inline-block;
  }

  canvas {
    display: block;
    border: 2px solid #444;
    border-radius: 4px;
  }

  .overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.8);
    color: white;
    gap: 12px;
    border-radius: 4px;
  }

  .overlay h1 {
    font-size: 2em;
    margin: 0;
  }

  .overlay p {
    margin: 0;
    font-size: 1.1em;
  }

  .overlay button {
    font-size: 1.2em;
    padding: 0.6em 2em;
    background: #ff6622;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    margin-top: 8px;
  }

  .overlay button:hover {
    background: #ff8844;
  }

  .controls {
    font-size: 0.9em !important;
    color: #aaa;
    margin-top: 8px !important;
  }

  .final-score {
    font-size: 1.4em !important;
    font-weight: bold;
  }

  .dpad {
    display: none;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    margin-top: 16px;
  }

  .dpad-mid {
    display: flex;
    gap: 4px;
  }

  .dpad-btn {
    width: 64px;
    height: 64px;
    font-size: 24px;
    border: none;
    border-radius: 12px;
    background: #333;
    color: #ddd;
    cursor: pointer;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
  }

  .dpad-btn:active {
    background: #555;
  }

  .left {
    margin-right: 60px;
  }

  @media (pointer: coarse) {
    .dpad {
      display: flex;
    }
  }
</style>
