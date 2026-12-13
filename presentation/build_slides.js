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

// ---- look ----
const INK = "1B2733", SOFT = "5B6770", PAPER = "FFFFFF", TINT = "F2F4F6";
const BLUE = "0072B2", ORANGE = "E69F00", VERMILLION = "D55E00";   // the report's own colors: commercial, tribal, paid no tax
const W = 13.333, H = 7.5, MX = 0.6;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Free play and tax in Michigan's online sports betting market";
pres.author = "Brennan Martin";
pres.theme = { headFontFace: "Arial", bodyFontFace: "Arial" };

pres.defineSlideMaster({
  title: "Opening", background: { color: INK },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: MX, y: 2.2, w: 11.4, h: 2.0, fontSize: 44, bold: true, color: PAPER, align: "left", valign: "top" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: MX, y: 4.5, w: 11.4, h: 1.4, fontSize: 20, color: "C9D3DB", align: "left", valign: "top" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "Finding", background: { color: PAPER },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: MX, y: 0.35, w: W - 2 * MX, h: 1.25, fontSize: 32, bold: true, color: INK, align: "left", valign: "middle" }, text: "" } },
  ],
  slideNumber: { x: W - 1.1, y: H - 0.45, w: 0.6, h: 0.3, fontSize: 10, color: SOFT, align: "right" },
});

function text(slide, str, o) { slide.addText(str, Object.assign({ isTextBox: true, margin: 0, color: INK, valign: "top", align: "left" }, o)); }
function stat(slide, x, y, w, value, label, color) {
  text(slide, value, { x, y, w, h: 0.95, fontSize: 48, bold: true, color: color || INK, valign: "middle" });
  text(slide, label, { x, y: y + 1.0, w, h: 0.9, fontSize: 15, color: SOFT });
}
function card(slide, x, y, w, h, fill) { slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.08, fill: { color: fill || TINT }, line: { color: fill || TINT, width: 0 } }); }
function badge(slide, x, y, label, color) {
  slide.addShape(pres.ShapeType.ellipse, { x, y, w: 0.6, h: 0.6, fill: { color }, line: { color, width: 0 } });
  text(slide, label, { x, y, w: 0.6, h: 0.6, fontSize: 20, bold: true, color: PAPER, align: "center", valign: "middle" });
}
// A figure slide: the report's figure on the left, one or two numbers on the right.
function figureSlide(section, title, file, wIn, hIn, stats) {
  const s = pres.addSlide({ masterName: "Finding", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  const maxW = 8.7, maxH = 5.45, k = Math.min(maxW / wIn, maxH / hIn), w = wIn * k, h = hIn * k;
  s.addImage({ path: fig(file), x: MX, y: 1.75 + (maxH - h) / 2, w, h, altText: title });
  const x = MX + maxW + 0.5, colW = W - MX - x;
  stats.forEach((st, i) => stat(s, x, 2.2 + i * 2.3, colW, st[0], st[1], st[2]));
  return s;
}

// ---- 1. title ----
pres.addSection({ title: "The decision" });
let s = pres.addSlide({ masterName: "Opening", sectionTitle: "The decision" });
s.addText("Free play and tax in Michigan's online sports betting market", { placeholder: "title" });
s.addText("Brennan Martin  ·  BUAN 314-370, University of San Diego  ·  Fall 2026\nPrepared for the Michigan Gaming Control Board", { placeholder: "body" });

// ---- 2. the decision and why it matters ----
s = pres.addSlide({ masterName: "Finding", sectionTitle: "The decision" });
s.addText("Give away enough free bets, and a sportsbook owes the State nothing", { placeholder: "title" });
[[n("tax_rate") + "%", "tax on what is left after free play is subtracted (Detroit casinos: " + n("tax_rate_state_commercial") + "% of it to the State)", INK],
 [n("notax_pct") + "%", "of sportsbook-months ended with no state tax paid", VERMILLION],
 ["$" + n("total_wagered_billion") + " billion", "wagered online, January 2021 to October 2026", BLUE]].forEach((c, i) => {
  const x = MX + i * 4.1; card(s, x, 2.1, 3.8, 3.2);
  text(s, c[0], { x: x + 0.3, y: 2.45, w: 3.2, h: 1.1, fontSize: 40, bold: true, color: c[2], valign: "middle" });
  text(s, c[1], { x: x + 0.3, y: 3.7, w: 3.2, h: 1.3, fontSize: 16, color: SOFT });
});
text(s, "The decision-maker: the Michigan Gaming Control Board", { x: MX, y: 5.9, w: 12, h: 0.5, fontSize: 18, bold: true });

// ---- 3. three problem statements ----
s = pres.addSlide({ masterName: "Finding", sectionTitle: "The decision" });
s.addText("Three problems; this project answers the first two", { placeholder: "title" });
[["1", "Descriptive", "How much free play per $100 wagered? How often no state tax?", BLUE],
 ["2", "Predictive", "Next month: free play per $100, and no tax, yes or no", BLUE],
 ["3", "Prescriptive", "What cap on the deduction should the Board recommend?", SOFT]].forEach((c, i) => {
  const x = MX + i * 4.1; card(s, x, 2.1, 3.8, 3.6); badge(s, x + 0.3, 2.4, c[0], c[3]);
  text(s, c[1], { x: x + 0.3, y: 3.2, w: 3.2, h: 0.5, fontSize: 22, bold: true });
  text(s, c[2], { x: x + 0.3, y: 3.8, w: 3.2, h: 1.6, fontSize: 16, color: SOFT });
});
text(s, "The third is the next step, not solved here", { x: MX, y: 6.1, w: 12, h: 0.5, fontSize: 16, color: SOFT, italic: true });

// ---- 4. the data ----
pres.addSection({ title: "The data" });
s = pres.addSlide({ masterName: "Finding", sectionTitle: "The data" });
s.addText("One row is one sportsbook in one month", { placeholder: "title" });
stat(s, MX, 2.0, 3.6, n("rows_final"), "sportsbook-months", BLUE);
stat(s, MX, 4.3, 3.6, n("n_operators"), n("n_commercial") + " commercial casinos, " + n("n_tribal") + " tribal operators", ORANGE);
card(s, 5.0, 2.0, W - MX - 5.0, 4.3);
[["Publisher", "Michigan Gaming Control Board, monthly operator reports"],
 ["Covers", "Internet sports betting, January 2021 to October 2026"],
 ["Leaves out", "Bettors, retail betting, internet casino games"],
 ["Free play", "Not published: gross receipts minus adjusted receipts"]].forEach((r, i) => {
  text(s, r[0], { x: 5.3, y: 2.3 + i * 0.98, w: 1.9, h: 0.8, fontSize: 16, bold: true });
  text(s, r[1], { x: 7.2, y: 2.3 + i * 0.98, w: W - MX - 7.5, h: 0.8, fontSize: 16, color: SOFT });
});

// ---- 5. preparing the data ----
s = pres.addSlide({ masterName: "Finding", sectionTitle: "The data" });
s.addText("From " + n("cells_read") + " cells to " + n("rows_final") + " sportsbook-months; no extreme month removed", { placeholder: "title" });
const steps = [[n("cells_read"), "cells read from six workbooks", ""], [n("rows_after_duplicates"), "one copy of each year", "-" + n("rows_duplicates_removed")],
               [n("rows_after_unreported"), "months not yet reported dropped", "-" + n("rows_unreported_removed")], [n("rows_after_no_wagering"), "months with no wagering dropped", "-" + n("rows_no_wagering_removed")],
               [n("rows_final"), "one closing correction dropped", "-" + n("rows_negative_removed")]];
steps.forEach((st, i) => {
  const bw = 2.2, gap = 0.28, x = MX + i * (bw + gap); const last = i === steps.length - 1;
  card(s, x, 2.1, bw, 2.2, last ? BLUE : TINT);
  text(s, st[0], { x: x + 0.15, y: 2.25, w: bw - 0.3, h: 0.8, fontSize: 32, bold: true, color: last ? PAPER : INK, valign: "middle" });
  text(s, st[1], { x: x + 0.15, y: 3.1, w: bw - 0.3, h: 1.0, fontSize: 14, color: last ? PAPER : SOFT });
  if (st[2]) { text(s, st[2], { x: x - gap - 0.5, y: 1.72, w: 1.3, h: 0.35, fontSize: 14, bold: true, color: VERMILLION, align: "center" }); }
});
[[n("lump_months"), "lump-deduction months: flagged, kept"], [n("first_months"), "partial first months: flagged, kept"], [n("fp_missing"), "months with free play left blank, not guessed"]].forEach((f, i) => {
  const x = MX + i * 4.1;
  text(s, f[0], { x, y: 4.9, w: 1.1, h: 0.8, fontSize: 36, bold: true, color: ORANGE, valign: "middle" });
  text(s, f[1], { x: x + 1.15, y: 4.95, w: 2.7, h: 0.8, fontSize: 15, color: SOFT, valign: "middle" });
});

// ---- 6 to 10. findings: one figure, one finding each ----
pres.addSection({ title: "Findings" });
figureSlide("Findings", "A typical month deducts $" + n("fp_median") + " of free play per $100 wagered", "fig01_free_play_spread", 6.5, 4.3,
  [["$" + n("fp_median"), "median, across " + n("fp_rows") + " months", BLUE], [n("fp_pct_10plus") + "%", "of months reach $" + n("def_fp_high") + " or more", VERMILLION]]);
figureSlide("Findings", "Three sportsbooks take " + n("share_top3_round") + "% of all dollars wagered", "fig03_share_of_wagering", 6.5, 4.8,
  [[n("share_top3_total") + "%", "FanDuel, DraftKings and BetMGM together", BLUE], [n("share_bottom9") + "%", "the nine smallest together", SOFT]]);
figureSlide("Findings", "The biggest brands are not the heaviest users of free play", "fig04_free_play_by_operator", 6.5, 5.4,
  [["$" + n("op_lvd_median"), "highest median: Fanatics (Lac Vieux Desert)", ORANGE], ["$" + n("op_fanduel_median"), "FanDuel, beside the overall median", BLUE]]);
figureSlide("Findings", "For tribal sportsbooks, free play fell with age (and with the calendar)", "fig10_free_play_by_age_and_type", 6.5, 4.6,
  [["$" + n("age_tri_b1_median"), "per $100 in the first six months", ORANGE], ["$" + n("age_tri_b5_median"), "per $100 after four years", ORANGE]]);
figureSlide("Findings", "Tribal months with no tax fell from " + n("tri_2021_notax_round") + "% to " + n("tri_2026_notax_round") + "%", "fig09_no_tax_by_year_and_type", 6.5, 4.5,
  [[n("tri_2021_notax_pct") + "%", "of tribal months in 2021", ORANGE], [n("tri_2026_notax_pct") + "%", "of tribal months in 2026 (January to October)", ORANGE]]);

// ---- 11 to 13. models ----
pres.addSection({ title: "Models" });
figureSlide("Models", "Last month is the best clue to this month", "fig12_correlation_heatmap", 6.5, 7.8,
  [[n("r_fp_prior"), "free play per $100 with its value the month before", BLUE], [n("r_nt_prior"), "paying no tax with paying none the month before", VERMILLION]]);
figureSlide("Models", "Model 1 misses free play by $" + n("m1_rmse") + " on a median of $" + n("fp_median"), "fig_m1_predicted_vs_actual", 6.5, 6.2,
  [[n("m1_r2_pct") + "%", "of the differences accounted for", BLUE], ["$" + n("m1_rmse"), "typical miss, judged on the months it was fitted to", VERMILLION]]);
s = figureSlide("Models", "Model 2 calls " + n("m2_correct_pct") + "% of months, the same calls as \"same as last month\"", "fig_m2_predicted_probability", 6.5, 5.0,
  [[n("m2_correct_pct") + "%", "right at the " + n("def_cutoff") + " cutoff; always guessing \"paid tax\" gets " + n("m2_baseline_pct") + "%", VERMILLION],
   [n("m2_same_calls"), "of " + n("m2_rows") + " calls equal last month's status; size and type set the order", ORANGE]]);

// ---- 14. the interactive report (no live talk since D-038, so this slide points the reader to it) ----
pres.addSection({ title: "Interactive report" });
s = pres.addSlide({ masterName: "Opening", sectionTitle: "Interactive report" });
s.addText("The interactive report lets the Board ask its own questions", { placeholder: "title" });
s.addText("For example: how much free play did tribal sportsbooks deduct in 2021?\nbrennankm.github.io/buan314-370-project-martin", { placeholder: "body" });

// ---- 15 to 17. recommendation, limits, postmortem ----
pres.addSection({ title: "What to do" });
s = pres.addSlide({ masterName: "Finding", sectionTitle: "What to do" });
s.addText("November 2026: " + n("rev_on_list") + " of " + n("rev_total") + " sportsbooks to review first", { placeholder: "title" });
[["1", "Review first: probability of no tax " + n("def_cutoff") + " or more, highest first", BLUE], ["2", "Track lump deductions as their own item", ORANGE], ["3", "Collect free play issued by month before studying a cap", VERMILLION]].forEach((r, i) => {
  const y = 2.2 + i * 1.35; card(s, MX, y, W - 2 * MX, 1.1); badge(s, MX + 0.3, y + 0.25, r[0], r[2]);
  text(s, r[1], { x: MX + 1.2, y, w: W - 2 * MX - 1.5, h: 1.1, fontSize: 22, valign: "middle" });
});

s = pres.addSlide({ masterName: "Finding", sectionTitle: "What to do" });
s.addText("How far to trust it, and what comes next", { placeholder: "title" });
[["Limits", ["It describes; it does not explain why", "No bettors in the data", "Models judged on the months they were fitted to"], VERMILLION],
 ["Next steps", ["Test the forecasts on unseen months", "Methods built for a yes-or-no target", "The cap question needs free play issued by month"], BLUE]].forEach((c, i) => {
  const x = MX + i * 6.2, w = 5.9; card(s, x, 2.0, w, 4.3);
  text(s, c[0], { x: x + 0.35, y: 2.25, w: w - 0.7, h: 0.5, fontSize: 22, bold: true, color: c[2] });
  s.addText(c[1].map((t, j) => ({ text: t, options: { bullet: true, breakLine: j < c[1].length - 1 } })), { isTextBox: true, x: x + 0.35, y: 3.0, w: w - 0.7, h: 3.0, fontSize: 18, color: INK, valign: "top", paraSpaceAfter: 12, margin: 0 });
});

s = pres.addSlide({ masterName: "Finding", sectionTitle: "What to do" });
s.addText("Working with the AI assistant: my postmortem", { placeholder: "title" });
[
 ["Strong partner", "Cleaning: every row count written down first, and all matched", BLUE],
 ["Left more to be desired", "Writing about the results: sentences that claimed more than the numbers", VERMILLION],
 ["What I would do differently", "Write the statements myself, early, and check every claim against the numbers", ORANGE]].forEach((c, i) => {
  const x = MX + i * 4.1; card(s, x, 2.1, 3.8, 3.9);
  text(s, c[0], { x: x + 0.3, y: 2.35, w: 3.2, h: 0.9, fontSize: 22, bold: true, color: c[2] });
  text(s, c[1], { x: x + 0.3, y: 3.4, w: 3.2, h: 2.2, fontSize: 18, color: INK });
});

const out = path.join("presentation", "free_play_slides_martin.pptx");
pres.writeFile({ fileName: out }).then(() => {
  // The library writes empty folder entries into the file; some cloud services refuse to open such files. Remove them.
  try { require("child_process").execSync("zip -dq '" + out + "' '*/'"); } catch (e) { /* nothing to remove */ }
  fs.writeFileSync(path.join("presentation", "slide_numbers_used.txt"), Array.from(used).sort().map(k => k + " = " + V[k]).join("\n") + "\n");
  console.log("Wrote " + out + " (17 slides); " + used.size + " numbers read from output/tables/report_numbers.csv.");
});
