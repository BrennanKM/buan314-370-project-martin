# Postmortem evidence (Prompt 13.1)

Counts and quotations from the record only: `documentation/prompt_log.md` (entries 1 to 56), the decision log, the wrangling log and the commit history. Tallied by the AI assistant on 2026-11-30. Where the record is silent the cell reads "no record". The assistant does not rate itself here, does not explain anything away, and does not draft the postmortem. The ratings and the six answers are Brennan's.

**Read this first.** The assistant is not a neutral witness to its own work. Two things about this record limit what it can show:

- The prompt log was written by the assistant. It records what the assistant noticed. A mistake nobody noticed is not in it.
- Brennan gave 28 of the 56 logged prompts or answers himself (4 of them as answers inside a course-card interview). The other 28 were course prompt cards or follow-ups that the assistant ran on its own under the master prompt (25), and 3 loop entries. So "prompts I gave" is small for many tasks; both numbers are shown.

Not counted anywhere below: entry 1 (reading the master prompt) and entry 22 (Overleaf account recorded), which belong to no single task.

## Counts by task

"Entries" are prompt log entry numbers. Dates: entries 1 to 39 are 2026-11-23; entries 40 to 54 are 2026-11-24; entries 55 and 56 are 2026-11-30. An entry that served two tasks is listed under both and marked *(shared)*.

| Task | Prompts or answers from Brennan (entries) | Run by the assistant from a course card or as a follow-up (entries) | Times Brennan was asked again, corrected the assistant, or overrode it (entries) | Checkpoints failed or not met on the first try (entries) | Assistant errors or faults recorded, and who caught each (entries) | Times the task sent the work back to an earlier part (entries) |
|---|---|---|---|---|---|---|
| Brainstorming research questions | 4 (5, 6, 7, 13) | 0 | 1 (6) | 0; entries 5 and 13 say "No checkpoint at this step" | 0 errors. 2 departures from the course card recorded (7, 13) | 0 |
| Refining the problem statements | 2 (14, 35) | 0 | 0 | 2 (14, 35) | 0 in the prompt log; 1 in the decision log (D-022, 2026-11-23) | 1 (35) |
| Searching for data | 0 | 4 (8, 11, 12, 15 *shared*) | 0 | 1 (11) | 1, caught by the assistant itself (12) | 0 |
| Checking data viability | 1 (19) | 6 (9, 10, 15 *shared*, 16, 17, 18) | 1 (19) | 2 (9, 15) | 0 beyond entry 12, counted under searching | 3 (16, 17, 18) |
| Collecting data and recording provenance | 3 (20, 21, 23) | 1 (24) | 2 (20, 21) | 1 (21) | 1, caught by the assistant (23) | 0 |
| Cleaning and preprocessing | 1 (26) | 2 (25, 27 *shared*) | 0 | 0 | 0 | 0 |
| Building the codebook | 1 (26 *shared*) | 1 (27 *shared*) | 0 | 0 | 0 | 0 |
| Exploratory analysis | 6 (30, 31, 33, 34, 40, 41) | 3 (29, 36, 43 *shared*) | 3 (31, 33, 34) | 3 (31, 33, 40) | 1 fault caught by the assistant (36); 2 shortfalls recorded (34, 43) | 0 |
| Prototyping the visualizations | 0 | 3 (32, 42, 43 *shared*) | 0 | 2 (32, 42) | 3: 1 caught by a script check (32), 2 caught by the assistant looking at the images (39, 42) | 0 |
| The interactive HTML report | 1 (49) | 3 (46, 47 *shared*, 50) | 0 | 2 (46, 47) | 5 faults in entry 46, caught by a script or by the assistant; 1 audit fault (47), caught by the assistant | 0 |
| Regression models | 1 (38) | 3 (37, 39, 44) | 0 | 0 | 0 errors. 1 departure from the method recorded (44); 1 shortfall (38) | 0 |
| Version control and GitHub | 3 (4, 28, 49 *shared*) | 1 (3) | 0 | 0 | 1 shell error, fixed by the assistant (4) | 0 |
| The replication package | 2 (4 *shared*, 51) | 3 (2, 27 *shared*, 48) | 0 | 2 (2, 48) | 1, caught by the fresh-copy test (48); 1 departure from the course card recorded (48) | 0 |
| The static report in LaTeX | 4 (52, 54, 55, 56) | 3 (45, 47 *shared*, 53) | 0 | 3 (45, 52, 55) | 3 text faults caught by the assistant rereading its draft (45); 1 layout fault found in the compile log (52) | 3 corrected uploads (53) |
| Preparing the presentation | 1 (58) | 1 (59) | 0 | 1 (59) | 1, caught by a script check (59) | 0 |

Totals across the log: 28 entries from Brennan, 25 run by the assistant, 3 loop entries (56 in all; counted by a script on the log's "Source" column). Of the faults and errors above, the record names the assistant or a script as the one who caught it every time. **The record contains no entry in which Brennan caught an error of the assistant's.** It does contain entries in which he changed the assistant's direction (6, 19, 41) and in which the assistant declined what he asked (20, 31, 33).

## The log entries behind the counts, quoted

**Times asked again, corrected or overrode**

- Entry 6, 2026-11-23: "The interview moved the plan: the kickoff notes assumed the decision-maker was a regulator; Brennan chose the bettor. Caught by asking, not by the assistant's first guess."
- Entry 19, 2026-11-23: "Brennan overrode the assistant's recommendation (go with two emails). The License concern therefore has no written permission behind it."
- Entry 20, 2026-11-23: "**Declined by the assistant, with reasons given to Brennan.**" (He had asked the assistant to download the six workbooks itself in a browser.)
- Entry 21, 2026-11-23: "The assistant did not go looking in other folders; asked Brennan where the files are."
- Entries 31, 33, 34, 2026-11-23: the "what I expect" questions were put three times. Entry 31: "**Declined by the assistant.**" Entry 33: "All four came back 'up to you'. **The assistant again declined to choose**". Entry 34: "12 of 12 picked before any analysis".

**Checkpoints failed or not met on the first try**

- Entry 2, 2026-11-23: "**Checkpoint failed on first try:** 'every item installed' is false (renv, janitor missing). Caught by the check itself."
- Entry 9, 2026-11-23: "**Partly failed:** expected 1,038 records and 923 active rows from the kickoff notes; found 1,068 records and 923 active." (Entry 10: "Gap explained and verified against the data, not assumed.")
- Entry 11, 2026-11-23: "Mixed. Two of three searches could not open the publisher's key page (HTTP 403 or 429)."
- Entry 14, 2026-11-23: "**Checkpoint not met:** 'The final wording is yours.' The three statements in use are the assistant's drafts". Entry 35, same day: "'The final wording is yours': still not met (O-001)."
- Entry 15, 2026-11-23: "Checkpoint 'You downloaded the file yourself': **not met yet.**"
- Entry 21, 2026-11-23: "**Checkpoint failed:** expected 6 .xlsx files in `data/raw`; found 0".
- Entry 31, 2026-11-23: "**Checkpoint not met:** 'Fill in \"what I expect\" for every row, in a sentence, before running Prompt 6.2.'" Entry 33: "**Checkpoint still not met**".
- Entry 32, 2026-11-23: "**Failed on first try, caught by the check:** the first color pair for flagged months (pink against grey) came out at a distance of 7.1 under simulated deutan vision".
- Entry 40, 2026-11-24: "Did not go as planned. Brennan did not write the sentences; he changed the process (entry 41)."
- Entry 42, 2026-11-24: "**Layout failed on first try**, caught by the agent looking at the images: clipped legends, a clipped axis label, labels on top of lines, and then overlapping operator names after a first fix that wrapped them."
- Entry 45, 2026-11-24: "**Not compiled.** No LaTeX is installed on this computer, so the report has not been compiled anywhere yet."
- Entry 46, 2026-11-24: "**Failed on first try**, caught by the script or by the agent: the heat-map comparison stopped the script (a faulty comparison, values were equal); totals of dollars wagered were off by a few dollars because the page data were rounded to whole dollars (now cents); count axes showed fractions; a minus sign was misplaced; a brand name and an axis title were cut off at phone width."
- Entry 47, 2026-11-24: "**First run was not clean**: 2 mismatches and 87 without a source. All were faults in the audit itself".
- Entry 48, 2026-11-24: "**Failed on first try:** all 10 PNG figures differed, because the lockfile did not record the drawing package the project was using. Caught by the test."
- Entry 52, 2026-11-24: "One layout fault found in the compile log and confirmed by looking at the page: the by-operator table ran 121pt past the right margin, with its last column cut off."
- Entry 55, 2026-11-30: "Not done on the first try: no access."

**Assistant errors and faults, as recorded**

- Entry 12, 2026-11-23: "**Assistant error, caught by the assistant about 25 minutes late.** In entries 6 and 9 the assistant fetched the Michigan page and six workbooks by script, as the master prompt suggested trying, before reading the site's terms. Those terms prohibit scripted access."
- Entry 23, 2026-11-23: "Caught by the assistant: the browser saves four files under slightly different names than the script expected (spaces for hyphens); the script's list was corrected."
- Entry 4, 2026-11-23: "One shell error on the first try (a variable name reserved by the shell); fixed and rerun by the agent."
- Entry 36, 2026-11-23: "Caught by the assistant: correlations between 'first active month' and any prior-month variable cannot be computed (a first month never has a prior month)".
- Entry 39, 2026-11-23: "Caught by looking at the images: titles and captions ran off the edge; wrapped in the style file."
- Entry 45, 2026-11-24: "Caught by the agent on rereading its own draft: five claims with no source in the project (removed), a summary over 250 words (cut to 244), and two tables never referred to in the text (fixed)."
- Decision log D-022, 2026-11-23: "The unverified 10 percent floor is dropped." (The figure was in the assistant's first draft of the prescriptive statement.)
- Entries 32, 42, 46, 47, 48 and 52 are quoted above.

**Departures from a course card, and shortfalls, as recorded**

- Entry 7, 2026-11-23: "the course card says 'Do not choose for me'; the shortlist was chosen by the assistant at Brennan's direction".
- Entry 13, 2026-11-23: "the course card says not to declare a winner; the assistant kept the score table neutral but marked a recommended option in the question".
- Entry 30, 2026-11-23: "the course step is 'Edit the plan: delete sub-questions you do not care about, add ones the assistant missed.' Brennan did not edit the list."
- Entry 34, 2026-11-23: "the course asks for a sentence each; these are picks from options the assistant wrote, and the one-line reasons shown were the assistant's." Entry 38: "Same shortfall as the exploration expectations".
- Entry 43, 2026-11-24: "Prompt 6.3 is meant to challenge Brennan's own sentences and ran on the assistant's drafts; the trials were not opened by Brennan."
- Entry 44, 2026-11-24: "the hand arithmetic was done after the run, not before, because the case values were changed to round numbers just before running."
- Entry 48, 2026-11-24: "the card says to fix nothing until Brennan has seen the list; the agent listed the one problem in the record, fixed it and reran."
- Entry 50, 2026-11-24: "**Not checked:** the michigan.gov link [...], a private window, and a real phone."

**Times sent back to an earlier part**

- Entries 16, 17 and 18, 2026-11-23: three loops back from the Part 2 data gate. The log's result column is blank for all three; what was tried, why it failed and what changed are in `documentation/proposal.md`, section 6.
- Entry 35, 2026-11-23: the statements from Part 1 were revised (version 2) after the data gate and the exploration plan.
- Entry 53, 2026-11-24: three corrected uploads to Overleaf after the first compile.

## What the record shows Brennan supplied

From the decision log, by who decided:

- Decided by Brennan (17 of 28): D-001, D-002, D-003, D-008, D-009, D-012, D-013, D-014, D-015, D-016, D-018, D-019, D-020, D-022, D-023, D-024, D-028. For D-018, D-022 and D-023 the log adds that his choices matched the assistant's recommendation.
- Decided jointly (3): D-006, D-007, D-027.
- Decided by the assistant (4): D-004, D-005, D-011, D-017.
- Decided by the assistant because Brennan handed the choice over (2): D-010 ("Up to your discretion, whichever are the best options"), D-021 ("Up to you, the goal is to get an A on this project.").
- Provisional choices by the assistant, waiting for Brennan (2): D-025 (which six findings became figures), D-026 (the three scenario cases).

Also on record: Brennan downloaded the six raw workbooks himself (entry 23); he picked the 12 expectations and 6 expected slope directions before any analysis (entries 34, 38); he signed in to Overleaf himself (entry 56).

Not yet on record as his: any sentence of the problem statements, "what I found", the model interpretation, or the report text. Those exist only as the assistant's labeled drafts (`process/assistant_drafts.md`); the `authored/` folder has not changed since 2026-11-23.

## Other records

- **Wrangling log:** 18 entries, each with rows before and after; the accounting closes at 923 rows (1,956 - 888 - 30 - 114 - 1). The cleaning script stops if any step differs from the plan; entry 27 records "Passed on first run."
- **Commit history:** 25 commits before today, all on two days: 13 on 2026-11-23 and 12 on 2026-11-24. There are no commits and no log entries from 2026-11-25 to 2026-11-29.
- **Questions log:** 77 questions put to Brennan, with his answers word for word (`process/questions_log.md`).
- **Subagent prompts:** 3, all in Part 2 (`process/agent_prompts/001` to `003`).

## Three counts to check yourself (course step: "Check three counts from Prompt 13.1 against the prompt log")

1. Exploratory analysis, asked again 3 times: read entries 31, 33 and 34.
2. The static report, 3 first-try failures: read entries 45, 52 and 55.
3. Checking data viability, 3 loops back: read entries 16, 17 and 18 and section 6 of the proposal.

## Addendum, 2026-12-02: entries 57 to 61

The counts and totals above cover entries 1 to 56, except the row "Preparing the presentation", which was "no record" until entries 58 and 59 existed and was filled in on 2026-12-02. The entries logged since:

- Entry 57, 2026-11-30 (the tally itself; not one of the fifteen tasks): "**Wrong on the first try, caught by the agent's own check:** the tally said 24 entries came from Brennan; a script count of the log's Source column gives 28."
- Entry 58, 2026-11-30 (preparing the presentation, from Brennan): "PowerPoint file".
- Entry 59, 2026-11-30 (preparing the presentation, run by the assistant): "**Cue check failed on first try**, caught by the script: one cue had five words". Also: "**Not done:** Prompt 12.3 is a live question-and-answer session".
- Entry 60, 2026-12-02 (from Brennan; touches refining the problem statements, exploratory analysis, regression models and both reports): all 28 questions of the final writing pass, Q-079 to Q-106, were answered by keeping or confirming the assistant's draft. No draft was changed. "The checkpoints that ask for his own words (1, 6, 8, 10) are **not** met by keeping a draft".
- Entry 61, 2026-12-02 (both reports, run by the assistant): "Passed on the first try."

Still true for entries 57 to 61: the record contains no entry in which Brennan caught an error of the assistant's.

Addendum for entries 62 to 64 (2026-12-02):

- Entry 63 (refining the statements, regression models): "**Errors of the assistant's found in its own draft text**, caught by the reviewer subagent and confirmed on the data by the lead agent". Brennan had already kept that text.
- Entry 64 (regression models, both reports): "**Failed on first try**: the number audit found two typed digits". Also: "The phone-width defect had been live since an earlier version and was missed by the earlier phone-width check".

Still true for entries 62 to 64: the record contains no entry in which Brennan caught an error of the assistant's.

Addendum for entry 65 (2026-12-02, static report and figures): "**The first PDF was rejected by the assistant on reading it**". Also: "These figure faults came from an earlier version and had passed the assistant's earlier reviews of the figures."

Addendum for entries 66 to 68 (2026-12-02):

- Entry 66 (static report): "**Missed on first try**: the first pass ended on page 16 with half of page 8 empty."
- Entry 67 (static report, Overleaf housekeeping): "Nothing was deleted for good."
- Entry 68 (the blank worksheet; not one of the fifteen tasks): "the rating buttons first drew a stray circle, caught by the assistant looking at the pages".

Still true for entries 65 to 68: the record contains no entry in which Brennan caught an error of the assistant's.
