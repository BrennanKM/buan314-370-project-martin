# 005 · Parts 10, 11 and 14 · A grader's read of the finished reports

Saved before launch, 2026-12-07. Course Prompts 10.5 and 11.6 (critique by listing problems), applied to the finished deliverables before the rehearsal. The text was proposed by the AI assistant and approved by Brennan (decision D-035); the reviewer is told so.

## Prompt, word for word (the full folder path on this computer is replaced by "[the project folder]")

**Context.** Work only inside [the project folder]. Do not read, search or run anything outside that folder, and change no file. You are reading a student's finished course project as a strict grader would. The deliverables are the static report `report/free_play_report_martin.pdf` (its LaTeX source is in `report/static/sections/`; read the PDF text with `pdftotext`), the interactive report `docs/index.html`, and `README.md`. The course's requirements are in `reference/BUAN_314_370_PROJECT_INSTRUCTIONS.html` (read the rubric and Parts 10 and 11). The results files behind every number are in `output/tables/`, and `output/tables/report_numbers.csv` names the source of each number. The text was drafted by an AI assistant and approved by the student; judge it as the student's.

**Ask.** List every problem a grader would mark down, in four groups. (1) The three problem statements against what the reports actually answer: for each promise a statement makes (for example "by sportsbook, operator type and year", "whether the median has fallen since 2021", "highest first"), say whether the report answers it and where, or that it does not. (2) Claims that say more than the numbers show: causal language, overstated certainty, a difference called real when the counts are small or the interval is wide, a count or average given without the number of rows behind it, groups under 30 rows not flagged. (3) Places where the PDF, the web page and the README disagree with each other, in a number, a label, a color, a figure title or a statement. (4) Anything the rubric asks for that is missing, weak or hard to find, and anything a reader for the Michigan Gaming Control Board would not understand.

**Constraints.** List problems only. Do not rewrite any sentence or suggest new wording. Do not invent problems to fill the list: if a group has none, say none. For each problem give the file, the page or section, and the quoted words. Check numbers against `output/tables/` before calling one wrong. Do not comment on the AI-use statements or the postmortem's method of writing.

**Verify.** End with a count of problems per group and, for every claimed number error, the table and cell you checked it against.

## Result

Finished 2026-12-07. Checkpoint passed: counts per group (10, 11, 11, 12; 44 in all) and the table and cell for every number claim. The lead agent rechecked claims 2.2 and 2.4 against the data; both held. Saved in `documentation/review_2026-12-07.md`.
