# 008 · Process · Bring the rubric tracker up to date (separate session, own branch)

Saved before launch, 2026-12-07. Started as a separate Claude Code session in its own git worktree, at Brennan's request.

## Brief, word for word (the full folder path is replaced by "[the project folder]")

**Context.** You are working on Brennan Martin's BUAN 314-370 course project, in your own git worktree of [the project folder]. Read `CLAUDE.md` first and follow it. `documentation/process/rubric_tracker.md` lists every graded requirement with a status, evidence and notes; "nothing counts as done without evidence in that table". Many rows are stale as of commit a539699 (2026-12-07). For example: C17 says the prompt log is "todo" though `documentation/prompt_log.md` has 77 entries; C14 says commits continue "to 2026-12-01"; C15 says README links are still to finish; R7 names Overleaf project (7) but the current PDF was compiled 2026-12-07 as project (8) with 0 errors and 0 warnings, 21 pages; P1.2 to P1.4, P2.5, P2.6 and P3.3 still say "working draft" though the statements were finalised on 2026-12-07 (decision D-035, `authored/problem_statements.md`). The course requirements are in `reference/BUAN_314_370_PROJECT_INSTRUCTIONS.html` (read only; never publish it).

**Ask.** Check every row whose status is not "met" against what is in the repository now, and update its status, evidence and notes to the truth: "met" only where a file, commit or log entry shows it (name it); keep rows that need Brennan's own action open, with owner Brennan and the exact action. Add a line under the title: "Last checked 2026-12-07 against commit a539699."

**Constraints.** Edit only `documentation/process/rubric_tracker.md`. Do not change the quoted requirement text. Leave these rows exactly as they are, because other work is changing them today: R4, R5, R6, C8, C16, P6.2, P7.5, P8.6, P9.1, P10.4. Do not mark anything met because it is likely; if you cannot find evidence, leave the status and say what is missing. Do not edit any log; put the prompt-log row you would add in your final report. Commit on your own branch with a plain-English message ending `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Do not push or merge.

**Verify.** Report: the number of rows changed, each row's old and new status, the evidence named for each newly "met" row, and the list of rows still waiting on Brennan.

## Result

Finished 2026-12-07 on branch `claude/tracker-cleanup-c2e0ac` (commit 4777f95): 61 rows edited, 23 newly met, each with its evidence named. Reviewed and merged with Brennan's approval (Q-140). It also flagged that no table gives the no-tax share by sportsbook.
