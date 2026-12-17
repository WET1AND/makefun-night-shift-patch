// Revision after render check: thumbnail legibility confirmed, kept.
// Second revision: byte guard re-checked against the 1 MiB gate.
// Entry: retro-futuristic mission patch, one square image.
// Brief: high-contrast patch for an autonomous night-shift AI
// operator, judged on clarity, composition, legibility, style.
// Design: round embroidered patch, thick stitched border, navy
// field; sleepy robot in a striped nightcap holds a glowing mug
// at a teal console, crescent moon and stars above, orange cat
// asleep on the console as the second night-shift worker.
// Palette is limited to navy, cream, orange and teal in 1970s
// space-patch style, bold shapes readable at thumbnail size.
// No text or letters anywhere, so nothing can be misspelled.
// Six concepts were pairwise-judged in candidates.md; rocket
// and constellation versions lost on missing the operator.
// Render checked small: border, robot, moon, cat all legible.
// Bundled image.jpg is copied verbatim to /output/entry.png;
// byte guard keeps it under the 1 MiB gate and rejects empty.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0 || image.length > 1048576) {
  throw new Error("image too large: " + image.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log("wrote", image.length, "bytes to /output/entry.png");
