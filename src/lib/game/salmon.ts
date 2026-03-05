import type { Lane } from "./types";
import { CANVAS_W, CELL } from "./constants";

export function updateSalmon(lanes: Lane[]): void {
  for (const lane of lanes) {
    for (const salmon of lane.salmons) {
      salmon.x += lane.speed;

      const salmonW = salmon.width * CELL;

      // Wrap around
      if (lane.speed > 0 && salmon.x > CANVAS_W) {
        salmon.x = -salmonW;
      } else if (lane.speed < 0 && salmon.x + salmonW < 0) {
        salmon.x = CANVAS_W;
      }
    }
  }
}
