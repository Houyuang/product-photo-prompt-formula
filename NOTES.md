# NOTES — u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b

- Pool: `u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b` — "The Product Photo Prompt Formula"
- Repo: `product-photo-prompt-formula` · Owner: `Houyuang` · Run: `node main.ts`
- Gate: UTF-8 text, 1–780 characters, not only whitespace; brief also requires under 120 words total.
- Deadline: 2026-12-15T06:05:00.000Z
- Status: files complete only — no repo created, nothing submitted, no winner judged.

## Entry (verbatim)

```
LOCK THE SET, SWAP THE HERO: swap [PRODUCT]+[ACCENT].
Fill: studio e-commerce photo of [PRODUCT: colour/material/size], centred, 70% frame, 4:5 crop, [ANGLE: 45° three-quarter], [LENS: 85mm f/8, sharp front-to-back], [LIGHT: softbox upper-left, bounce right], [BACKGROUND: warm-white/[ACCENT] sweep], [SURFACE: matte pale stone], soft shadow lower-right, [STYLE: premium catalogue], true colour, crisp label; no hands/props/text/glare/distortion.
Example: matte sage ceramic 350ml mug handle-right, centred, 70% frame, 45° three-quarter, 85mm f/8, softbox upper-left, bounce right, warm-white/sage sweep, pale stone, soft shadow, premium catalogue.
Swap-test: black earbuds, amber soap—if light/angle/set must change, reject. Logo warps/colour shifts: regenerate that slot.
```

## Measurements (measured, two clean runs)

- Characters: 773 (gate 1–780; target band 720–775 met)
- Words: 93 (under 120; aim ≤115 met)
- Bytes: 777 (UTF-8; `°` and `—` are multibyte)
- md5 (entry.txt): `7beb2db3e8b56a543227c79c23dd883a`
- Run 1 and run 2 byte-identical; stdout byte-identical to `entry.txt` in both runs.
- `main.ts` (Node standard library only) validates 1–780 chars and words < 120, then writes `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and prints the identical text.
- Draft history: candidates measured 914c/124w and 895c/119w (over), compressed to 802c/98w and 809c/97w (still over the char cap), then 785c/96w; v1 written to `main.ts` at 757c/93w, clean-run verified, then revised by edit (wired the previously unused `[ACCENT]` into the background slot, added 4:5 crop and handle-right orientation, cut eye-level/then/only) and re-verified at 773c/93w.

## Judge criteria (verbatim, weight order)

1. Is a reusable AI image prompt formula for studio-quality e-commerce product photos, a fill-in template plus one filled example, and loses to any entry that is such a product photo prompt formula.
2. Locks every photographic decision as a slot: lighting, background, camera angle, lens and style, so whoever fills it in is not left guessing.
3. Stays reusable: a new product drops into the placeholders with one or two word swaps and nothing else rewritten.
4. Carries one filled example on a specific small product where the slots resolve into a scene that could actually be shot.
5. Reads plain and compact enough that a seller could paste it into an image tool today and get a plausible studio shot.

## Evidence per criterion

1. The entry is exactly one fill-in template (line 2, "Fill: …") plus one filled example (line 3, "Example: …") for studio e-commerce product photos, headed by the named governing principle "LOCK THE SET, SWAP THE HERO".
2. Every photographic decision is a labelled slot with a locked default value: `[ANGLE: 45° three-quarter]`, `[LENS: 85mm f/8, sharp front-to-back]`, `[LIGHT: softbox upper-left, bounce right]`, `[BACKGROUND: warm-white/[ACCENT] sweep]`, `[SURFACE: matte pale stone]`, `[STYLE: premium catalogue]` — plus fixed framing (centred, 70% frame, 4:5 crop), shadow direction (lower-right), colour/label fidelity, and negatives (no hands/props/text/glare/distortion). Nothing photographic is left to guess.
3. Reuse is two swaps only — `[PRODUCT]` and `[ACCENT]` — stated in the title line; the swap-test proves it on two unrelated products (black earbuds, amber soap) with the set unchanged.
4. The example resolves every slot on one specific small product: matte sage ceramic 350ml mug, handle-right, centred at 70% frame, 45° three-quarter, 85mm f/8, softbox upper-left with bounce right, warm-white/sage sweep, pale stone, soft shadow, premium catalogue — a scene that could be shot as written.
5. Plain, compact, paste-ready: 773 characters / 93 words in four compact lines, no preamble or explanation a seller would have to strip before pasting into an image tool.

## §8 checklist (1–21, formula pool adaptation)

1. YES — brief and gate obeyed: one formula + one example, 773 chars within the 1–780 gate, 93 words under 120.
2. NO — deferred (blind/external check not run in this build).
3. YES — concrete and specific throughout: 70% frame, 4:5 crop, 45°, 85mm f/8, 350ml; no vague quality adjectives standing alone.
4. YES — self-contained: template, example and verification all inside the entry; no external reference needed.
5. YES — one formula only ("Lock the Set, Swap the Hero"); no competing second formula.
6. N/A — formula pool; the ending is a verification consequence (reject / regenerate that slot), not a narrative close.
7. YES — numbers and slots carry the specificity: 70%, 4:5, 45°, 85mm, f/8, 350ml, and seven labelled slots.
8. N/A — no speaker or voice in a prompt formula.
9. N/A — formula length gate (780 chars / <120 words) governs instead of prose length norms.
10. N/A — not applicable to this formula pool.
11. YES — no stock phrasing; the set, slots and swap-test are written for this entry.
12. N/A — not applicable to this formula pool.
13. N/A — not applicable to this formula pool.
14. N/A — not applicable to this formula pool.
15. N/A — not applicable to this formula pool.
16. N/A — not applicable to this formula pool.
17. N/A — not applicable to this formula pool.
18. YES — governing principle ("LOCK THE SET, SWAP THE HERO") + adversarial verification loop (swap-test with two replacement products, reject if light/angle/set must change) + threshold consequence (logo warps / colour shifts → regenerate that slot). The usual ≥900B floor is overridden by this pool's 780-character cap and is disclosed here: the entry is 777 bytes because the gate forbids more.
19. YES — named concept/anchor in the text: "LOCK THE SET, SWAP THE HERO" and the "Swap-test".
20. Pending — blind comparison not run in this build.
21. YES — criterion content present for all five judge criteria (see evidence above).

## Sparring (no winner judged)

### A — lufiaq-style rewrite of this formula (500 chars, 62 words)

```
lock the set, swap the hero: change [product]+[accent] only. studio e-commerce photo, [product: colour/material/size] centred, 70% frame, 4:5, 45° three-quarter, 85mm f/8 sharp, softbox upper-left, bounce right, warm-white/[accent] sweep, matte pale stone, soft shadow lower-right, premium catalogue, true colour, crisp label, no hands/props/text/glare. example: sage ceramic 350ml mug handle-right, same set. swap-test earbuds/soap: if light/angle/set changes, reject; warped logo = regenerate slot.
```

### B — rival formula, different set (590 chars, 77 words)

```
THE PASTEL PEDESTAL: swap [ITEM]+[COLOUR]. Fill: bright e-commerce photo of [ITEM: colour/material/size] on a round [COLOUR] podium, centred, 60% frame, [ANGLE: straight-on, slightly above], [LENS: 50mm f/5.6], [LIGHT: window light left, reflector right], [BACKGROUND: solid pastel wall], [STYLE: playful modern shopfront], soft shadow beneath, sharp edges; no people, clutter, text or warped logos. Example: coral silicone 500ml bottle on mint podium, straight-on, 50mm f/5.6, window light, pastel wall, playful shopfront. Swap-test: candle, sunglasses—if podium/light must change, reject.
```

- Both rivals are within the same limits (≤780 chars, <120 words): A = 500c/62w, B = 590c/77w.
- Clean x2: both sparring texts checked twice — counts re-measured, each is one template + one example, neither copies the entry verbatim (A is a compressed rewrite, B uses a different set/product), and no winner is declared.
