# Drafts for the approval pass (2026-12-07)

Proposed by a drafting subagent (prompt `agent_prompts/006_p14_draft_approval_pass.md`); it changed no file. What Brennan approved is in the questions log from Q-141 on.

I checked 48 passages against `output/tables/`. My proposals: keep 23 as they stand, correct 25, and add 3 new sentences. One promise in the final statements cannot be answered: no table gives the share of no-tax months for each sportsbook. I changed no file.

Most corrections add the count behind a share or median that is missing. Every count I add is already in a table. The rest fix a few wrong or overstated claims.

## A. "What I found" (`documentation/eda_plan.md` and section A of `documentation/process/assistant_drafts.md`)

| # | Brennan's pick | Did the finding match? | Proposal |
|---|---|---|---|
| 1 | "Two clusters" | **No.** The finding is one bunch with a long tail, which is the option he did not pick. | Corrected (below) |
| 2 | "Under 10%" | No. 449 of 923 (48.65%). | KEEP. Checked against eda_02, both rows. |
| 3 | "50% to 70%" | No. 77.22% falls in "70% to 85%". | KEEP. Checked against eda_03: shares, running share and months. |
| 4 | "Big brands more" | Mostly no. | KEEP. Checked against eda_04: medians and months for all five sportsbooks named. |
| 5 | "Rose" | No. It fell. | KEEP. Checked against eda_05: 2021, 2023 and 2026, medians and months. |
| 6 | "Commercial higher" | Barely. | Corrected: verdict only |
| 7 | "More in bigger months" | No, except the smallest band. | Corrected: missing counts |
| 8 | "More common for tribal" | **Yes**, the only full match. | KEEP. Checked against eda_08 (404/713 and 45/210). |
| 9 | "Rose" | No. It fell for tribal sportsbooks and swung for commercial ones. | Corrected: missing counts |
| 10 | "High at launch, then drops fast" | Yes for tribal, no for commercial. | Corrected: small groups not flagged |
| 11 | "Not at all" | Partly. | KEEP. Checked against eda_11 and eda_11c. Open item: no table gives the count behind the 2021 median without the flagged months ($4.66). That count is UNVERIFIED. |
| 12 | "Size of the sportsbook" | No. Last month's value, not size. | Corrected: wrong size variable |

Several findings differ from his pick: 1, 2, 3, 5, 7, 9 and 12 clearly. Only 8 matches outright. Because of the change to 1, the summary line in section A of `assistant_drafts.md` should list row 1 under "clearly" instead of "in part".

**Proposed text:**

- **1.** "...up to $121.84. The 122 months under $1 (13.28%) are about as many as the next two $1 bands (117 and 109), so they do not stand apart as a second group. Matched what he expected? No. One bunch with a long tail, not two clusters."
  - Why: the bins in eda_01b show no gap, so "sign of a second group" claims more than the table shows.
- **6.** Verdict becomes: "Barely. Higher at the median ($3.88 against $3.65), lower at the mean ($4.73 against $5.32)."
  - Why: the $0.23 is a subtraction and is not in any table.
- **7.** "...the three larger bands are nearly level ($3.67 over 349 months, $3.89 over 324 and $3.88 over 100)."
- **9.** "...with a bump back to 69.03% in 2024 (78 of 113). For commercial sportsbooks it swung: 0% in 2022 (0 of 36) and 2026 (0 of 30), 55.56% in 2024 (20 of 36)..."
- **10.** "...but the first two bands hold only 18 months each, fewer than 30."
- **12.** Replace "Size is near zero (-0.07, 919)" with "Last month's size is near zero (-0.08, 903 months)."
  - Why: the sentence is about things known before the month starts. This month's size is not known then; last month's size is.

## B. Reading of the two models

All slope units are right:
- Model 1 is read in dollars per $100 wagered: 50 cents, 3 cents or $0.39 a year, and $0.13 with a standard error of $0.44.
- Model 2 is read in percentage points: 73.5, 7.7, and 0.8 with a standard error of 2.9.

Both versions say the fit was measured on the rows used to fit. All numbers match `model1_estimates`, `model2_estimates`, `model_fit`, `model1_error_summary`, `model_rows_left_out` (3 + 3 + 17 = 23) and `model_scenarios`.

**KEEP (6):**
- In `06_models.tex`: the opening paragraph and target lines, the Model 1 slope paragraph, the three cases, and the closing line.
- In the page: the opening paragraph and the note under the cases.

**Corrected (6):**
- **`06_models.tex` line 22:** "...large beside the median of $3.71 across all 919 months with a value." Also add "(measured on the 900 rows used to fit)" after R-squared.
- **`06_models.tex` line 51:** "the gap in Section 4 (404 of 713 tribal months, 56.66%, against 45 of 210 commercial, 21.43%)".
- **`06_models.tex` line 53:** "Always guessing the more common outcome, that tax was paid, would be right for 469 of 906 months (51.8%)."
- **`docs/index.html` line 193, two fixes:**
  - "Each extra month of age goes with about 3 cents less free play per $100, holding the other two fixed; I expected more." The current text drops the units.
  - "846 of the 900 predictions (94%) land within $5".
- **`docs/index.html` line 215:** "...goes with a predicted probability about 7.7 percentage points lower." The noun is missing now.
- **`docs/index.html` line 216:** "...would be right for 469 of 906 months (51.8%)."

## C. Findings, recommendations and limitations

**KEEP (11):**
- The opening paragraph of the summary.
- Recommendations 4 and 5.
- In `08_limitations.tex`: Coverage, Measurement, Small groups, What description cannot establish, The models, and Provenance. On small groups, I checked every table: the two commercial age bands of 18 months are the only groups under 30. The 2026 commercial group has exactly 30.
- In `09_next_steps.tex`: the testing paragraph and the "needs" paragraph. The "BUAN 381" and "same companies" claims cannot be checked against any table.

**Corrected (13):**
- **`01_summary.tex` line 8:** add the counts: 919 months; 81 months (8.81%); 449 of 923; 88 of 119 and 19 of 97; 71 and 166 months. Change the brands clause to: "the three biggest brands hold 77% of all dollars wagered; FanDuel and DraftKings sit near the median and BetMGM is third highest ($4.39, 70 months)."
  - Why: eda_04 puts BetMGM third of 15, so "all three sit near the median" overstates it.
- **`01_summary.tex` line 10:** "...correctly in 813 of 906 months (89.7%), against 469 (51.8%) for always guessing..."
- **`01_summary.tex` line 12:** "Recommendation: each month, review first the sportsbooks with a predicted probability of no tax of 0.5 or more, highest first, which puts small sportsbooks that paid no tax last month at the top; track lump deductions separately; and collect free play issued by month before studying any cap."
  - Why: this lines it up with the predictive statement. "Small sportsbooks that paid no tax last month" follows from the signs of the slopes in model2_estimates.
- **`07_findings.tex` line 5:** add "(919 months with a value)" and "81 months (8.81%)".
- **`07_findings.tex` line 7:** "In 449 of 923 sportsbook-months (48.65%), and far more often for tribal operators (404 of 713, 56.66%) than for commercial ones (45 of 210, 21.43%)."
- **`07_findings.tex` line 9:** "FanDuel, DraftKings and BetMGM take 77.22% of the wagering. FanDuel ($3.83) and DraftKings ($3.54) sit near the median and BetMGM is third at $4.39 (70 months each). The highest medians belong to two smaller tribal sportsbooks, at $6.34 (70 months) and $5.13 (66 months) per $100."
- **`07_findings.tex` line 11:** add counts (71 and 166; 88 of 119 and 19 of 97). End with: "...and 20 of their 45 no-tax months came in 2024 and 15 in 2025." Also add new sentence (a) from section D.
- **`07_findings.tex` line 15:** "...enough to call 813 of 906 months (89.7%) correctly on the months it was fitted to. The first model's typical miss of $5.46 is larger than the median itself ($3.71, 919 months), and 12 of the 18 months that came in more than $10 above its prediction are lump-deduction months..."
  - Why: "its 18 largest misses" is wrong. Two more months missed by over $10 in the other direction.
- **Recommendation 1:** "Each month, review first every sportsbook whose predicted probability of no tax is 0.5 or more, highest first. Paying no tax last month raises that probability by about 73.5 percentage points and a larger month lowers it, so small sportsbooks that paid no tax the month before come first."
- **Recommendation 2:** "...$5.18 per $100 (919 months); without them it is $4.31 (899). Knowing which months of promotion each lump belongs to would show where that free play was actually given."
  - Why: the counts were missing, and the claim that this "would remove most of that noise" has no table behind it.
- **Recommendation 3:** "Watch launches. Tribal sportsbooks deducted $9.05 per $100 in their first six months (71 months), against $2.52 after four years (166); commercial ones did not ($3.43, only 18 months). The one relaunch in the data, Little Traverse Bay Bands under Bet365 in April 2026, was flagged for lump deductions in its first two months back ($76.93 and $57.25 per $100)."
  - Why: "should be expected" is stronger than the data allow, and the rebrand claim had no support. The relaunch date comes from workbook note 3 in `documentation/data_audit.md`.
- **`08_limitations.tex`, Who is missing:** "Three operators stopped offering internet sports betting (August 2023, February 2024, April 2024), and their months after stopping are absent; one, Little Traverse Bay Bands, came back in April 2026 under a different brand, and Hannahville paused for part of 2025."
  - Why: "their later months are absent" is wrong, because the 2026 months for Little Traverse Bay Bands are in eda_11b. Sources: `data_provenance.md` (the "Known limits" row) and `data_audit.md` (workbook notes 3 to 6).
- **`09_next_steps.tex`, prescriptive paragraph:** "...the single cap... that the Board should recommend to the Michigan Legislature. The objective is to collect the most state and Detroit city tax per year. The constraints are one cap for every operator, and no cap below the share of gross receipts that the median sportsbook-month deducted from 2021 to 2026, counting only months with positive gross receipts."
  - Why: the current version leaves out "per year", "Detroit" and the positive-receipts condition from the approved statement. No table holds that median share, so no number is given.

## D. Promises in the three final statements

1. **"By sportsbook, operator type and year."**
   - Free play is answered by sportsbook (`05_exploration.tex` line 27 and the Appendix D operator table, eda_04), by type (line 47, eda_06) and by year (line 37, eda_05).
   - The no-tax share is answered by type (line 51, eda_08) and by year within type (line 51 and the Appendix D no-tax table, eda_09).
   - **Gap: no table gives the share of no-tax months for each sportsbook.** `explorer_checks` has FanDuel only, with flagged months left out. I cannot draft that sentence without new analysis, so I have not. Brennan should decide whether to add that table.
2. **"Whether the median has fallen since 2021."** `05_exploration.tex` line 37 and page line 151 answer it, but the findings section and the summary do not. New sentence (a) for `07_findings.tex`: "The median has fallen since 2021: from $5.79 per $100 in 2021 (154 months) to $3.09 in 2026 (127 months, January to October)." Source: eda_05, rows 2021 and 2026, columns "Median" and "Months with a value".
3. **"Highest first."** Nothing in either report answers it. New sentence (b) for the cases section: "Ranked highest first under the 0.5 rule, staff would review the small tribal sportsbook (0.9122) before the new tribal one (0.8889), and would leave the large commercial sportsbook (0.0278) off the list." Source: `model_scenarios`, column "Model 2: predicted probability". No table ranks the real 15 sportsbooks for a coming month; making that list would be new analysis.
4. **The 0.5 rule.** `06_models.tex` line 53 gives the accuracy at 0.5 but does not say what the review list would contain. New sentence (c): "Applied to the 906 months, the 0.5 rule would have put 444 sportsbook-months on the review list; 394 of them paid no tax, and 43 months that paid no tax would have been left off." Source: `model2_classification_table`, Total row by "Predicted yes" (444); "Actual: yes" by "Predicted yes" (394); "Actual: yes" by "Predicted no" (43).

## Problems outside the passages I was asked to check
- **Says more than the data show about cause:** page line 151 says "The drop comes from tribal sportsbooks getting older", and `05_exploration.tex` line 39 says the figure "shows where the drop comes from". Yet 14 of the 15 first months fall in 2021, so age and calendar year cannot be separated.
- `05_exploration.tex` line 7 and page line 118 repeat the "second group" claim from sub-question 1.
- Several shares on the page have no counts (lines 158 and 160).

## Verify
- **Passages checked: 48.** 12 "what I found", 12 model passages and 24 findings, recommendations and limitations passages.
- **KEEP: 23. Corrected: 25. New sentences drafted: 3.**

Where each corrected or new number comes from:

- **eda_01:** Rows with a value 919; Rows at $10 or more 81; share 8.81.
- **eda_01b:** "$1 to under $2" 117; "$2 to under $3" 109.
- **eda_02:** "Yes" 449 of 923.
- **eda_04:** median and months for:
  - MGM Grand Detroit: 4.39 and 70
  - MotorCity: 3.83
  - Bay Mills: 3.54
  - Lac Vieux Desert: 70 months
  - Hannahville: 66 months
- **eda_05:** median and months for 2021 (5.79, 154) and 2026 (3.09, 127).
- **eda_07b:** Months with a value 349, 324 and 100.
- **eda_08:** tribal 404 of 713; commercial 45 of 210.
- **eda_09:**
  - tribal 2021: 88 of 119
  - tribal 2024: 78 of 113
  - tribal 2026: 19 of 97
  - commercial 2022: 0 of 36
  - commercial 2024: 20
  - commercial 2025: 15
  - commercial 2026: 0 of 30
- **eda_10:** tribal "1 to 6" 71 months; tribal "49 or more" 166; commercial "1 to 6" median 3.43 and 18 months.
- **eda_11:** "Without the 21 lump-deduction months", Months with a value 899 and Mean 4.31.
- **eda_11b:** Little Traverse Bay Bands, 2026-04 (76.93) and 2026-05 (57.25).
- **eda_12c:** Free play by "Prior month: size": -0.08 over 903 rows.
- **model1_error_summary:** "Errors within $5 either way (rows)" 846.
- **model2_classification_table:** 813, 444, 394, 43, and the "Actual: paid tax (no)" total of 469.
- **model2_estimates:** prior_paid_no_tax 0.7353, read as 73.5 points.
- **model_scenarios:** Model 2 predictions 0.0278, 0.9122 and 0.8889.

Seven of these numbers have no key yet in `report_numbers.csv`: 117, 109, 899, 444, -0.08 with 903, 76.93 and 57.25. Each would need a key added in `scripts/08_report_numbers.R`, or the number audit will flag it as typed by hand.
