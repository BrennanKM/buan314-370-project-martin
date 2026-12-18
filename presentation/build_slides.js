// build_slides.js
// Builds the slide deck: presentation/free_play_slides_martin.pptx (a supporting file since the
// recorded talk was dropped by the instructor, D-038)
//
// Rules this file follows (course Part 12):
// - Slides carry the figures and very few words. No code on any slide.
// - Every figure is the same file the LaTeX report uses (output/figures/*.png).
// - No number is typed here: each one is read from output/tables/report_numbers.csv,
//   the same list both reports use.
// - There is no script for the talk in this file or in the speaker notes.
// - The last slide (postmortem) carries Brennan's approved lines (questions log Q-138, decision D-035).
//
// How to run (needs Node.js and the pptxgenjs package; not part of scripts/run_all.R):
//   NODE_PATH=scratch/slides_build/node_modules node presentation/build_slides.js
//
// Wording: slide titles are short forms of the findings in documentation/figure_titles.csv,
// which are the AI assistant's wording, kept unchanged by Brennan (decisions D-024, D-030).

const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");

// ---- numbers, read from the results list ----
function parseCsv(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') { q = false; } else { cell += ch; } }
    else if (ch === '"') { q = true; }
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (ch !== "\r") { cell += ch; }
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const V = {};
parseCsv(fs.readFileSync(path.join("output", "tables", "report_numbers.csv"), "utf8")).slice(1).forEach(r => { V[r[0]] = r[1]; });
const used = new Set();
function n(key) { if (!(key in V)) { throw new Error("No such number: " + key); } used.add(key); return V[key]; }
const fig = name => path.join("output", "figures", name + ".png");

// ---- look (redesigned 2026-12-17 from the visual design audit, agent prompt 011; no wording, number or figure changed) ----
// Fonts: a condensed sans for titles and key numbers, a serif for running text. Both are installed on the Mac that exports the PDF.
const HEAD = "Avenir Next Condensed Demi Bold", BODY = "Charter";
const INK = "1B2733", SOFT = "5B6770", HAIR = "C9D3DB", PAPER = "FFFFFF", DARKSTRIP = "3A4754", LIGHTSTRIP = "DDE2E6";
const BLUE = "0072B2", ORANGE = "E69F00", NOTAX = "8B0000";   // the report's own colors: commercial, tribal, paid no tax
// Colour rule: key numbers are always INK; a data colour appears only as a thin rule, and only where it means commercial, tribal or no tax.
const W = 13.333, H = 7.5, MX = 0.6, RIGHT = W - MX;
const SECTIONS = ["The decision", "The data", "Findings", "Models", "Interactive report", "What to do"];

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Free play and tax in Michigan's online sports betting market";
pres.author = "Brennan Martin";
pres.theme = { headFontFace: HEAD, bodyFontFace: BODY };

const slideNo = { x: W - 1.1, y: 7.08, w: 0.5, h: 0.25, fontFace: HEAD, fontSize: 11, color: SOFT, align: "right" };
pres.defineSlideMaster({
  title: "Opening", background: { color: INK },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: MX, y: 2.2, w: 11.4, h: 2.1, fontFace: HEAD, fontSize: 60, bold: false, color: PAPER, align: "left", valign: "top", lineSpacingMultiple: 0.9 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "Finding", background: { color: PAPER },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: MX, y: 0.62, w: RIGHT - MX, h: 0.62, fontFace: HEAD, fontSize: 30, bold: false, color: INK, align: "left", valign: "top" }, text: "" } },
  ],
  slideNumber: slideNo,
});
// Tall figures: the figure runs the full height on the right; title and numbers share the left column.
pres.defineSlideMaster({
  title: "Tall figure", background: { color: PAPER },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: MX, y: 0.75, w: 4.7, h: 1.9, fontFace: HEAD, fontSize: 34, bold: false, color: INK, align: "left", valign: "top", lineSpacingMultiple: 0.92 }, text: "" } },
  ],
  slideNumber: slideNo,
});

function text(slide, str, o) { slide.addText(str, Object.assign({ isTextBox: true, margin: 0, fontFace: BODY, color: INK, valign: "top", align: "left" }, o)); }
function rect(slide, x, y, w, h, color) { slide.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color }, line: { color, width: 0 } }); }
function rule(slide, x, y, w, color) { rect(slide, x, y, w, 0.06, color); }
function hair(slide, x, y, w) { rect(slide, x, y, w, 0.02, HAIR); }
// Section label at the top and a six-step progress strip at the bottom (section names are the deck's own).
function chrome(slide, section, dark) {
  text(slide, section.toUpperCase(), { x: MX, y: 0.36, w: 4.5, h: 0.24, fontFace: HEAD, fontSize: 12, charSpacing: 2, color: dark ? HAIR : SOFT });
  SECTIONS.forEach((t, i) => rect(slide, MX + i * 0.5, 7.2, 0.44, 0.045, t === section ? (dark ? PAPER : INK) : (dark ? DARKSTRIP : LIGHTSTRIP)));
}
function page(master, section) { const s = pres.addSlide({ masterName: master, sectionTitle: section }); chrome(s, section, master === "Opening"); return s; }
// A key number: coloured rule, the number in INK, its label below.
function stat(slide, x, y, w, value, label, color, size, lsize, lcolor) {
  rule(slide, x, y, w, color); const nh = size / 72 * 1.05;
  text(slide, value, { x, y: y + 0.1, w, h: nh, fontFace: HEAD, fontSize: size, color: INK, valign: "middle" });
  text(slide, label, { x, y: y + 0.18 + nh, w, h: 0.9, fontSize: lsize, color: lcolor || SOFT });
}
// A figure slide (wide figures): the report's figure on the left at full height, the numbers beside it.
// stats: [value, label, rule colour]; pair = true shows the two numbers as a before/after pair under one rule.
function figureSlide(section, title, file, wIn, hIn, stats, pair) {
  const s = page("Finding", section);
  s.addText(title, { placeholder: "title" });
  const h = 5.8, w = h * wIn / hIn;
  s.addImage({ path: fig(file), x: MX, y: 1.3, w, h, altText: title });
  const x = MX + w + 0.5, colW = RIGHT - x;
  if (pair) {
    rule(s, x, 1.75, colW, stats[0][2]);
    text(s, stats[0][0], { x, y: 1.85, w: colW, h: 0.95, fontFace: HEAD, fontSize: 64, valign: "middle" });
    text(s, stats[0][1], { x, y: 2.85, w: colW, h: 0.65, fontSize: 16, color: SOFT });
    s.addShape(pres.ShapeType.line, { x: x + 0.25, y: 3.5, w: 0, h: 0.5, line: { color: SOFT, width: 1.5, endArrowType: "triangle" } });
    text(s, stats[1][0], { x, y: 4.1, w: colW, h: 0.95, fontFace: HEAD, fontSize: 64, valign: "middle" });
    text(s, stats[1][1], { x, y: 5.1, w: colW, h: 0.75, fontSize: 16, color: SOFT });
  } else {
    stat(s, x, 1.75, colW, stats[0][0], stats[0][1], stats[0][2], 80, 18, INK);
    stat(s, x, 5.0, colW, stats[1][0], stats[1][1], stats[1][2], 44, 16);
  }
  return s;
}
// A tall figure: figure right-aligned at full height, title and two numbers stacked in the left column.
function tallSlide(section, title, file, wIn, hIn, stats) {
  const s = page("Tall figure", section);
  s.addText(title, { placeholder: "title" });
  const h = 6.6, w = h * wIn / hIn, fx = RIGHT - w;
  s.addImage({ path: fig(file), x: fx, y: 0.4, w, h, altText: title });
  const colW = Math.min(fx - 0.45 - MX, 4.7);
  stat(s, MX, 2.85, colW, stats[0][0], stats[0][1], stats[0][2], 88, 18, INK);
  stat(s, MX, 5.05, colW, stats[1][0], stats[1][1], stats[1][2], 54, 16);
  return s;
}

// ---- 1. title ----
pres.addSection({ title: "The decision" });
let s = page("Opening", "The decision");
rect(s, MX, 2.0, 0.9, 0.06, PAPER);
s.addText("Free play and tax in Michigan's online sports betting market", { placeholder: "title" });
text(s, "Brennan Martin  ·  BUAN 314-370, University of San Diego  ·  Fall 2026", { x: MX, y: 4.7, w: 11.4, h: 0.4, fontSize: 20, color: HAIR });
text(s, "Prepared for the Michigan Gaming Control Board", { x: MX, y: 5.15, w: 11.4, h: 0.45, fontFace: HEAD, fontSize: 20, color: PAPER });

// ---- 2. the decision and why it matters ----
s = page("Finding", "The decision");
s.addText("Give away enough free bets, and a sportsbook owes the State nothing", { placeholder: "title" });
// the share of months with no tax is the number to see first
rule(s, MX, 2.0, 6.2, NOTAX);
text(s, n("notax_pct") + "%", { x: MX, y: 2.1, w: 6.2, h: 1.75, fontFace: HEAD, fontSize: 120, valign: "middle" });
text(s, "of sportsbook-months ended with no state tax paid", { x: MX, y: 3.95, w: 5.8, h: 1.0, fontSize: 22 });
stat(s, 7.4, 2.0, RIGHT - 7.4, n("tax_rate") + "%", "tax on what is left after free play is subtracted (Detroit casinos: " + n("tax_rate_state_commercial") + "% of it to the State)", INK, 56, 16);
stat(s, 7.4, 4.1, RIGHT - 7.4, "$" + n("total_wagered_billion") + " billion", "wagered online, January 2021 to October 2026", INK, 56, 16);
hair(s, MX, 6.2, RIGHT - MX);
text(s, "The decision-maker: the Michigan Gaming Control Board", { x: MX, y: 6.35, w: 12, h: 0.5, fontFace: HEAD, fontSize: 22 });

// ---- 3. three problem statements ----
s = page("Finding", "The decision");
s.addText("Three problems; this project answers the first two", { placeholder: "title" });
[["1", "Descriptive", "How much free play per $100 wagered? How often no state tax?", false],
 ["2", "Predictive", "Next month: free play per $100, and no tax, yes or no", false],
 ["3", "Prescriptive", "What cap on the deduction should the Board recommend?", true]].forEach((c, i) => {
  const x = MX + i * 4.13, w = 3.73, col = c[3] ? SOFT : INK;
  if (c[3]) { s.addShape(pres.ShapeType.line, { x, y: 2.03, w, h: 0, line: { color: SOFT, width: 1.5, dashType: "dash" } }); } else { rule(s, x, 2.0, w, INK); }
  text(s, c[0], { x, y: 2.1, w, h: 1.3, fontFace: HEAD, fontSize: 96, color: col, valign: "middle" });
  text(s, c[1], { x, y: 3.45, w, h: 0.5, fontFace: HEAD, fontSize: 26, color: col });
  text(s, c[2], { x, y: 4.05, w, h: 1.6, fontSize: 22, color: col });
});
text(s, "The third is the next step, not solved here", { x: MX + 2 * 4.13, y: 5.75, w: 3.73, h: 0.6, fontSize: 16, color: SOFT, italic: true });

// ---- 4. the data ----
pres.addSection({ title: "The data" });
s = page("Finding", "The data");
s.addText("One row is one sportsbook in one month", { placeholder: "title" });
stat(s, MX, 1.9, 4.2, n("rows_final"), "sportsbook-months", INK, 120, 22, INK);
// the operator count's rule is split by type: commercial (blue) and tribal (orange), widths read from the counts
const comW = 4.2 * parseFloat(n("n_commercial")) / parseFloat(n("n_operators"));
rect(s, MX, 4.45, comW, 0.06, BLUE); rect(s, MX + comW, 4.45, 4.2 - comW, 0.06, ORANGE);
text(s, n("n_operators"), { x: MX, y: 4.55, w: 4.2, h: 1.05, fontFace: HEAD, fontSize: 72, valign: "middle" });
text(s, n("n_commercial") + " commercial casinos, " + n("n_tribal") + " tribal operators", { x: MX, y: 5.65, w: 4.2, h: 0.9, fontSize: 18, color: SOFT });
[["Publisher", "Michigan Gaming Control Board, monthly operator reports"],
 ["Covers", "Internet sports betting, January 2021 to October 2026"],
 ["Leaves out", "Bettors, retail betting, internet casino games"],
 ["Free play", "Not published: gross receipts minus adjusted receipts"]].forEach((r, i) => {
  const y = 1.95 + i * 1.2; hair(s, 5.4, y, RIGHT - 5.4);
  text(s, r[0], { x: 5.4, y: y + 0.18, w: 1.9, h: 0.9, fontFace: HEAD, fontSize: 22 });
  text(s, r[1], { x: 7.4, y: y + 0.18, w: RIGHT - 7.4, h: 0.9, fontSize: 20 });
});

// ---- 5. preparing the data ----
s = page("Finding", "The data");
s.addText("From " + n("cells_read") + " rows to " + n("rows_final") + " sportsbook-months; no extreme month removed", { placeholder: "title" });
const steps = [[n("cells_read"), "rows read from six workbooks", ""], [n("rows_after_duplicates"), "one copy of each year", "-" + n("rows_duplicates_removed")],
               [n("rows_after_unreported"), "months not yet reported dropped", "-" + n("rows_unreported_removed")], [n("rows_after_no_wagering"), "months with no wagering dropped", "-" + n("rows_no_wagering_removed")],
               [n("rows_final"), "one closing correction dropped", "-" + n("rows_negative_removed")]];
steps.forEach((st, i) => {
  const bw = 2.186, x = MX + i * 2.486, last = i === steps.length - 1, pad = last ? 0.18 : 0;
  if (last) { rect(s, x, 1.95, bw, 2.75, INK); } else { rule(s, x, 1.95, bw, INK); }
  if (st[2]) { text(s, st[2], { x: x + pad, y: 2.08, w: bw - 2 * pad, h: 0.3, fontFace: HEAD, fontSize: 18, color: last ? HAIR : SOFT }); }
  text(s, st[0], { x: x + pad, y: 2.4, w: bw - 2 * pad, h: 0.95, fontFace: HEAD, fontSize: 60, color: last ? PAPER : INK, valign: "middle" });
  text(s, st[1], { x: x + pad, y: 3.4, w: bw - 2 * pad, h: 1.1, fontSize: 18, color: last ? PAPER : SOFT });
});
hair(s, MX, 5.0, RIGHT - MX);
[[n("lump_months"), "lump-deduction months: flagged, kept"], [n("first_months"), "partial first months: flagged, kept"], [n("fp_missing"), "months with free play left blank, not guessed"]].forEach((f, i) => {
  const x = MX + i * 4.13;
  text(s, f[0], { x, y: 5.25, w: 1.2, h: 1.1, fontFace: HEAD, fontSize: 60, valign: "middle" });
  text(s, f[1], { x: x + 1.25, y: 5.25, w: 2.7, h: 1.1, fontSize: 18, color: SOFT, valign: "middle" });
});

// ---- 6 to 10. findings: one figure, one finding each ----
pres.addSection({ title: "Findings" });
figureSlide("Findings", "A typical month deducts $" + n("fp_median") + " of free play per $100 wagered", "fig01_free_play_spread", 6.5, 4.3,
  [["$" + n("fp_median"), "median, across " + n("fp_rows") + " months", INK], [n("fp_pct_10plus") + "%", "of months reach $" + n("def_fp_high") + " or more", INK]]);
figureSlide("Findings", "Three sportsbooks take " + n("share_top3_round") + "% of all dollars wagered", "fig03_share_of_wagering", 6.5, 4.8,
  [[n("share_top3_total") + "%", "FanDuel, DraftKings and BetMGM together", INK], [n("share_bottom9") + "%", "the nine smallest together", SOFT]]);
figureSlide("Findings", "The biggest brands are not the heaviest users of free play", "fig04_free_play_by_operator", 6.5, 5.4,
  [["$" + n("op_lvd_median"), "highest median: Fanatics (Lac Vieux Desert)", ORANGE], ["$" + n("op_fanduel_median"), "FanDuel, beside the overall median", BLUE]]);
figureSlide("Findings", "For tribal sportsbooks, free play fell with age (and with the calendar)", "fig10_free_play_by_age_and_type", 6.5, 4.6,
  [["$" + n("age_tri_b1_median"), "per $100 in the first six months", ORANGE], ["$" + n("age_tri_b5_median"), "per $100 after four years", ORANGE]], true);
figureSlide("Findings", "Tribal months with no tax fell from " + n("tri_2021_notax_round") + "% to " + n("tri_2026_notax_round") + "%", "fig09_no_tax_by_year_and_type", 6.5, 4.5,
  [[n("tri_2021_notax_pct") + "%", "of tribal months in 2021", ORANGE], [n("tri_2026_notax_pct") + "%", "of tribal months in 2026 (January to October)", ORANGE]], true);

// ---- 11 to 13. models ----
pres.addSection({ title: "Models" });
tallSlide("Models", "Last month is the best clue to this month", "fig12_correlation_heatmap", 6.5, 7.8,
  [[n("r_fp_prior"), "free play per $100 with its value the month before", INK], [n("r_nt_prior"), "paying no tax with paying none the month before", NOTAX]]);
tallSlide("Models", "Model 1 misses free play by $" + n("m1_rmse") + " on a median of $" + n("fp_median"), "fig_m1_predicted_vs_actual", 6.5, 6.2,
  [[n("m1_r2_pct") + "%", "of the differences accounted for", INK], ["$" + n("m1_rmse"), "typical miss, judged on the months it was fitted to", INK]]);
s = figureSlide("Models", "Model 2 calls " + n("m2_correct_pct") + "% of months, the same calls as \"same as last month\"", "fig_m2_predicted_probability", 6.5, 5.0,
  [[n("m2_correct_pct") + "%", "right at the " + n("def_cutoff") + " cutoff; always guessing \"paid tax\" gets " + n("m2_baseline_pct") + "%", NOTAX],
   [n("m2_same_calls"), "of " + n("m2_rows") + " calls equal last month's status; size and type set the order", INK]]);

// ---- 14. the interactive report (no live talk since D-038, so this slide points the reader to it) ----
pres.addSection({ title: "Interactive report" });
s = page("Opening", "Interactive report");
s.addText("The interactive report lets the Board ask its own questions", { placeholder: "title" });
text(s, "For example: how much free play did tribal sportsbooks deduct in 2021?", { x: MX, y: 4.55, w: 11.4, h: 0.5, fontSize: 24, italic: true, color: HAIR });
rect(s, MX, 5.3, 0.9, 0.06, PAPER);
text(s, "brennankm.github.io/buan314-370-project-martin", { x: MX, y: 5.45, w: 11.4, h: 0.6, fontFace: HEAD, fontSize: 32, color: PAPER });

// ---- 15 to 17. recommendation, limits, postmortem ----
pres.addSection({ title: "What to do" });
s = page("Finding", "What to do");
s.addText("November 2026: " + n("rev_on_list") + " of " + n("rev_total") + " sportsbooks to review first", { placeholder: "title" });
[["1", "Review first: probability of no tax " + n("def_cutoff") + " or more, highest first", NOTAX, 26], ["2", "Track lump deductions as their own item", INK, 24], ["3", "Collect free play issued by month before studying a cap", INK, 24]].forEach((r, i) => {
  const y = 1.9 + i * 1.6; hair(s, MX, y, RIGHT - MX);
  text(s, r[0], { x: MX, y: y + 0.1, w: 0.9, h: 1.35, fontFace: HEAD, fontSize: 60, color: r[2], valign: "middle" });
  text(s, r[1], { x: MX + 1.0, y: y + 0.1, w: RIGHT - MX - 1.0, h: 1.35, fontSize: r[3], valign: "middle" });
});

s = page("Finding", "What to do");
s.addText("How far to trust it, and what comes next", { placeholder: "title" });
[["Limits", ["It describes; it does not explain why", "No bettors in the data", "Models judged on the months they were fitted to"], SOFT],
 ["Next steps", ["Test the forecasts on unseen months", "Methods built for a yes-or-no target", "The cap question needs free play issued by month"], INK]].forEach((c, i) => {
  const x = MX + i * 6.33, w = 5.8;
  rule(s, x, 1.95, w, c[2]);
  text(s, c[0], { x, y: 2.08, w, h: 0.55, fontFace: HEAD, fontSize: 28 });
  c[1].forEach((t, j) => { const y = 2.75 + j * 1.4; hair(s, x, y, w); text(s, t, { x, y: y + 0.18, w, h: 1.1, fontSize: 22 }); });
});

s = page("Finding", "What to do");
s.addText("Working with the AI assistant: my postmortem", { placeholder: "title" });
[
 ["Strong partner", "Cleaning: every row count written down first, and all matched"],
 ["Left more to be desired", "Writing about the results: sentences that claimed more than the numbers"],
 ["What I would do differently", "Write the statements myself, early, and check every claim against the numbers"]].forEach((c, i) => {
  const x = MX + i * 4.13, w = 3.73;
  rule(s, x, 1.95, w, INK);
  text(s, c[0], { x, y: 2.1, w, h: 0.7, fontFace: HEAD, fontSize: 26 });
  text(s, c[1], { x, y: 2.95, w, h: 3.9, fontSize: 30 });
});

const out = path.join("presentation", "free_play_slides_martin.pptx");
pres.writeFile({ fileName: out }).then(() => {
  // The library writes empty folder entries into the file; some cloud services refuse to open such files. Remove them.
  try { require("child_process").execSync("zip -dq '" + out + "' '*/'"); } catch (e) { /* nothing to remove */ }
  fs.writeFileSync(path.join("presentation", "slide_numbers_used.txt"), Array.from(used).sort().map(k => k + " = " + V[k]).join("\n") + "\n");
  console.log("Wrote " + out + " (17 slides); " + used.size + " numbers read from output/tables/report_numbers.csv.");
});
