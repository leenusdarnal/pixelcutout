/**
 * Build a structured-clone-safe message for the image worker.
 * Svelte $state objects are reactive proxies and cannot be passed directly
 * through Worker.postMessage; copy the RGB channels into a plain object.
 *
 * @param {{ r: number, g: number, b: number }} color
 * @param {number} tolerance
 */
export function createManualRemovalMessage(color, tolerance) {
  return {
    type: 'process-manual',
    color: {
      r: color.r,
      g: color.g,
      b: color.b
    },
    tolerance
  };
}
