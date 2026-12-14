import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `LOCK THE SET, SWAP THE HERO: swap [PRODUCT]+[ACCENT].
Fill: studio e-commerce photo of [PRODUCT: colour/material/size], centred, 70% frame, 4:5 crop, [ANGLE: 45° three-quarter], [LENS: 85mm f/8, sharp front-to-back], [LIGHT: softbox upper-left, bounce right], [BACKGROUND: warm-white/[ACCENT] sweep], [SURFACE: matte pale stone], soft shadow lower-right, [STYLE: premium catalogue], true colour, crisp label; no hands/props/text/glare/distortion.
Example: matte sage ceramic 350ml mug handle-right, centred, 70% frame, 45° three-quarter, 85mm f/8, softbox upper-left, bounce right, warm-white/sage sweep, pale stone, soft shadow, premium catalogue.
Swap-test: black earbuds, amber soap—if light/angle/set must change, reject. Logo warps/colour shifts: regenerate that slot.`;

const chars = [...entry].length;
const words = entry.trim().split(/\s+/).length;
if (chars < 1 || chars > 780) throw new Error(`entry must be 1-780 chars, got ${chars}`);
if (words >= 120) throw new Error(`entry must be under 120 words, got ${words}`);
if (!entry.trim()) throw new Error("entry must not be only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
