# Problems listed in the statements and the model reading (course Prompts 1.4 and 8.5)

Run on 2026-12-02 by a separate AI reviewer (prompt: `process/agent_prompts/004_p8_critique_statements_and_models.md`), condensed here by the lead agent. Problems only; nothing is rewritten. The text reviewed is the AI assistant's, kept unchanged by Brennan (D-030). **Part 1 (the statements) has not been changed: those are Brennan's to rewrite. Part 2 was corrected by the assistant on 2026-12-02 with Brennan's approval (D-032); see the last section.**

## Part 1. The three problem statements (README)

**Descriptive, 7 problems.** A classmate could name the row.
1. "how often": no unit (share of sportsbook-months, with the count).
2. "how much free play": does not say which summary (median, mean or total).
3. "lean hardest": vague; needs a ranking on a named statistic.
4. "reliance is fading": vague; needs a change in a named statistic between named years.
5. "paid no state tax": not defined for tribal operators, who make a "payment"; the column leaves out the City of Detroit's share.
6. "to learn which sportsbooks": says what the Board will know, not what it will do differently.
7. "sportsbooks" and "operators", "free play" and "free-bet promotions": two names each for one thing, and a deduction can be claimed in a later month.

**Predictive, 4 problems.** A classmate could name the row.
1. "each sportsbook": no state, number of operators or period.
2. "At the start of each month": last month's totals do not exist until they are reported; no date is given.
3. "flagged": no rule or threshold, and not said which of the two estimates does the flagging.
4. "first": no ranking variable.

**Prescriptive, 5 problems.** A classmate could name the row only by inference.
1. The value part is missing: collecting the most tax is the objective, not what changes for the Board.
2. "the most state and city tax": no unit or period.
3. No place or period; "the Legislature", "state" and "city" are unnamed.
4. "Given those estimates": the estimates are per $100 wagered and a yes or no; the cap is a percent of gross receipts, which neither estimate predicts.
5. "actually deducted": no period for the median, and no rule for months with zero or negative gross receipts (the codebook reports 50 negative months).

Total: 16. Not counted: the README names "the Michigan Gaming Control Board, or a state lawmaker" while the statements name only the Board; and if sportsbooks do not change what they do, the lowest allowed cap always collects the most tax, so the constraint alone sets the answer.

## Part 2. The reading of the two models

All six slopes are stated with the right number and units: 0.4975, -0.0323, 0.1308 (Model 1); 0.7353, -0.0771, -0.0084 (Model 2). Percentage points read as percent: none. Claims that new cases will be predicted as well: none.

**"Holding the others fixed" stated loosely, 2.** `06_models.tex`, both commercial sentences: "the same history" is wider than the two predictors held fixed.

**Association read as cause, 1 (in both files).** "goes with those two things in this model, not with type itself": one of the two is last month's value of the target, which already carries any lasting difference between types, so the model cannot rule type out.

**Other sentences the estimates do not support, 7.**
1. "it is not followed by a pullback", "heavy free play carries over": the slope carries over about half. Of the 96 months after a month at $9 or more, 73 were lower. *(Recounted by the lead agent: 96 and 73.)*
2. "free play is heaviest early", "fits the launch pattern": true for tribal sportsbooks only. Commercial medians are 3.43 in months 1 to 6 (18 rows) and 4.15 at 49 or more. *(Checked: eda_10.)*
3. "the model shows no difference between the types" (Model 2): -0.8 points with a standard error of 2.9 means it cannot tell, not that there is none.
4. The three cases in `06_models.tex`: the sentences leave out inputs that drive the prediction (tax status last month) and name ones that are not in that model.
5. "the sportsbook has no month before it in the data": true for 15 of 17 rows; the other two are first months after a pause (Hannahville, December 2025; Little Traverse Bay Bands, April 2026). *(Checked.)*
6. "the strongest correlation" (0.59): lump deduction is higher at 0.76; true only among variables known beforehand. *(Checked: eda_12c.)*
7. "all known before the month starts": last month's figures are not complete until after it ends and is reported. No reporting date was found in the project's files.

## What was done about Part 2 (added 2026-12-02)

| Problem | Correction |
|---|---|
| "the same history" (2) | Now names the two predictors held fixed |
| "not with type itself" | Now says the model cannot rule type out, and why |
| "carries over" / "not followed by a pullback" | Now says about half of a difference shows up again |
| "fits the launch pattern" | Now limited to the tribal sportsbooks; the commercial medians are given |
| "shows no difference between the types" | Now says the model cannot tell |
| The three cases | Each sentence now names the inputs that model uses, read from `model_scenarios.csv` |
| "no month before it in the data" | Now "no row in the month just before (its first month, or its first month after a pause)" |
| "the strongest correlation" | Now "among the variables known beforehand" |
| "all known before the month starts" | Now defined as using no figure from the predicted month, with the reporting delay stated. The phrase itself stays in the heat map's title, its text and one table, with that meaning. |

Not changed, because it is a recommendation and not model text: `07_findings.tex`, item 3, expects heavy free play from any new operator, while the pattern behind it was seen for tribal sportsbooks only.
