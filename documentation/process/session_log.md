# Session log

One entry per working session: when it ran, what changed, the commits, the open items, and a plain-English explanation of each phase finished (these double as study notes for the talk).

## Session 1: Mon 2026-11-23, started 13:21 PT

**Goal:** first-session steps from the master prompt: read, set up (Part 0), skeleton (Part 3), interview and framing (Part 1), data gate (Part 2).

### What changed
- 13:21 to 13:23: read the master prompt, kickoff notes, the full instructions and the course notes.
- 13:23: Prompt 0.1 check. renv and janitor missing; everything else present.
- 13:24: `git init`; kickoff folder moved to `reference/` (gitignored); folder layout created.
- 13:24 to 13:29: guardrail file written and tested; CLAUDE.md, README, .gitignore, documentation files, plan and rubric tracker written.
- 13:29: Brennan approved project-only packages, a public repository with a private commit email, and a redacted public copy of the master prompt. renv set up; packages installed in the project library.
- 13:30: first commit; public repository created and pushed.
- Interview (five questions), eight candidate questions, shortlist of three (delegated to the assistant), three read-only web checks by subagents, stress test.
- Brennan chose the Michigan free-play question, a regulator as decision-maker, and both prediction targets. He selected the assistant's draft statements unchanged (rewrite owed).
- Read-only screen of the Michigan files; scorecard filled in: 8 pass, 3 concern, 0 fail. Brennan's decision: go, without outreach.
- The assistant found that the publisher's site terms bar scripted access, after it had already fetched the page and six workbooks by script. Scripted access stopped; the request to download the files through a browser on Brennan's behalf was declined.
- Wrote and tested `scripts/01_verify_raw.R`; drafted the provenance record.
- Session ended 13:58 PT.

### Packages installed this session (project renv library only)
renv 1.3.1, tidyverse 2.0.0, janitor 2.2.1, readxl 1.6.0, digest 0.6.39, plotly 4.12.1 and their dependencies (109 packages). The global R library was checked afterward and is unchanged.

### Commits
ffdf9cc (skeleton), 35edbcc (interview and candidates), 5181741 (proposal and scorecard), plus the end-of-session commit.

### Open items
O-001 rewrite the three statements in his own words · O-002 download the six workbooks by hand into `data/raw` · O-003 create an Overleaf account · O-004 open the five shortlist links himself. Details in `open_questions.md`.

### Plain-English explanations (study notes for the talk)

*Written by the AI assistant as study notes for Brennan, in the first person so he can rehearse from them. They are not his authored text and are not used in any deliverable.*

**Phase 0, setup.** The project lives in one folder that Git tracks and GitHub mirrors, so every step is dated and can be undone. A rules file (CLAUDE.md) tells the AI assistant what it may and may not do, such as never editing raw data and never writing my interpretation for me. R packages are installed inside the project with renv, so someone else can rebuild the same setup and my class scripts are not affected. A tracker lists every graded requirement, 97 rows plus 8 must-not-miss items, and nothing is marked done without a file to point to. Rows changed: none; no data yet.

**Phase 1, framing.** I started from "predatory gambling", which cannot be measured, and turned it into things that can: free bets handed out and tax paid. The assistant interviewed me, proposed eight questions and scored three of them as a skeptical manager would. I chose the Michigan free-play question, and I changed the decision-maker from a bettor to a regulator, because the data are totals per sportsbook and cannot tell one person what to do. I chose two things to predict: free play per $100 wagered, and whether a sportsbook paid no state tax in a month. The three statements in the proposal are still the assistant's drafts and I have to rewrite them myself. Rows changed: none.

**Phase 2, data gate.** The source is the Michigan Gaming Control Board's monthly files: one row is one licensed sportsbook in one month, 923 rows with wagering, 15 operators, January 2021 to October 2026. State law says adjusted receipts are gross receipts minus free play, so the difference between those two columns is the free-play deduction. A first check showed each target is related to something known beforehand (0.59 with the prior month for free play; -0.46 with prior-month size for paying no tax), which clears the course's 0.2 bar. The scorecard has no fails and three concerns: I have not downloaded the files myself yet, the site's terms forbid scripted downloads and reposting, and "Total Handle" has no official definition. I decided to go ahead with hand downloads and keep the State's files out of my public repository. Rows changed: none; the screen was read-only.

## Session 1, continued: Mon 2026-11-23, 14:08 to 14:31 PT

### What changed
- Brennan downloaded the six workbooks himself (14:00 PT) and created an Overleaf account. The files were first put in a different folder; the assistant copied them into `data/raw` from the folder he named. Fingerprints match the earlier screening copies 6 of 6; the screening copies were deleted.
- Provenance record filled in; three fields remain UNVERIFIED for Brennan.
- Audit written by script: 25 checks with counts and examples.
- Cleaning plan of 17 steps; Brennan decided every step. Cleaning script run: 1,956 → 923 rows; accounting closes.
- Codebook (28 variables) and 11 validation tests, all passing. Master script runs everything in about 9 seconds. Package versions locked in `renv.lock`.
- Exploration plan drafted: 12 sub-questions, no analysis run. Brennan handed the choice of sub-questions to the assistant, then answered "up to you" when asked what he expects. The assistant declined to write his expectations; nothing in the exploration has been computed.
- Figure style and palette written and checked for color-vision deficiency.

### Packages added to the lockfile
ggplot2 and its dependencies (already installed in the project library).

### Commits
3a90499 (raw files verified, audit, cleaning plan), ca195d1 (cleaning, codebook, validation), 0c8f901 (exploration plan), plus the end-of-session commit.

### Open items (details in `open_questions.md`)
O-001 rewrite the three problem statements · O-004 open the five shortlist links · O-005 settle three UNVERIFIED provenance fields · O-006 read the codebook against the data · **O-007 write the 12 expectations (blocks all analysis)**.

### Plain-English explanations (study notes for the talk)

*Written by the AI assistant as study notes for Brennan, in the first person so he can rehearse from them. They are not his authored text and are not used in any deliverable.*

**Phase 3, collecting the data.** I downloaded six Excel workbooks by hand from the Michigan Gaming Control Board's page, one per year from 2021 to 2026, because the State's site terms do not allow scripted downloads. A script takes a fingerprint (checksum) of each file and stops everything if a file ever differs, so anyone who repeats my download can prove they have the same files. The State's files are not in my public repository because the same terms do not allow reposting; the repository carries the click steps and the fingerprints instead. The publisher gives no row count, so I checked the files against themselves: in all 132 sheet-months the operators add up to the publisher's own total. Rows changed: none; the raw files are never edited.

**Phase 4, cleaning.** The workbooks are laid out sideways, four columns per sportsbook, so the first step turns them into one row per sportsbook per month: 1,956 cells. Each year appears in two workbooks and the copies agree, so I kept the newest copy (1,068 rows). I dropped 30 rows for two months not yet reported, 114 rows where a sportsbook took no bets at all, and 1 row with a negative amount wagered, leaving 923. I did not delete any row for being extreme: two tiny months and two months with a negative deduction keep their rows but have the rates blanked, and 21 months with a lump deduction and 15 partial first months are flagged, not removed. Every decision was mine, is logged with its row count, and the accounting closes: 1,956 - 888 - 30 - 114 - 1 = 923.

## Session 1, third stretch: Mon 2026-11-23, 16:00 to 16:14 PT

### What changed
- Brennan asked for the open questions again with recommendations. For the 12 expectations the assistant gave no recommended option (told him his real guess is the only good answer) and he picked all 12. Committed at 16:03, before any table existed.
- Four content decisions for the problem statements (with recommendations): what the estimates are for, who sets the cap, the constraint, the objective. Working drafts updated to version 2; wording still the assistant's.
- Exploration computed: 21 tables for the 12 sub-questions, the correlation matrix and its heat map.
- Predictor evidence table; Brennan chose three predictors per model and picked six expected slope directions (no recommendation). Committed at 16:12, before fitting.
- Both models fitted and reported; three model figures. Master script now runs 9 scripts in about 10 seconds.

### Commits
4832d34 (expectations), cf3476f (exploration and predictor evidence), a7507c7 (predictors and expected directions), plus the end-of-stretch commit.

### Open items (details in `open_questions.md`)
O-001 statements in his own words · O-004 open the five links · O-005 three UNVERIFIED provenance fields · O-006 read the codebook · **O-008 "what I found" and the top five or six findings** · **O-009 model interpretation and three cases**.

### Plain-English explanations (study notes for the talk)

*Written by the AI assistant as study notes for Brennan, in the first person so he can rehearse from them. They are not his authored text and are not used in any deliverable. They describe method only; what the results mean is for Brennan to write.*

**Phase 5 and 6, exploring.** Before anything was computed I wrote down what I expected for each of 12 sub-questions, so the results could surprise me. A script then built one summary table per sub-question, always showing how many rows sit behind each median or percentage, and flagging any group with fewer than 30 rows. It also built a correlation matrix: a grid showing, for every pair of variables, how closely they move together in a straight line, from -1 to 1. A correlation says two things move together; it does not say one causes the other. Rows changed: none; exploring only reads the cleaned data (923 rows).

**Phase 6, the two models.** Both models are ordinary linear regressions fitted on every row that has all the needed values. Model 1 predicts free play per $100 wagered from last month's free play, how long the sportsbook has been active, and whether it is commercial or tribal; it used 900 rows (23 left out, 17 of them because there is no prior month). Model 2 predicts whether a sportsbook pays no state tax, coded 1 for yes, from whether it paid none last month, its size last month, and its type; a regression on a yes-or-no target is called a linear probability model and its prediction is read as a probability. It used 906 rows. I chose only predictors that are known at the start of the month, and I recorded the direction I expected for each slope before fitting. Both models were judged on the same rows they were fitted to, so they will look better here than they would on new months.

## Session 2: Tue 2026-11-24, about 11:30 to 12:10 PT

### What changed
- Brennan asked to be walked through "what I found". After the first four questions he changed the process (D-024): he does all his writing at the end; until then the assistant writes its own answer for each passage, labels it, and keeps building.
- All assistant drafts are in one list, `documentation/process/assistant_drafts.md`: "what I found" for the 12 sub-questions, the six findings, the reading of both models, three scenario cases, and the report text. Nothing was put in `authored/`.
- Six exploration figures and three model figures are final in form, each checked against its table by the script. Titles are in one file, `documentation/figure_titles.csv`.
- Scenario predictions for three provisional cases. Alternative explanations listed for the six findings (no check run). Plan for the web versions written.
- The LaTeX report (`report/static`, zip in `report/overleaf_upload.zip`) and the web page (`docs/index.html`) are built with the draft text and a visible draft notice. Every number in both is read from `output/tables/report_numbers.csv`. The number audit is clean.
- Master script: 13 scripts, about 14 seconds.

- Fresh-copy test run twice (`documentation/fresh_copy_test.md`). First run: all 10 PNG figures differed, because the lockfile did not list the drawing package in use. Fixed. Second run: 92 files compared, none different (19 PDF figures differ only in the date stored inside them).

### Not done, and why
- (Later the same session) The static report was compiled in Overleaf through Chrome, in Brennan's signed-in account: no errors on the first upload; three corrected uploads fixed a table that ran off the page and shortened the body from 19 to 16 pages. Final: 23 pages, 0 errors, 0 warnings. The PDF is not in `report/` yet (O-010).
- (Later the same session) Brennan approved publishing. The page is live at https://brennankm.github.io/buan314-370-project-martin/ and is byte for byte the file in the repository. Still to try: a private window and a real phone.
- No alternative-explanation check has been run (the course says to run them only when he asks).
- The slides, the evidence tally for the postmortem and the final repeat of the fresh-copy test are still to come.
- The temporary folder from the fresh-copy test was deleted at 12:12 on his say-so.

### Open items (details in `open_questions.md`)
O-001 statements · O-004 five links · O-005 three UNVERIFIED fields · O-006 codebook read-through · O-008 and O-009 final writing pass on findings and models · **O-010 compile in Overleaf** · **O-012 final writing pass on both reports**. (O-011, GitHub Pages, was answered: yes.)

### First step next time
Brennan uploads the zip to Overleaf and reports the first error. Otherwise the agent starts the slides and the evidence tally.

### Plain-English explanations (study notes for the talk)

*Written by the AI assistant as study notes for Brennan, in the first person so he can rehearse from them. They are not his authored text. They describe method only.*

**Phase 6, figures.** Each figure answers one sub-question and its title states the finding, not the variable names. I used five chart forms: a histogram for the spread of one number, ordered bars for shares, box plots to compare a number across 15 operators, a line chart for change over time, and a heat map for the correlation matrix; a two-panel chart shows free play by age separately for each operator type. Commercial is always blue and tribal always orange, in colors chosen to stay distinct for people with color-vision deficiency. The script that draws each figure recomputes every number it shows and stops if any differs from the saved table, so a picture cannot drift from its numbers. Rows changed: none (919 or 923 rows shown, as each caption says).

**Phase 6, scenario predictions.** A scenario prediction puts made-up but realistic values into the fitted equation: last month's free play, months active, operator type, last month's tax status and size. For each of three cases the script gives the predicted free play per $100 and the predicted probability of paying no tax, and it flags any case whose values lie outside what the data contain, because a prediction there reaches beyond the evidence. None of the three does. I checked one case by hand: 3.2356 + 0.4975 x 4 - 0.0323 x 48 + 0.1308 x 1 = 3.8055. Rows changed: none.

**Phase 8, the two reports.** The PDF report is written in LaTeX and the web report is one hand-written HTML file with its own styling, JavaScript and data, so it opens offline. Neither report has a number typed into it: a script collects every number with the file and cell it comes from, and both reports read from that one list, so they cannot disagree. The web page redraws all nine figures itself; four respond to the reader (the box plot, the no-tax line chart, the heat map and the predicted-against-actual scatter), and an explorer lets the reader pick sportsbooks and years and see the histogram and a summary table change. An audit script then checks every number in both reports and returns two lists, mismatches and numbers with no source; both are empty. Rows changed: none; the page holds all 923 rows, rounded for display only.

**Phase 9, the fresh-copy test.** The test asks whether a stranger could rebuild everything from the public repository alone. I downloaded a clean copy from GitHub into a temporary folder, put the six raw workbooks in place, installed the exact package versions from the lockfile, ran the one master script, and compared every output file with mine byte for byte. The first try failed: the ten PNG figures came out as different files, because my computer had a drawing package that the lockfile never listed, so the copy drew the same pictures a different way. After naming that package in the code and recording it, the second try matched on all 92 files, apart from the creation time that every PDF stores inside itself. Rows changed: none; the copy's processed data are identical, 923 rows.

## Session 3: Mon 2026-11-30, about 14:30 to 14:37 PT

No work was done on the project between 2026-11-24 and 2026-11-30: no commits, no log entries, and `authored/` is unchanged since 2026-11-23. The deadline is Tue 2026-12-01.

### What changed
- The three earlier Overleaf uploads were moved to Overleaf's trash at Brennan's instruction, after he signed in himself. One project remains, "overleaf_upload (3)".
- The evidence tally for the postmortem is written (`documentation/postmortem_evidence.md`, course Prompt 13.1): counts by task with every log entry quoted and dated. It contains no ratings and no postmortem text.

### Not done, with one day left
- Brennan's writing pass (statements, "what I found", model reading, report text, figure titles, AI-use statement): O-001, O-008, O-009, O-012.
- His read-through of the codebook (O-006), the three provenance fields (O-005), the five source links (O-004).
- (Later the same session) Slides built as a PowerPoint file at his choice: 17 slides, storyboard at 1,200 seconds, cue cards, eight rehearsal questions. Slide 17 (postmortem) is his to fill in. Still his: rehearsal, the recording and its link.
- The postmortem: ratings and six answers, written by him without the assistant; then Prompt 13.2.
- After the writing pass: recompile in Overleaf and save the PDF again, remove the draft notices, final fresh-copy test with an independent checker, README links, submission on Canvas by Brennan.

### First step next time
Brennan picks the slides tool and starts the writing pass. The assistant builds the slides and cue cards.

### Plain-English explanation (study note)

*Written by the AI assistant as a study note for Brennan. It describes method only.*

**Phase 13, the evidence tally.** Before rating the assistant task by task, I had it count what the record shows: for each of the fifteen tasks, how many prompts came from me and how many it ran on its own, how often a checkpoint failed the first time, which mistakes were logged and who caught each one, and how often work went back to an earlier part. Every count points to dated log entries I can open and check. The tally gives no ratings; those are mine. It also says what the record cannot show: the log was written by the assistant, so a mistake nobody noticed is not in it.


## Session 4: to Wed 2026-12-02 (start not recorded; this entry written 11:38 PT)

### What changed
- The writing pass is finished: Brennan answered 28 questions (Q-079 to Q-106) and kept or confirmed every assistant draft. No data row or column changed.
- The README, the web page and the LaTeX source now state plainly that the assistant wrote the text (D-030, D-031). The README has an AI-use statement.
- Master run: 13 scripts, 434 numbers checked, 0 mismatches, 0 without a source. The live page equals `docs/index.html` (checked 11:37).
- The postmortem evidence covers entries 1 to 61.

### Not done
- Overleaf is signed out, so the PDF in `report/` is still the 2026-11-24 version with the old draft notice.
- The 2026-12-01 target passed. Brennan's: postmortem, slide 17, rehearsal, recording and its link, O-001, O-004, O-005, O-006, Canvas.
- After those: Prompt 13.2, the final independent check with a fresh copy.

### First step next time
Brennan signs in to Overleaf; the assistant uploads `report/overleaf_upload.zip` and compiles.

### Plain-English explanation (study note)

*Written by the AI assistant as a study note for Brennan. It describes method only.*

**The writing pass.** The assistant had written a draft of every passage the course asks the student to write, except the postmortem. Each one was put to Brennan as a question, with what he had expected beforehand where there was an expectation. He kept all of them, so the wording stays the assistant's and the project says so wherever the text appears. The script run afterward checked that no number had changed. Rows changed: none.

### Added 13:25: the model text corrected
- Brennan approved it (Q-107, D-032). The ten problems in the assistant's model text are corrected in the LaTeX source and on the page. The 16 problems in the three statements are his and unchanged. No data row or column changed; no model was refitted differently.
- A drop-down that made the page too wide on a phone is fixed.
- Master run: 13 scripts, 447 numbers checked, 0 mismatches, 0 without a source.
- Not done: the Overleaf compile (O-014), so the new LaTeX is untested.

**Plain-English explanation (study note by the assistant).** Take two sportsbooks alike in age and type. If one deducted $1 more per $100 last month, the model predicts it will deduct about 50 cents more this month. That number was right before; the sentence around it claimed more than it says.

### Added 14:35: the report compiled
- Overleaf compile on 2026-12-02: 0 errors, 0 warnings, 24 pages, saved as `report/free_play_report_martin.pdf`. Two Model 1 figures with cut-off text were fixed first (D-033), and the slides were rebuilt.
- Open: the body is 17 pages against the course aim of 10 to 14; one more compile for the recording link. The Overleaf account now holds projects (3), (4) and (5); only (5) is current.

### Added 14:47: the report tightened
- The body is now 14 pages (was 17); the PDF has 21 pages. Layout only (D-034). Only Overleaf project "overleaf_upload (7)" is current; (3) to (6) are older copies.
- 14:49: projects (3) to (6) moved to the Overleaf trash with Brennan's approval (Q-110). Only (7) is left in the list.
- 14:52: blank worksheet for the three statements and the postmortem given to Brennan (entry 68). His answers will be copied word for word.

## Session 5: Mon 2026-12-07, about 14:20 to 15:10 PT

### Done
- Brennan reported the class was told full AI use is allowed (decision D-035; the announcement itself is UNVERIFIED by the assistant). From now on the assistant proposes wording and Brennan approves or edits each passage; the AI-use statements say so.
- The paper worksheet answers were lost in the app's side panel (entries 74, 75). The pass was redone by questions instead: 28 proposals, all approved (Q-112 to Q-139). Two facts in approved rows were corrected to match the log (Q-139).
- Written in: the three problem statements (README, both reports, proposal, `authored/problem_statements.md`), the authorship notes (title page, Appendix C, top of the page and its AI section, README), `documentation/postmortem.md` (15 rows, six answers of 697 words, the count check) and slide 17.
- Master run: 13 scripts, 450 numbers checked, 0 mismatches, 0 without a source. Slides rebuilt and the PDF exported. Committed and pushed (196a15f).

### Not done
- Overleaf signed Brennan out, so the PDF in `report/` still has the 2026-12-02 text. It needs his sign-in, then one upload and compile.
- The question-and-answer rehearsal (Prompt 12.3), which Brennan accepted for after the statements (Q-111).
- Brennan's: confirm the due date on Canvas, O-004, O-005, O-006, the phone and private-window check, recording and its link, Canvas.

### First step next time
Brennan signs in to Overleaf; the assistant uploads `report/overleaf_upload.zip`, compiles, reads the PDF and saves it.

### Plain-English explanation (study note by the assistant)
**The approval pass.** The class rules changed, so instead of Brennan writing the statements and postmortem from scratch, the assistant proposed each passage and he approved it, one question at a time. Every proposal was tied to a specific entry in the prompt log, so each claim can be checked. While writing them in, the assistant re-read two rows against the log and found they said slightly more than the log does; Brennan approved correcting them. The new text was then copied into every place it appears, and the number audit was rerun so no typed number slipped in (it caught two, which were replaced). No data rows or columns changed in this session.

### Added 15:15: the report compiled
- Overleaf project "overleaf_upload (8)": 0 errors, 0 warnings, 21 pages. The PDF has the approved statements and authorship notes; saved as `report/free_play_report_martin.pdf`. Overleaf now holds (7), which is older, and (8), which is current.
- First step next time: the question-and-answer rehearsal (Prompt 12.3).

### Added 16:50: audits, side sessions and the second approval pass
- Grader-style review: 44 problems (`documentation/review_2026-12-07.md`). Two central claims rechecked against the data and held: Model 2's calls equal last month's status in all 906 months; Hannahville drops out of the top three without the flagged months.
- Side sessions, merged with Brennan's approval (Q-140): the fresh-copy fix (packages from a dated snapshot, D-036; fourth run 0 of 92 outputs different) and the tracker update (61 rows).
- Secrets scan clean (182 files). The page copied alone works offline (12 charts, no outside loads).
- Approval pass (Q-141 to Q-156, D-037): four new outputs (no-tax share by sportsbook, every year's median, free play as a share of gross receipts, the November 2026 review list) and corrected text in both reports, the slides and `eda_plan.md`.
- Number audit: 666 numbers, 0 mismatches, 0 without a source. Report: Overleaf project (10), 0 errors, 0 warnings, 0 notes, 23 pages (body 14).
- Not done from the review: smaller consistency items ("operator-months" inside figure images, legend wording in two model figures, captions that show file paths, the heat map showing 12 of 19 variables, "BUAN 381"). Listed in the review file; none changes a number.
- Overleaf now holds (7), (8), (9) and (10); only (10) is current.
- First step next time: the question-and-answer rehearsal (Prompt 12.3).

## Session 6, 2026-12-12

### Done
- Brennan reported that the instructor dropped the recorded presentation (D-038). Recording notes removed from the README, the report's title page and the page; the slides PDF renamed without "draft" and kept as a supporting file.
- Gap analysis against the rubric, then fixes: numbered appendix tables; the heat map of all 19 numeric variables in new colors; consistent figure labels and legends; 35 checks of other explanations (new script `05b_alternative_checks.R`, D-039) with Brennan's approved text; `run_all.R --from-processed` for readers whose 2026 download no longer matches its checksum (D-040).
- A final grader-style review (prompt 009) found no number errors and about 30 gaps (`documentation/review_2026-12-12.md`). Fixed with Brennan's approval (Q-160 to Q-164, D-041): a 248-word executive summary, the Detroit casinos' tax split, the months with receipts but no tax, the data-gate correlation reconciled, the model wording, the predictive statement, the postmortem's presentation row; plus figure, count and label fixes.
- Checks: number audit 736 numbers, 0 mismatches, 0 without a source; the page works offline (every chart, 0 outside loads) and at phone width; secrets scan of 202 files clean. Overleaf project (15): 0 errors, 0 warnings, 0 notes, 27 pages, body 15 (aim 10 to 14). Slides rebuilt (17).

### Not done
- Brennan's: O-004 (open the five source links), O-005 (the three UNVERIFIED provenance fields), O-006 (read the codebook against the data), the phone and private-window check, confirm the due date, submit on Canvas. When O-005 is settled, the provenance sentence in both reports' limitations comes out and the report is compiled once more.
- Overleaf holds projects (7) to (15); only (15) is current. Moving the others to the trash needs Brennan's yes.

### First step next time
Brennan does O-005 (about 10 minutes, checklist in the session's closing message); the assistant then removes the provenance limitation, recompiles and pushes.

### Added 2026-12-13: provenance settled
- Brennan checked the four pages himself (Q-165 to Q-168): no date on the revenue page (version identified by download date and checksums), no citation form asked for, all quotes match. No field of the provenance record is UNVERIFIED; O-005 closed. The "Provenance" limitation came out of both reports, and his postmortem row was updated (Q-169).
- Report recompiled, Overleaf project (16): 0 errors, 0 warnings, 0 notes, 27 pages, body 14 (inside the aim of 10 to 14). Pushed.
- Still Brennan's: O-004 (open the five source links), O-006 (read the codebook against the data), the phone and private-window check, the due date, Canvas. Overleaf (7) to (15) and the fresh-copy temporary folder can be removed on his yes.

### Added 2026-12-15: source links and submission route
- Brennan opened all five source links himself; each matched (Q-170 to Q-173). O-004 closed; R2 and P2.6 met.
- New instruction (D-042): submit by emailing Dr. Levkoff the public repository link. Brennan sends it; the assistant drafted the text in chat.
- Still Brennan's before sending: O-006 (skim the codebook against the data), the phone and private-window check, and the due date.
- Brennan checked the codebook against the data (Q-174 to Q-176): one row traced from the raw workbook, all 28 rows read, nothing wrong. Postmortem row updated (Q-177). Left before emailing the repository: the wrangling-log reasons (P5.4), the phone check, the due date.

## Session 7, 2026-12-17: final check before submission
- Canvas has no project assignment or rubric; the 2026-12-14 announcement sets submission as a public repository kept for two weeks plus an email with the subject "BUAN 314 / 370 PROJECT F26". Brennan's first email used another subject; he will resend (Q-178).
- Independent grader read (prompt 010): A-minus, no number errors, nothing missing. Fixes made (D-043, Q-179 to Q-181). Overleaf (19): 0 errors, 0 warnings, 30 pages, body about 15. 742 numbers, 0 mismatches.
- Left for Brennan: resend the email with the required subject; phone and private-window check; after grades, make the repository private as the report now says. Kept as is: the wording of the problem statements (reviewer's small points), month of the year shown as a number in the correlation matrix.

### Added 2026-12-17 evening: AI wording and slide redesign
- AI-use wording changed as Brennan chose (Q-182, Q-183, D-044); report recompiled, Overleaf (20): 0 errors, 0 warnings, 30 pages.
- Slides redesigned from a visual design audit (prompt 011, D-045): new fonts, larger numbers and figures, no grey cards; every word and number unchanged.
- Left for Brennan: resend the email with the required subject; after grades, make the repository private. Overleaf (7) to (19) can be trashed on his yes; only (20) is current.
