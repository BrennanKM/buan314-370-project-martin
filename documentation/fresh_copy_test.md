# Fresh-copy test

Course Prompt 9.3, run by the AI assistant on 2026-11-24. The question: does the repository on GitHub, by itself, reproduce every output?

## What was done

1. A fresh copy of `github.com/BrennanKM/buan314-370-project-martin` was downloaded into a new temporary folder outside the project.
2. Following the README: the six raw workbooks were placed in `data/raw`, `renv::restore()` installed the packages from the lockfile into the copy's own library, and `Rscript scripts/run_all.R` ran.
3. Every output file of the copy was compared with the same file in the project, byte for byte (PDF files also with the creation date they store set aside).

One thing was copied from the working folder into the fresh copy, and the README step it stands in for is a manual one: the six raw workbooks. The State's site terms do not allow a script to download them, so the README has the reader download them by hand. For the test they were copied from the project's `data/raw`. The first script in the run checks each against its recorded checksum, and all six matched. Nothing else was copied.

## First run (commit 8837c27): failed

The copy ran from start to finish with no edits (38 packages restored, 13 scripts, 13.5 seconds, number audit clean). The comparison:

| Kind of output | Files | Result |
|---|---|---|
| Processed data, tables, generated documentation, web page and its data, LaTeX numbers and tables | 63 | identical |
| Figures as PDF | 19 | identical except the creation date stored inside the file |
| Figures as PNG | 10 | **different** |

Problem list (one problem): all 10 PNG figures differed in their bytes. Same picture, same size in pixels, different drawing. Cause: the plotting function picks the `ragg` drawing package when it happens to be installed and another one when it is not. The project's library had `ragg` (it came with the tidyverse install); the lockfile did not list it, because no script named it, so the fresh copy did not have it.

## Fix

`scripts/00_style.R` now names the PNG drawing package (`ragg`) in `save_figure`, and `renv.lock` records it with the three packages it needs (commit 20d26b7). The PNG files in the project did not change.

## Second run (commit 20d26b7): passed

A second fresh copy, same steps: 42 packages restored, 13 scripts in 13.7 seconds, 11 of 11 data tests passed, number audit clean (0 mismatches, 0 without a source).

| Kind of output | Files | Result |
|---|---|---|
| Processed data (`data/processed`) | 1 | identical |
| Tables (`output/tables`) | 41 | identical |
| Figures as PNG (`output/figures`) | 10 | identical |
| Figures as PDF (`output/figures` and the copies in `report/static/figures`) | 19 | identical except the creation date stored inside the file |
| Web page and its data (`docs/index.html`, `output/page_data.json`, `output/palette.json`) | 3 | identical |
| LaTeX numbers and tables (`report/static`) | 12 | identical |
| Generated documentation (audit, wrangling log, codebook, codebook rules, checksum record, number audit) | 6 | identical |
| **Total** | **92** | **73 identical; 19 identical except a stored date; 0 different; 0 missing** |

File-by-file list: `output/tables/fresh_copy_comparison.csv`.

## Third run (commit a539699, 2026-12-07): failed

The final fresh-copy test, same steps, from a new `git clone` of GitHub.

What failed: `renv::restore(prompt = FALSE)` installed 39 packages as ready-built (binary) packages, but `systemfonts` 1.3.4 was built from its source code and failed at the link step (`ld: library 'freetype' not found`). `textshaping` and `ragg` depend on it and failed too, so renv rolled the whole restore back. `Rscript scripts/run_all.R` then stopped at `01_verify_raw.R` with "there is no package called 'digest'". No outputs were made, so there was nothing to compare.

Why: CRAN published `systemfonts` 1.3.5 on 2026-12-03, four days before the run. CRAN offers ready-built Mac packages only for the newest version of each package (checked 2026-12-07: its Mac index for R 4.6, `bin/macosx/sonoma-arm64/contrib/4.6`, lists `systemfonts` 1.3.5 only). The older 1.3.4 that `renv.lock` pins is kept only as source code in CRAN's archive, so renv had to build it, and building it needs the FreeType library, which a standard Mac does not have. The project's own library works because it installed the CRAN binary of 1.3.4 on 2026-11-21, while that was still the newest version.

The fix (commit on branch `claude/fresh-copy-fix-dc68a6`): `renv.lock` now names Posit Package Manager's dated copy of CRAN, `https://packagemanager.posit.co/cran/2026-12-01`, instead of `https://cloud.r-project.org`. Nothing else in the lockfile changed: same 43 packages, same versions. Checked before the change:

- That copy's Mac index for R 4.6 lists all 43 locked packages at exactly the locked versions, for both Apple-silicon Macs (`sonoma-arm64`) and Intel Macs (`big-sur-x86_64`). 0 mismatches on either. (The 2026-11-21 copy was one short: it did not yet have `systemfonts` 1.3.4.)
- The three packages it serves (`systemfonts_1.3.4.tgz`, `textshaping_1.1.0.tgz`, `ragg_1.5.2.tgz`) are ready-built: each holds its compiled library, and those libraries link only to libraries that ship with macOS (FreeType is built in).

The README's run step 3 now says where the packages come from and that no compiler is needed.

## Fourth run (commit ad5b408, branch `claude/fresh-copy-fix-dc68a6`, 2026-12-07): passed

Expected result, written before the run: the restore installs all 43 locked packages without building anything from source; all 13 scripts run; 11 of 11 data tests pass; the number audit reports 0 mismatches and 0 without a source; and the same 92 output files as the second run compare as 73 identical, 19 PDF figures identical except their stored creation date, 0 different, 0 missing. One risk, stated in advance: the three drawing packages now come from Posit's build rather than CRAN's, so the 10 PNG figures could differ if the two builds draw text differently. If they do, that is a failed checkpoint, not a pass.

Method: the branch was cloned with `git clone` into a new temporary folder outside the project, and the six raw workbooks were copied in from the project's `data/raw` (all six matched their recorded checksums). Then `renv::restore(prompt = FALSE)` and `Rscript scripts/run_all.R` were run, with no edits. The project's package cache is switched off (`use.cache: false`), so every package was downloaded into the copy's own library.

Result: matches the expected result.

- Restore: `renv` 1.3.1 installed itself, then 42 packages were downloaded and installed, every one of them as `[installed binary]`. 0 were built from source, including `systemfonts` 1.3.4, `textshaping` 1.1.0 and `ragg` 1.5.2. The restore took about 9 seconds.
- Run: all 13 scripts finished, in 15.8 seconds. 11 of 11 data tests passed. The number audit checked 450 numbers: 0 do not match their source, 0 have no source.

| Kind of output | Files | Result |
|---|---|---|
| Processed data (`data/processed`) | 1 | identical |
| Tables (`output/tables`) | 41 | identical |
| Figures as PNG (`output/figures`) | 10 | identical |
| Figures as PDF (`output/figures` and the copies in `report/static/figures`) | 19 | identical except the creation date stored inside the file |
| Web page and its data (`docs/index.html`, `output/page_data.json`, `output/palette.json`) | 3 | identical |
| LaTeX numbers and tables (`report/static`) | 12 | identical |
| Generated documentation (audit, wrangling log, codebook, codebook rules, checksum record, number audit) | 6 | identical |
| **Total** | **92** | **73 identical; 19 identical except a stored date; 0 different; 0 missing** |

The file-by-file result is the same as the second run's, so `output/tables/fresh_copy_comparison.csv` still holds it. A second check covered every file in the repository, not just the 92: after the run, Git found 19 files in the copy that differed from the commit (the 19 PDF figures) and no new files that Git tracks. Two things the run makes are kept out of Git and were not compared: the packages in `renv/library` and `report/overleaf_upload.zip`. The zip holds the PDF figures, so its bytes change with their dates.

The risk stated in advance did not happen. The PNG figures are byte-identical even though their drawing packages came from Posit's build, not CRAN's.

## Fifth run (commit ec35489, 2026-12-12)

Expected result, written before the run: a `git clone` of commit ec35489 into a new temporary folder, with the six raw workbooks copied in from the project's `data/raw`, restores every locked package ready-built (nothing compiled); all 14 scripts run with no edits; 11 of 11 data tests pass; the number audit reports 736 numbers, 0 mismatches and 0 without a source; and afterwards Git in the copy finds no tracked file changed except PDF figures whose only difference is the creation date they store. Anything else is a failed checkpoint.

Result: **passed**, as expected. `renv::restore()` installed all 42 packages as ready-built binaries ("Successfully installed 42 packages"); all 14 scripts ran with no edits in 17.2 seconds; 11 of 11 data tests passed; the number audit reported 736 numbers, 0 mismatches, 0 without a source. Git in the copy then found 19 tracked files changed, all PDF figures, and with their stored creation and modification dates set aside all 19 are identical to the commit; no other tracked file changed and no new tracked file appeared. The temporary folder is kept until Brennan says it may be deleted.

## What this test does not show

- It ran on the same computer as the project (same R, same operating system). A different computer has not been tried.
- The raw workbooks were copied, not downloaded again. The publisher revises the current year's workbook as months are added, so a later download of the 2026 file will not match its checksum (the README says so).
- PDF figures carry the time they were made, so they can never be byte-identical from one run to the next.
- The static report was not compiled in the copy (no LaTeX on this computer).
- It was run by the same assistant that built the project. The final gate repeats it with an independent checker after Brennan's writing pass.

## The temporary folder

Deleted on 2026-11-24 at 12:12 PT, after Brennan said to ("Yes, delete it"). It held the two fresh copies and four log files, about 310 MB. The file-by-file comparison is kept in `output/tables/fresh_copy_comparison.csv`.
