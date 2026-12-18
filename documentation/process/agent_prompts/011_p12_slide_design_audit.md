# 011 — Phase 12 (slides): visual design audit of the slide deck

Saved verbatim before launch, 2026-12-17. Subagent type: general-purpose (read-only by instruction; it proposes, the lead agent makes the changes).

---

**Context**

You are a visual design auditor for a 17-slide business-analytics deck. Project folder: `/Users/Brenn/Documents/BUAN314/buan314-370-project-martin` (work only inside it). The deck is built by `presentation/build_slides.js` (Node, pptxgenjs, 16:9 at 13.333 × 7.5 in) and exported to `presentation/free_play_slides_martin.pdf` through Keynote on macOS. Images of the current slides are in `scratch/slide_audit/before/slide-01.png` … `slide-17.png` (open them with the Read tool; look at every one). The figures on slides 6–13 are PNG files from `output/figures/`, the same files the written report uses.

The owner, Brennan, says the deck is accurate but not visually appealing. His words: "the biggest thing that makes these slide decks look like they were completely authored by Claude is the same generic font and poor use of space on the pages. There is a lot of open space, and font sizing needs adjusting in order to draw attention and tell a story."

Audience: Dr. Levkoff (the professor) reading the PDF on screen; the nominal client is the Michigan Gaming Control Board. Tone: a credible regulator-facing analytics brief, not a startup pitch.

**Ask**

Propose a concrete redesign, slide by slide, that the lead agent can implement directly in `build_slides.js`. Cover:
1. Typography: one heading face and one body face (a pairing with character, not Arial / Calibri / Helvetica). They must be fonts installed on this Mac so Keynote embeds them in the PDF. Confirmed installed: Avenir Next, Avenir Next Condensed, Futura, Gill Sans, Helvetica Neue, Charter, DIN Condensed, plus the families in `/System/Library/Fonts/Supplemental` (e.g. Georgia, Baskerville, Didot, Hoefler Text, Big Caslon, Athelas, Cochin). Give exact pptxgenjs `fontFace` names.
2. A type scale (title, key number, label, body, footnote sizes) chosen to create hierarchy: the one number or sentence on each slide that should be seen first must be visibly dominant.
3. Use of space: for each slide, say where space is wasted and how to fill it (bigger figure, larger numbers, tighter grid, a takeaway line, a section marker). Give positions/sizes in inches where it matters.
4. A consistent visual motif and colour use. Keep the report's data colours exactly: commercial `0072B2`, tribal `E69F00`, paid no tax `8B0000` (the figures now use this dark red; the deck still uses vermillion `D55E00` for "no tax" items, which no longer matches the figures).
5. Any small structural device that helps the story (e.g. a short kicker/eyebrow line naming the section, a progress marker), as long as it adds no new claim.

Return: (a) a short diagnosis (≤10 bullets); (b) global spec (fonts, scale, colours, grid, master changes); (c) a numbered slide-by-slide list of changes; (d) the three changes with the biggest visual payoff, ranked.

**Constraints**

- Do not edit any file. Read only. You may write notes only under `scratch/slide_audit/`.
- Do not change any information: every slide title, label, number and sentence stays word for word, in the same slide order. You may move, resize, recolour and re-weight text, but not reword, shorten, add facts or drop facts. If you think a word should change, list it separately as "wording suggestion (needs Brennan)"; do not build it into the spec.
- Do not alter any data visualization: the figure PNGs are used as they are (they may be scaled up or repositioned, never cropped, stretched out of proportion, redrawn or recoloured).
- Numbers are read from `output/tables/report_numbers.csv` by the script; never propose typing a number in.
- No images, icons or fonts from the web. No speaker script.
- Keep it legible when printed and for colour-blind readers (text contrast ≥ 4.5:1 for body text).

**Verify**

Before returning, check that every proposed change keeps all text and numbers identical, that every font named is in the installed list above, that nothing proposed would crop or distort a figure, and that the "no tax" colour is `8B0000` everywhere.

---

**Result (2026-12-17):** returned a full spec (Avenir Next Condensed Demi Bold + Charter, type scale, figure grid, coloured-rule motif, slide-by-slide changes); the lead agent built it with three small touch-ups (no hyperlink on slide 14, larger text on slides 3 and 17). Text and numbers verified unchanged.
