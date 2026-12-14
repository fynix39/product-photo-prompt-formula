import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Formula: Studio e-commerce photo of [PRODUCT: material+colour], label facing camera, centred, filling 85% of square frame, seamless [BACKGROUND: colour] backdrop, [ANGLE: 3/4, eye-level], [LENS: 85mm, f/8], [LIGHTING: big softbox upper-left, white fill right, soft shadow below], [STYLE: clean catalogue, true colour, tack-sharp label; no props, people or added text].
Example: matte sage-green ceramic mug, label facing camera, centred, 85% of square frame, seamless warm-white backdrop, 3/4 eye-level, 85mm f/8, big softbox upper-left, white fill right, soft shadow below, clean catalogue, true colour, tack-sharp label, no props, people or added text.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
