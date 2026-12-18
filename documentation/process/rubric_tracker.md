# Rubric tracker

Last checked 2026-12-07 against commit a539699.

One row per rubric line, per item in the instructions' "Deliverables and submission checklist", and per Checkpoint bullet in Parts 0 to 13. Requirements are quoted from the professor's instructions (`reference/BUAN_314_370_PROJECT_INSTRUCTIONS.html`, not published). **Nothing counts as done without evidence in this table.**

Status values: `todo` · `in progress` · `met` · `at risk`. Owner is who has to make it true.

## A. Rubric (project = 100%)

| # | Component | Weight | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|---|---|
| R1 | Problem framing | 10% | "Three statements with all five parts each; the descriptive one is answerable from the data; the predictive one names a numeric and a yes-or-no target; the prescriptive one names a decision. The wording is specific and the student's own." | met (D-035) | authored/problem_statements.md; documentation/proposal.md section 2 (statements and five-part check); README.md; report/static/sections/02_problem.tex; docs/index.html; commit 196a15f; questions_log Q-112 to Q-114 | Brennan | Proposed by the assistant, approved by Brennan on 2026-12-07; approved text counts as his under D-035 (the class announcement behind it is UNVERIFIED by the assistant). The descriptive statement asks for the no-tax share for each sportsbook; no table in output/tables gives that split yet. |
| R2 | Data source and provenance | 10% | "A primary, documented source that fits the question and meets the size, variable and correlation requirements; a scorecard backed by evidence; a provenance record from which a stranger could obtain the identical file." | met | documentation/proposal.md sections 3 to 5; documentation/data_provenance.md; documentation/raw_file_checksums.csv | Brennan | Provenance complete (Q-165 to Q-168, 2026-12-13); Brennan opened the five source links (Q-170 to Q-173, 2026-12-15); data-gate correlation reconciled (D-041). |
| R3 | Preparation and codebook | 10% | "Every cleaning step is a recorded decision with a reason and a row count; the accounting closes; the codebook is complete and checked against the data; tests pass." | in progress | documentation/cleaning_plan.md (17 decisions), wrangling_log.md, codebook.md; output/tables/validation_results.csv (11 of 11 pass) | Brennan | Brennan checked the codebook against the data on 2026-12-15 (Q-174 to Q-176). Still owed: P5.4, giving the reason for each wrangling-log row without looking. |
| R4 | Exploratory analysis and prototyped visualizations | 15% | "Sub-questions trace to the problem statement; each has an answer with a number and its count; the correlation matrix is built and read correctly; interpretations weigh alternative explanations; six prototyped visualizations meet the standards, map each variable to a plot element that suits its type, and make their intended comparisons easy." | met (D-035, D-037) | documentation/eda_plan.md (12 rows, approved 2026-12-07); output/tables/eda_01 to eda_14; report section 4; documentation/review_2026-12-07.md | agent builds; Brennan interprets | 2026-12-12 (D-039): every check of other explanations this data allows was run (scripts/05b_alternative_checks.R, 32 checks, eda_15) and reported in Section 4, Appendix D Table 15 and the web page; the heat map now shows all 19 numeric variables (D-040). |
| R5 | Predictive models | 10% | "Linear regression applied to both sub-specifications, the regression problem and the classification problem (linear probability model), and no other method; predictors justified from the exploration; slopes interpreted in the right units; fit and classification reported plainly, including predictions outside 0 to 1; the limits of judging a model on its own data stated." | met (D-035, D-037) | output/tables/model1_estimates, model2_estimates, model_fit, model2_vs_last_month, model_next_month_review_list; report section 5 | agent fits; Brennan chooses and interprets | 2026-12-12 (D-041): the reason for operator type and the two opposite slopes explained (Q-162); smallest and largest predictions reported. |
| R6 | Replication and version control | 10% | "A fresh copy reproduces every output from the README alone; the commit history shows the project being built over time; logs are complete." | met | documentation/fresh_copy_test.md, fifth run (commit ec35489, 2026-12-12): 42 packages ready-built, 14 scripts, 11 of 11 tests, audit 736 numbers with 0 mismatches; 19 changed files, all PDF figures identical apart from their stored dates | agent | Repeat only if code changes again. Commits on 2026-11-23, 11-24, 11-30, 12-02, 12-07 and 12-12. |
| R7 | Static report | 10% | "Written for the decision-maker; organized by question; every number sourced; limitations stated plainly; no code; typeset in LaTeX and compiled in Overleaf." | met | report/free_play_report_martin.pdf (30 pages, body about 15), Overleaf project "overleaf_upload (19)", compiled 2026-12-17 with 0 errors, 0 warnings, 0 notes; number audit 742 numbers, 0 mismatches; executive summary 246 words; fitted equations numbered (1) and (2) | Brennan (recording link); agent typesets | Body is about 15 pages against the aim of 10 to 14. |
| R8 | Interactive report | 10% | "One hand-written HTML file with its own CSS and JavaScript that works offline and at a public address; the report's visualizations rebuilt in the page, at least three of them interactive, and an explorer, each interaction used for a reason; numbers and colors consistent with the static report; data written into the page by a script." | in progress | https://brennankm.github.io/buan314-370-project-martin/ (fetched 2026-12-07: identical to docs/index.html at a539699); scripts/09_export_html_data.R; documentation/number_audit.md (page loads nothing from outside, all 9 figures drawn by the page) | agent + Brennan | Live. Nine charts, four interactive, explorer. Missing: the offline-copy test (P11.1), and Brennan's own checks (P11.3, P11.5). The page says how its text was made (D-035). |
| R9 | Presentation | 10% | "Twenty minutes, plus or minus two; a clear line from decision to recommendation; closes with limitations, next steps and a candid discussion of the postmortem; delivered to the camera without reading; the student can explain every choice; slides handed in as a PDF with the prototyped visualizations." | not required (D-038) | presentation/free_play_slides_martin.pptx and _draft.pdf (17 slides, slide 17 filled in, Q-138); storyboard.md (1,200 seconds); cue_cards.md; hard_questions.md | Brennan | The instructor dropped the recorded presentation (D-038). The slides remain as a supporting file: presentation/free_play_slides_martin.pdf (17 slides, rebuilt 2026-12-12 with the corrected figures). |
| R10 | Postmortem | 5% | "Every task rated, with a specific moment from the prompt log behind each rating; separates what the assistant did from what the student had to supply or catch; candid about strengths and shortfalls alike; written by the student." | met (D-035) | documentation/postmortem.md; questions_log Q-116 to Q-139 | Brennan only | All 15 tasks rated (4 strong partner, 9 useful with supervision, 2 left more to be desired), each with a prompt-log entry and what Brennan supplied. Proposed by the assistant and approved by Brennan passage by passage on 2026-12-07 under D-035; the file says so. |

## B. Deliverables and submission checklist

| # | Group | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|---|
| C1 | Framing and data | "Three problem statements (descriptive, predictive, prescriptive) in my own words, in the README and both reports." | met (D-035) | authored/problem_statements.md; README.md; report/static/sections/02_problem.tex and the compiled PDF; docs/index.html | Brennan | Final wording proposed by the assistant, approved by Brennan on 2026-12-07 (Q-112 to Q-114, D-035); same text in README and both reports. In the PDF since the 2026-12-07 compile (prompt log 77). |
| C2 | Framing and data | "Viability scorecard with no fails, in documentation/proposal.md." | met | documentation/proposal.md section 5 | agent | 0 fails; 3 concerns |
| C3 | Framing and data | "Data meet the requirements: about 500 observations or more (or the instructor's approval), at least three numeric and two categorical variables." | met | documentation/data_audit.md section 1 and 2 | agent | 923 rows; 4 numeric, 5 categorical as published |
| C4 | Framing and data | "Provenance record complete, with nothing marked UNVERIFIED." | met | documentation/data_provenance.md: no field UNVERIFIED; the last three settled by Brennan on 2026-12-13 (questions log Q-165 to Q-168) | Brennan | Version identified by download date and checksums (no date on the page); no citation form asked for; all quotes match their pages. |
| C5 | Framing and data | "Raw data in data/raw untouched, or a script that downloads them." | met | data/raw (not published) + documentation/data_provenance.md manual steps + scripts/01_verify_raw.R | agent | Neither the files nor a download script can be published under the site terms; manual steps with checksums take their place |
| C6 | Framing and data | "Codebook with one row per variable and nothing marked UNDOCUMENTED." | met | documentation/codebook.md (28 rows for 28 columns); output/tables/validation_results.csv ("one row per column" and "No codebook label reads UNDOCUMENTED" both pass) | agent | Brennan's own read-through is still owed and is tracked under R3 (O-006). |
| C7 | Framing and data | "Wrangling log whose row accounting adds up; validation script passes." | met | documentation/wrangling_log.md; output/tables/validation_results.csv | agent |  |
| C8 | Analysis, figures and models | "Exploration plan with 'what I expect' and 'what I found' filled in for every sub-question." | met (D-035) | documentation/eda_plan.md: both columns filled for all 12; rows 1, 6, 7, 9 and 12 corrected and every row approved 2026-12-07 (Q-144, Q-153, Q-154) | Brennan |  |
| C9 | Analysis, figures and models | "Correlation matrix as a table and a heat map, showing at least weak to moderate correlation with each target." | met | output/tables/eda_12_correlation_matrix.csv and eda_12f (rows per pair); fig12_correlation_heatmap shows all 19 numeric variables (2026-12-12, D-040); eda_12c | agent | Numeric target: 0.59 with its prior month. Yes-or-no target: 0.79 with its prior month, -0.46 with prior-month size |
| C10 | Analysis, figures and models | "At least six prototyped visualizations in four or more chart forms, made by scripts, meeting the figure standards, and used in both the LaTeX report and the slides." | met | output/figures fig01, fig03, fig04, fig09, fig10, fig12 (five chart forms), made by scripts/05_eda.R and 06_figures.R; output/tables/figure_checks.csv (15 of 15 equal); documentation/figure_notes.md (review against the standards); report/static/sections/05_exploration.tex (all six, same files); presentation/build_slides.js (all six) | agent | Standards reviewed by the assistant; two model figures with cut-off text were fixed later (D-033). Titles kept by Brennan (Q-096 to Q-098). Brennan's own check of each figure is P7.2. |
| C11 | Analysis, figures and models | "The HTML report shows the same visualizations as the static report, rebuilt in CSS and JavaScript, with at least three interactive." | met | docs/index.html; documentation/number_audit.md (all 9 report figures drawn by the page's own JavaScript, no image, same 9 titles); documentation/interactive_plan.md (four interactive); prompt log 46 | agent | Interactive: figure 4, figure 9, figure 12, Model 1 predicted against actual. |
| C12 | Analysis, figures and models | "One explorer in the HTML report: two or more controls that change a chart and a summary." | met | docs/index.html, section Explorer: three controls (sportsbooks, from and to year, leave out flagged months) change a chart and a summary table; output/tables/explorer_checks.csv | agent | Four settings compared with the script's numbers in a browser: all equal. |
| C13 | Analysis, figures and models | "Two linear regression models, one for the regression problem (numeric target) and one for the classification problem (yes-or-no target, linear probability model), each with its equation, interpretation, fit, figures and scenario predictions." | met | output/tables/model1_estimates.csv, model2_estimates.csv, model_equations.csv, model_fit.csv, model2_classification_table.csv, model_scenarios.csv; output/figures/fig_m1_*, fig_m2_*; report/static/sections/06_models.tex (interpretation); Q-102 and D-030 (cases confirmed) | agent + Brennan | All five parts are present. Whose words the interpretation is in is tracked in P8.6. |
| C14 | Reproducibility | "Public GitHub repository with commits spread across the project." | met | github.com/BrennanKM/buan314-370-project-martin (public; origin/main at a539699 on 2026-12-07); git log: commits on 2026-11-23, 11-24, 11-30, 12-02 and 12-07 | agent | No work and no commits between 11-24 and 11-30 (session log, session 3). |
| C15 | Reproducibility | "README with links to every deliverable, run instructions, script table and AI-use statement." | met | README.md: Deliverables table (static report, interactive report, slides, postmortem), run instructions with a --from-processed option, script table (14 scripts), AI-use statement | Brennan (recording link); agent | Recording row removed (D-038); the stale second AI-use heading removed and the slides no longer labeled draft (2026-12-12). |
| C16 | Reproducibility | "Fresh-copy test passed: the master script regenerates every output." | met | documentation/fresh_copy_test.md, fifth run (commit ec35489, 2026-12-12): 42 packages ready-built, 14 scripts, 11 of 11 tests, audit 736 numbers with 0 mismatches; 19 changed files, all PDF figures identical apart from their stored dates | agent |  |
| C17 | Reproducibility | "Prompt log covering every part, including each loop back from Part 2." | met | documentation/prompt_log.md: 77 entries, 2026-11-23 to 12-07, covering Parts 0 to 13; the three loops back from Part 2 are entries 16 to 18 | agent | Part 12 so far is the storyboard and cue cards (entry 59); the rehearsal and recording are logged when they happen. Recording parts not required (D-038). |
| C18 | Reproducibility | "Postmortem in documentation/postmortem.md: all fifteen tasks rated with evidence, six answers in my own words, linked from the README." | met (D-035) | documentation/postmortem.md (linked from the README deliverables table) | Brennan | 15 tasks rated with evidence; six answers, 697 words; approved by Brennan under D-035. The answers were not written without the assistant (see P13.4). |
| C19 | The three deliverables | "Static report: PDF compiled from LaTeX in Overleaf, saved in report/, no code, number audit clean." | met | report/free_play_report_martin.pdf (compiled in Overleaf 2026-12-12, prompt log 82); report/static (no code listings); documentation/number_audit.md (736 numbers, 0 mismatches, 0 without a source) | agent + Brennan |  |
| C20 | The three deliverables | "Interactive report: one hand-written HTML file with its own CSS and JavaScript, works offline, live on GitHub Pages." | met | https://brennankm.github.io/buan314-370-project-martin/ (fetched 2026-12-07: identical to docs/index.html); documentation/number_audit.md (loads nothing from outside) | agent | One hand-written file, live; offline test recorded under P11.1. |
| C21 | The three deliverables | "Presentation: 20 minutes, plus or minus two (18 to 22), slides and camera both visible, ends with the postmortem discussion, link works when signed out." | not required (D-038) |  | Brennan | The instructor dropped the recorded presentation (Brennan, 2026-12-12, D-038). |
| C22 | The three deliverables | "Slides saved as PDF in presentation/, including the prototyped visualizations." | met | presentation/free_play_slides_martin.pdf (17 slides, rebuilt 2026-12-12; renamed without "draft"); presentation/build_slides.js uses the report's figure files | agent + Brennan | Supporting file since D-038. |

## C. Checkpoints, Parts 0 to 13


### Part 0. Tools and accounts

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P0.1 | "The table from Prompt 0.1 shows every item installed." | met | Re-check 2026-11-23: git 2.54.0, R 4.6.1, RStudio 2026.09.0; in the project library: renv 1.3.1, tidyverse 2.0.0, janitor 2.2.1, plotly 4.12.1 (scratch install log; prompt log 2 and 4) | agent | Packages live in the project's renv library, not the global library (D-007) |
| P0.2 | "You can sign in to GitHub and to Overleaf in a browser, and both email addresses are confirmed." | in progress | GitHub: signed in as BrennanKM (prompt log 2). Overleaf: Brennan signed in for compiles (prompt log 56, 65, 77) | Brennan | Missing: any record that the email addresses are confirmed. Brennan: check in the account settings of both GitHub and Overleaf and say so. |
| P0.3 | "You have opened Claude Code on an empty test folder, asked it to create a text file, and found that file on your computer." | in progress | Claude Code created this repository's files on 2026-11-23 | Brennan | Missing: Brennan's own test. Open Claude Code on an empty folder, ask for a text file, find it on the computer, and say so (or say it was already done). |

### Part 1. Frame the problem: one question, three problem statements

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P1.1 | "Each statement names all five parts. The outcome measure has units." | met | documentation/proposal.md section 2 (version 2 of the working drafts): no empty cells in the five-part check | agent | Checked in the five-part table; wording is the assistant's (O-001) |
| P1.2 | "The descriptive statement can be answered with summaries and charts alone." | met | authored/problem_statements.md (descriptive: medians and shares only) | agent | The no-tax share for each sportsbook, which the statement asks for, is not yet in a table. |
| P1.3 | "The predictive statement has both sub-specifications, a regression problem (numeric target) and a classification problem (yes-or-no target), and names the moment of prediction. The prescriptive statement names a decision, an objective and a constraint." | met | authored/problem_statements.md; documentation/proposal.md section 2 (sub-specifications, moment of prediction, decision, objective, constraints); D-014, D-015, D-022 | agent | The prescriptive statement now says who controls the cap: the Board recommends, the Legislature sets it. |
| P1.4 | "All three are about the same decision-maker and could use the same data." | met | authored/problem_statements.md: all three name the Board and use the same sportsbook-month data | agent | The prescriptive question would also need how sportsbooks respond to a cap, which these files do not hold (proposal.md section 5, Room to grow). |
| P1.5 | "You can say the descriptive statement aloud in 20 seconds, and a classmate can tell you what one row of the ideal data set is." | todo |  | Brennan | Brennan: say the descriptive statement aloud in 20 seconds (it is 69 words), then have a classmate say what one row of the ideal data set is. |
| P1.6 | "The final wording is yours." | met (D-035) | authored/problem_statements.md; questions_log Q-112 to Q-114 | Brennan | Under D-035 approved text counts as Brennan's. The statements now name the statistic, the review rule (0.5, highest first) and how the median is defined. |

### Part 2. Find a viable data source

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P2.1 | "The scorecard has no fails, and each concern has a stated resolution." | met | documentation/proposal.md section 5: 8 pass, 3 concern, 0 fail; each concern has a resolution | agent | License stays a concern with nothing in writing (D-016) |
| P2.2 | "You downloaded the file yourself and can state from memory: what one row is, the period covered, and the number of rows and columns." | in progress | Six workbooks downloaded by Brennan 2026-11-23 14:00 PT (download record on each file; checksums in documentation/raw_file_checksums.csv) | Brennan | Brennan: state from memory what one row is (one licensed sportsbook in one month), the period (January 2021 to October 2026), and the size of the cleaned data (923 rows, 28 columns). |
| P2.3 | "The data have about 500 observations or more, or you have the instructor's approval, with at least three numeric and at least two categorical variables." | met | documentation/data_audit.md section 1: 923 operator-months with wagering; 4 numeric and 5 categorical columns as published | agent |  |
| P2.4 | "The correlation matrix shows at least weak to moderate correlation with each of your two targets." | met | output/tables/eda_12_correlation_matrix.csv and eda_12c_correlations_with_each_target.csv; output/figures/fig12_correlation_heatmap | agent | Known before the month starts: free play, 0.59 with its prior month (900 rows); no tax, 0.79 with its prior month (906 rows). |
| P2.5 | "Your three problem statements have been revised to match what the data contain." | met | authored/problem_statements.md (15 sportsbooks, 3 commercial and 12 tribal, January 2021 to October 2026); commit 196a15f | agent | Wording approved by Brennan on 2026-12-07 (D-035). |
| P2.6 | "The statements and the scorecard are saved as your proposal (Milestone 1)." | met | documentation/proposal.md sections 2 (statements) and 5 (scorecard) | agent | Brennan opened all five source links himself on 2026-12-15 (Q-170 to Q-173). |

### Part 3. Set up the workspace and GitHub

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P3.1 | "Your repository opens in a browser and shows the README and the folder layout." | met | https://github.com/BrennanKM/buan314-370-project-martin (public; commit ffdf9cc pushed 2026-11-23) | agent |  |
| P3.2 | "CLAUDE.md is in the project folder, and after your next prompt the prompt log gained an entry without your asking." | met | CLAUDE.md; documentation/prompt_log.md entries 1 to 20 written as the work happened | agent |  |
| P3.3 | "Your proposal from Parts 1 and 2 is in documentation/proposal.md." | met | documentation/proposal.md (question, statements, source shortlist, screen, scorecard, loops) | agent |  |
| P3.4 | "From now on the commit history shows work arriving session by session. One upload at the end is not version control." | met | git log: commits on 2026-11-23, 11-24, 11-30, 12-02 and 12-07, matching sessions 1 to 5 in session_log.md | agent |  |

### Part 4. Collect the data and record its provenance

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P4.1 | "A person with only your repository can obtain the same raw file you have, and the checksum proves it is the same." | met | documentation/data_provenance.md (manual steps) + documentation/raw_file_checksums.csv + scripts/01_verify_raw.R | agent | Raw files are not in the repository (site terms); a reader downloads them by hand and the script proves they are the same |
| P4.2 | "The provenance record has no field marked UNVERIFIED. You resolved each one yourself." | met | documentation/data_provenance.md, table at the bottom: each field settled by Brennan himself on 2026-12-13 (Q-165 to Q-168) | Brennan |  |
| P4.3 | "Row and column counts match the publisher's, or the record explains the difference." | met | documentation/data_provenance.md: the publisher states no row count; internal check passes in all 132 sheet-months (audit, problem 23) | agent | The record explains that there is nothing to compare against |
| P4.4 | "If you joined tables, the row count after the join equals the count you predicted." | met | No tables were joined | agent | Not applicable |

### Part 5. Clean the data and build the codebook

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P5.1 | "The row accounting closes: raw rows, less rows removed step by step, equals processed rows." | met | documentation/wrangling_log.md: 1,956 - 888 - 30 - 114 - 1 = 923; output/tables/validation_results.csv test 7 | agent |  |
| P5.2 | "Every variable in the processed file has a codebook row, and no label reads UNDOCUMENTED." | met | documentation/codebook.md: 28 rows for 28 columns; output/tables/validation_results.csv (both codebook tests pass) | agent | Brennan read all 28 rows and traced one row from the raw workbook on 2026-12-15 (Q-174 to Q-176). |
| P5.3 | "The validation script passes." | met | output/tables/validation_results.csv: 11 of 11 tests pass (run 2026-11-23) | agent |  |
| P5.4 | "You can give the reason for each row of the wrangling log without looking at it." | todo |  | Brennan | Brennan: give the reason for each row of documentation/wrangling_log.md without looking (O-006). |

### Part 6. Explore

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P6.1 | "Every sub-question in the plan has an answer with a number and the count behind it." | met | output/tables/eda_01 to eda_12 (21 tables), each with the count behind every number; groups under 30 flagged | agent |  |
| P6.2 | "The 'what I found' column is in your words, and at least one row differs from 'what I expect,' or you can say why none does." | met (D-035) | documentation/eda_plan.md; findings differ from Brennan's picks in rows 1, 2, 3, 5, 7, 9 and 12 | Brennan | Approved under D-035, not written by Brennan from scratch. |
| P6.3 | "The correlation matrix is saved as a table and a heat map, and you can name the two or three variables most strongly related to each target." | in progress | output/tables/eda_12_correlation_matrix.csv; output/figures/fig12_correlation_heatmap; eda_12c lists the variables most related to each target | Brennan | Brennan: name them from memory. Among variables known beforehand: free play, prior month 0.59 and months active -0.26; no tax, prior month 0.79 and prior-month size -0.46 (eda_12c). |
| P6.4 | "You have picked the five or six findings that matter most to the decision-maker. These become your figures." | met | process/assistant_drafts.md section B; decision D-025 | Brennan | The six findings were confirmed by Brennan on 2026-12-02 (Q-095, D-030). |

### Part 7. Visualize: prototype the figures, plan the HTML versions

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P7.1 | "Six prototyped visualizations are saved by a script, each tied to a sub-question in your plan." | met | scripts/06_figures.R (fig01, fig03, fig04, fig09, fig10) and scripts/05_eda.R (fig12); each numbered by its sub-question; PNG and PDF in output/figures | agent |  |
| P7.2 | "Every figure meets the standards, and you have checked each one against its summary table." | in progress | output/tables/figure_checks.csv: 15 of 15 numbers shown in the figures equal their summary tables; documentation/figure_notes.md, review table | Brennan | Standards reviewed by the assistant; titles kept by Brennan (Q-096 to Q-098). Brennan: check each figure against its summary table himself. |
| P7.3 | "For every figure you can answer the four mapping questions and defend each choice." | in progress | documentation/figure_notes.md: mapping table and the four questions answered for every figure | Brennan | Brennan: answer and defend the four mapping questions for each figure (study material in documentation/figure_notes.md). |
| P7.4 | "The plan lists every report figure with its HTML version, marks at least three as interactive with a reason for each, and describes the explorer." | met | documentation/interactive_plan.md: all nine report figures listed, four marked interactive with a reason each, explorer described with three controls | agent |  |
| P7.5 | "For each figure you can say in one sentence what the reader should take from it." | todo |  | Brennan | Brennan. The draft finding sentences in assistant_drafts.md section B are a starting point. |

### Part 8. Predict: linear regression and the linear probability model

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P8.1 | "Both models are fitted by the modeling script, and their estimates, equations, fit measures and figures are saved." | met | output/tables/model1_estimates.csv, model2_estimates.csv, model_equations.csv, model_fit.csv; output/figures/fig_m1_*, fig_m2_* | agent | Figure titles now state findings, in the assistant's draft wording with the numbers computed in the script. |
| P8.2 | "Before fitting, you wrote the direction you expected for each slope, and you can explain any that came out the other way." | met (D-035) | authored/eda_expectations.md (directions committed before fitting); report Section 5 explains the two slopes that came out the other way (Q-162, 2026-12-12) | Brennan |  |
| P8.3 | "The predictions worked out from the equations match the script's." | met | output/tables/model_hand_predictions.csv: 6 of 6 hand-worked predictions equal the script's | agent |  |
| P8.4 | "For the yes-or-no model you have reported the share of predictions outside 0 to 1, and the share classified correctly next to the always-guess-the-majority share." | met | output/tables/model_fit.csv and model2_classification_table.csv | agent | 5 of 906 predictions outside 0 to 1; 89.7% classified correctly against 51.8% by always guessing the majority |
| P8.5 | "Three scenario predictions are saved, with any that reach beyond the data flagged." | met | output/tables/model_scenarios.csv (three cases, each marked as not beyond the data) and model_scenario_arithmetic.csv (case 1 by hand, equal to the script); Q-102, D-030 | agent | The three cases, first chosen by the assistant (D-026), were confirmed by Brennan on 2026-12-02. |
| P8.6 | "The interpretation is in your words, speaks of association, and says that fit was measured on the rows used to fit." | met (D-035) | report section 5 and docs/index.html model section; approved 2026-12-07 (Q-142, Q-149, Q-156) | Brennan | Speaks of association; says fit was measured on the rows used to fit. |

### Part 9. Build the replication package

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P9.1 | "The fresh copy runs from start to finish with no edits, and every output matches." | met | documentation/fresh_copy_test.md, fifth run (commit ec35489, 2026-12-12): 42 packages ready-built, 14 scripts, 11 of 11 tests, audit 736 numbers with 0 mismatches; 19 changed files, all PDF figures identical apart from their stored dates | agent |  |
| P9.2 | "A classmate can follow your README without asking you a question. Try it with one." | todo |  | Brennan | Brennan: have a classmate follow the README and note any question they had to ask. |
| P9.3 | "The repository contains no passwords, keys or personal data, and no file GitHub will reject." | in progress | Scan on 2026-12-12 of 202 tracked and new files: no key, password, token, home-folder path or personal email | agent | Pattern search only. |

### Part 10. Static report in Overleaf

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P10.1 | "The report compiles in Overleaf with no errors, and the PDF is in your repository." | met | report/free_play_report_martin.pdf (30 pages, compiled in Overleaf 2026-12-17 with 0 errors, 0 warnings, 0 notes; prompt log 87) | agent |  |
| P10.2 | "Every figure and table is numbered, captioned and discussed in the text." | met | report/static/tables/codebook.tex and wrangling_log.tex now carry numbered captions (Tables 7 and 8) referred to in Sections 2, 3 and the appendices (2026-12-12, D-040) | agent | Numbering no longer jumps. |
| P10.3 | "The number audit returns two empty lists." | met | documentation/number_audit.md: static report, 240 numbers read from results files, 44 typed and allowed, 0 mismatches, 0 without a source | agent | Runs at the end of the master script every time. |
| P10.4 | "There is no code in the report, and the interpretation is in your words." | met (D-035) | report/static/sections/*.tex: no code; interpretation approved by Brennan 2026-12-07 (Q-145 to Q-152) | Brennan |  |

### Part 11. Interactive HTML report

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P11.1 | "The report is one HTML file. Copied alone to another folder, with the internet off, it opens and every figure works." | met | docs/index.html copied alone into an empty folder and opened from a local server on 2026-12-07 (prompt log 79) and again on 2026-12-12: every chart drawn, every number filled, the checks table built, nothing loaded from outside, no console errors | agent | The browser pane cannot run scripts in a file opened directly from disk, so the folder holding only that one file was served on port 8314; the page itself makes no network request. |
| P11.2 | "Every figure in the static report appears in the page, drawn by its own CSS and JavaScript, and matches its prototype." | in progress | docs/index.html; documentation/number_audit.md (all 9 drawn by the page, same titles); output/figures (prototypes) | agent + Brennan | Missing: a recorded side-by-side comparison of each chart with its prototype. |
| P11.3 | "At least three figures are interactive, the explorer responds, and the values you read off match the processed data." | in progress | docs/index.html; output/tables/explorer_checks.csv; html_data_checks.csv | Brennan | Four interactive figures; explorer responds; four explorer settings equal the script's (prompt log 46). Brennan: read three values off each interactive figure and compare them with the tables (course Gotcha). |
| P11.4 | "The findings match the static report, number for number, and the page shows no analysis code." | met | documentation/number_audit.md: page 100 numbers and static report 256, all read from output/tables/report_numbers.csv, 0 mismatches; docs/index.html shows no analysis code | agent | Re-run on every master-script run. |
| P11.5 | "The page opens from its public address in a private browser window and on a phone." | in progress | Page fetched 2026-12-07: identical to docs/index.html. Opened in a desktop browser on 2026-11-24 (prompt log 50) | Brennan | Brennan: open the public address in a private window and on a phone. Phone width was checked only in a desktop browser (a too-wide drop-down was fixed 2026-12-02). |
| P11.6 | "Rerunning the master script rebuilds the data inside the page." | met | scripts/run_all.R runs scripts/09_export_html_data.R, which rewrites the data block, numbers and titles in docs/index.html | agent |  |

### Part 12. Recorded presentation

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P12.1 | "The recording runs between 18 and 22 minutes, with slides and your camera image visible for the whole of it." | not required (D-038) |  | Brennan | The instructor dropped the recorded presentation (Brennan, 2026-12-12, D-038). |
| P12.2 | "The closing segment covers your recommendation, the limitations, the next steps and your postmortem." | not required (D-038) | presentation/build_slides.js slides 15 to 17 | Brennan | No recording (D-038). Slides 15 to 17 still carry the recommendation, limits, next steps and postmortem. |
| P12.3 | "The link opens for someone who is not signed in to your account." | not required (D-038) |  | Brennan | The instructor dropped the recorded presentation (Brennan, 2026-12-12, D-038). |
| P12.4 | "Every number you say aloud matches the report." | not required (D-038) |  | Brennan | The instructor dropped the recorded presentation (Brennan, 2026-12-12, D-038). |

### Part 13. Postmortem: the AI assistant as a partner

| # | Requirement (quoted) | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| P13.1 | "All fifteen tasks are rated, and every rating points to a specific moment in the prompt log." | met (D-035) | documentation/postmortem.md section 1 | Brennan | Each row cites prompt-log entries. |
| P13.2 | "The ratings are not all the same. At least one task is rated a strong partner and at least one left more to be desired, or you explain why not." | met (D-035) | documentation/postmortem.md section 1 | Brennan | 4 strong partner, 9 useful with supervision, 2 left more to be desired. |
| P13.3 | "Every row says what you supplied or caught." | met (D-035) | documentation/postmortem.md section 1 | Brennan | Last column of every row. |
| P13.4 | "The six answers are in your words, written without the assistant." | changed (D-035) | documentation/postmortem.md section 2; questions_log Q-132 to Q-137 | Brennan | Not written without the assistant: proposed by it and approved by Brennan after the class was told full AI use is allowed (D-035). The file's header says so. |
| P13.5 | "documentation/postmortem.md is committed, pushed and linked from the top of your README." | met | documentation/postmortem.md, commit 196a15f, on origin/main (a539699); linked in the Deliverables table at the top of README.md | agent |  |
| P13.6 | "Your presentation ends with a discussion of it." | not required (D-038) | presentation/build_slides.js slide 17 | Brennan | No talk is recorded (D-038). Slide 17 still carries the postmortem lines. |

## D. Non-negotiables that cost points if missed late

| # | Requirement | Status | Evidence | Owner | Notes |
|---|---|---|---|---|---|
| N1 | Commits pushed in every working session, from 2026-11-23 to 2026-12-01 | met | git log: commits on each working session's date (2026-11-23, 11-24, 11-30, 12-02, 12-07); origin/main at a539699 | agent | Work continued past 12-01 and was pushed the same way. |
| N2 | Prompt log covers every part, including each loop back from Part 2 | met | documentation/prompt_log.md: 77 entries; loops back from Part 2 are entries 16 to 18 | agent |  |
| N3 | Fresh-copy test passed | met | documentation/fresh_copy_test.md, fifth run (commit ec35489, 2026-12-12): 42 packages ready-built, 14 scripts, 11 of 11 tests, audit 736 numbers with 0 mismatches; 19 changed files, all PDF figures identical apart from their stored dates | agent |  |
| N4 | Both number audits (static report, HTML page) return empty lists | met | documentation/number_audit.md (2026-11-24): both lists empty for the static report, the page and the figure titles | agent | Re-run on every master-script run; must still be empty after Brennan's wording changes. |
| N5 | Recording length between 18 and 22 minutes | not required (D-038) |  | Brennan | The instructor dropped the recorded presentation (Brennan, 2026-12-12, D-038). |
| N6 | Recording link opens for a signed-out viewer | not required (D-038) |  | Brennan | The instructor dropped the recorded presentation (Brennan, 2026-12-12, D-038). |
| N7 | README links every deliverable | met | README.md Deliverables table: static report, interactive report, slides, postmortem | Brennan (recording link); agent | No recording to link (D-038); every other deliverable is linked. |
| N8 | AI-use statement in both reports and the README | met | report/static/sections/10_appendices.tex (Appendix C) and the compiled PDF; docs/index.html, section AI-use statement; README.md | agent + Brennan | Updated 2026-12-07 for D-035 (Q-115); reworded 2026-12-17 (D-044, Q-182): written with help from the assistant, which also helped with research; the ideas and decisions are Brennan's, who checked and approved each passage. In the compiled PDF (prompt log 77). |
