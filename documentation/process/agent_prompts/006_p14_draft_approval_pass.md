# 006 · Parts 6, 8 and 10 · Drafts for the approval pass

Saved before launch, 2026-12-07. Under decision D-035 the assistant proposes wording and Brennan approves or edits it. This subagent drafts the proposals; it changes no file.

## Prompt, word for word (the full folder path on this computer is replaced by "[the project folder]")

**Context.** Work only inside [the project folder]. Do not read, search or run anything outside it, and change no file. Read `CLAUDE.md` first. Under decision D-035 (see `documentation/process/decision_log.md`), the assistant proposes the wording of the student's passages and the student approves or edits each one. The passages still marked "the assistant's wording, kept unchanged (D-030)" are: "What I found" for the 12 sub-questions (`documentation/eda_plan.md`, and `documentation/process/assistant_drafts.md` section A), the reading of the two models (`report/static/sections/06_models.tex` and the model section of `docs/index.html`; drafts in `assistant_drafts.md` section C), and the findings, recommendations and limitations (`report/static/sections/01_summary.tex`, `07_findings.tex`, `08_limitations.tex`, `09_next_steps.tex`). Brennan's expectations, picked before any analysis, are in `authored/eda_expectations.md`. The final problem statements are in `authored/problem_statements.md`. Every number must trace to `output/tables/` (see `output/tables/report_numbers.csv`).

**Ask.** For each passage, check it against the tables and propose one of two things: KEEP (it is correct as it stands; say what you checked), or a corrected version with the reason. Check for: a number that does not match its table, an average or share without the count behind it, a group under 30 rows not flagged, causal or overconfident language where the analysis shows association, a slope read in the wrong units (Model 1 in dollars per $100 wagered, Model 2 in percentage points), fit not said to be measured on the rows used to fit. For each of the 12 sub-questions also say whether the finding matched Brennan's pick, quoting the pick, and name at least one that differs, or say why none does. Separately, list each promise in the three final statements ("by sportsbook, operator type and year", "whether the median has fallen since 2021", "highest first", the 0.5 rule) and say which sentence in the report answers it; where none does, draft one sentence that would, with its number and table.

**Constraints.** Keep proposals in plain English for the Michigan Gaming Control Board, short, in the report's existing style. Do not type a number that is not in a table; name the table and the row or column for each. Do not change what Brennan expected. Do not propose new analysis. Mark anything you cannot verify UNVERIFIED.

**Verify.** End with counts: passages checked, KEEP, corrected, new sentences drafted; and for every corrected number, the table and cell it comes from.

## Result

Finished 2026-12-07. Checkpoint passed: 48 passages checked (23 keep, 25 corrected, 3 new sentences), with the table and cell for every corrected number. Saved in `documentation/process/approval_pass_drafts_2026-12-07.md`.
