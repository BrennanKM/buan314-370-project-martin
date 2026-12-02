# Storyboard for the recorded talk

Course Prompt 12.1, run by the AI assistant on 2026-11-30. One idea per slide; every figure is a file from `output/figures`, the same files the report uses. This is an outline, not a script: it does not say what Brennan should say.

Slides: `presentation/free_play_slides_martin.pptx`, built by `presentation/build_slides.js`. Slide titles are short forms of the draft findings (`documentation/figure_titles.csv`); the wording is the assistant's, kept unchanged by Brennan (D-030). Slide 17 is left for Brennan to fill in from his own postmortem.

| Slide | Title (states a finding) | Figure | Seconds | Course segment |
|---|---|---|---|---|
| 1 | Free play and tax in Michigan's online sports betting market | none (title) | 20 | The decision and why it matters |
| 2 | Give away enough free bets, and a sportsbook owes the State nothing | three numbers, no figure | 100 | The decision and why it matters |
| 3 | Three problems; this project answers the first two | none (three cards) | 120 | Three problem statements |
| 4 | One row is one sportsbook in one month | none (numbers and four facts) | 120 | The data and where they came from |
| 5 | From 1,956 cells to 923 sportsbook-months; no extreme month removed | none (row counts as a flow) | 120 | Preparing the data |
| 6 | A typical month deducts $3.71 of free play per $100 wagered | fig01_free_play_spread | 60 | Findings |
| 7 | Three sportsbooks take 77% of all dollars wagered | fig03_share_of_wagering | 60 | Findings |
| 8 | The biggest brands are not the heaviest users of free play | fig04_free_play_by_operator | 60 | Findings |
| 9 | For tribal sportsbooks, free play fades as they get older | fig10_free_play_by_age_and_type | 60 | Findings |
| 10 | Tribal months with no tax fell from 74% to 20% | fig09_no_tax_by_year_and_type | 60 | Findings |
| 11 | Last month is the best clue to this month | fig12_correlation_heatmap | 40 | Predictive models |
| 12 | Model 1 misses free play by $5.46 on a median of $3.71 | fig_m1_predicted_vs_actual | 40 | Predictive models |
| 13 | Model 2 calls 89.7% of months correctly | fig_m2_predicted_probability | 40 | Predictive models |
| 14 | Live: one question, answered in the explorer | none (switch to the browser) | 120 | Live look at the interactive report |
| 15 | Review first the small sportsbooks that paid no tax last month | none (three actions) | 50 | Recommendation, limitations, next steps, postmortem |
| 16 | How far to trust it, and what comes next | none (two short lists) | 50 | Recommendation, limitations, next steps, postmortem |
| 17 | Working with the AI assistant: my postmortem | none (three boxes Brennan fills in) | 80 | Recommendation, limitations, next steps, postmortem |

**Total: 1200 seconds = 20 minutes.** The course allows 18 to 22 minutes.

## Seconds by course segment

| Segment | Course's minutes | This outline (seconds) |
|---|---|---|
| The decision and why it matters | 2 | 120 |
| Three problem statements | 2 | 120 |
| The data and where they came from | 2 | 120 |
| Preparing the data | 2 | 120 |
| Findings | 5 | 300 |
| Predictive models | 2 | 120 |
| Live look at the interactive report | 2 | 120 |
| Recommendation, limitations, next steps, postmortem | 3 | 180 |

## If the talk runs long or short

- **Cut first if long:** slide 7 (three sportsbooks take 77% of wagers). It is context for slide 8, and its one number can be said over slide 8. That saves 60 seconds.
- **Say more if short:** slide 9 (free play by age) has a second story in its left panel, the commercial sportsbooks staying level; and slide 14, the live look, can take a second question.

## Before recording

- Fill in slide 17 from your postmortem, then export the slides as a PDF into `presentation/` (in Keynote: File, Export To, PDF).
- The live look on slide 14 uses the explorer at https://brennankm.github.io/buan314-370-project-martin/ . What it should show for "Tribal only, 2021 to 2021" is in `output/tables/explorer_checks.csv`.
- If you change a figure title or any wording, rebuild: `NODE_PATH=scratch/slides_build/node_modules node presentation/build_slides.js`.
