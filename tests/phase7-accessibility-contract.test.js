import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const page = await readFile(
  new URL("../src/routes/+page.svelte", import.meta.url),
  "utf8",
);

test("provides a keyboard skip link and focusable main landmark", () => {
  assert.match(page, /class="skip-link" href="#main-content">Skip to main content/);
  assert.match(page, /<main id="main-content" class="page" tabindex="-1">/);
  assert.match(page, /\.skip-link:focus\s*\{/);
});

test("image upload is named and described for assistive technology", () => {
  assert.match(page, /aria-labelledby="upload-title"/);
  assert.match(page, /aria-describedby="upload-help"/);
  assert.match(page, /type="file"[\s\S]*?aria-label="Choose a PNG, JPG, or WebP image"/);
  assert.match(page, /aria-label="Supported formats and file limit"/);
});

test("image processing exposes progress, status and recoverable errors", () => {
  assert.match(page, /role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(page, /role="progressbar"/);
  assert.match(page, /aria-valuemin="0"/);
  assert.match(page, /aria-valuemax="100"/);
  assert.match(page, /role="alert"/);
  assert.match(page, /onclick={cancelProcessing}/);
});

test("manual background sampling has an accessible keyboard description", () => {
  assert.match(
    page,
    /aria-label="Sample a background colour from the image\. Keyboard activation samples the centre\."/,
  );
  assert.match(page, /class="sampler"/);
});

test("focus indicators and reduced-motion support are present", () => {
  assert.match(page, /:global\(button:focus-visible\)/);
  assert.match(page, /prefers-reduced-motion:\s*reduce/);
});
