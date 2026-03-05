<script lang="ts">
  import { onMount } from "svelte";
  import { CANVAS_W, CANVAS_H } from "./game/constants";
  import { createInitialState, resetPlayer, generateLanes } from "./game/state";
  import { createInputHandler } from "./game/input";
  import { startGameLoop } from "./game/loop";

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
</style>
