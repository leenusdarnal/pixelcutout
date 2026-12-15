import test from 'node:test';
import assert from 'node:assert/strict';
import { createManualRemovalMessage } from './manual-message.js';

test('copies reactive RGB state into a structured-clone-safe worker message', () => {
  const reactiveColor = new Proxy({ r: 255, g: 255, b: 255 }, {});
  const message = createManualRemovalMessage(reactiveColor, 48);

  assert.equal(message.type, 'process-manual');
  assert.deepEqual(message.color, { r: 255, g: 255, b: 255 });
  assert.notEqual(message.color, reactiveColor);
  assert.equal(message.tolerance, 48);
  assert.doesNotThrow(() => structuredClone(message));
});

test('does not mutate the selected color while building a worker message', () => {
  const color = { r: 12, g: 34, b: 56 };
  const before = { ...color };

  const message = createManualRemovalMessage(color, 72);

  assert.deepEqual(color, before);
  assert.deepEqual(message.color, before);
  assert.notEqual(message.color, color);
});
