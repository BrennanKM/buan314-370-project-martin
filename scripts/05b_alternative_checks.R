# 05b_alternative_checks.R
# Runs the checks listed in documentation/eda_alternatives.md (course Prompt 6.3):
# for each of the six findings, the other explanations for the pattern and one
# check on this data that tells them apart. Added 2026-12-12 (decision D-039).
# Numbers only: no interpretation. Every share and median comes with the count
# behind it, and any group with fewer than 30 rows is flagged.
#
# Reads:  data/processed/mgcb_operator_months.csv
# Writes: output/tables/eda_15_alternative_checks.csv (one row per check: the
#         finding's number as published and the same number under the check)

suppressPackageStartupMessages({library(dplyr)})

d <- read.csv(file.path("data", "processed", "mgcb_operator_months.csv"), stringsAsFactors = FALSE)
d$month_date <- as.Date(d$month_date)
flag <- d$lump_deduction == 1 | d$first_active_month == 1   # the same "flagged months" as the report and the explorer
r2 <- function(v) round(v, 2)
small <- function(n) ifelse(n < 30, "yes", "")
pct <- function(x) r2(100 * mean(x))
rows <- list()
add <- function(finding, alternative, check, measure, published, published_n, checked, checked_n, note = "") {
  rows[[length(rows) + 1]] <<- data.frame(Finding = finding, `Other explanation` = alternative, Check = check, Measure = measure,
    `As published` = published, `Rows behind it` = published_n, `Under the check` = checked, `Rows under the check` = checked_n,
    `Fewer than 30 rows` = small(checked_n), Note = note, check.names = FALSE, stringsAsFactors = FALSE)
}
fp <- d[!is.na(d$free_play_per_100), ]
fpf <- flag[!is.na(d$free_play_per_100)]

# ---- Finding 1: spread of free play per $100 ----
add("1", "Months at $10 or more are late lump claims, not that month's promotion", "Leave out the flagged months",
    "Share of months at $10 or more (percent)", pct(fp$free_play_per_100 >= 10), nrow(fp), pct(fp$free_play_per_100[!fpf] >= 10), sum(!fpf))
bands <- cut(fp$log10_handle, c(-Inf, 6, 7, 8, Inf), labels = c("under $1 million", "$1 million to under $10 million", "$10 million to under $100 million", "$100 million or more"))
for (b in levels(bands)) {
  v <- fp$free_play_per_100[bands == b]
  add("1", "Very small months produce extreme ratios", paste0("Within one size band: ", b),
      "Share of months at $10 or more (percent)", pct(fp$free_play_per_100 >= 10), nrow(fp), pct(v >= 10), length(v))
}
oy <- d %>% group_by(operator, year) %>% summarise(ratio = 100 * sum(free_play_deduction, na.rm = TRUE) / sum(handle), months = n(), .groups = "drop")
add("1", "The deduction claimed in a month need not be that month's free play (timing of claims)", "Each operator's yearly total deduction per $100 wagered, instead of monthly values",
    "Share at $10 or more (percent): months, then operator-years", pct(fp$free_play_per_100 >= 10), nrow(fp), pct(oy$ratio >= 10), nrow(oy),
    "Rows under the check are operator-years, not months")

# ---- Finding 3: share of all dollars wagered ----
top3 <- d %>% group_by(platform_latest) %>% summarise(h = sum(handle), .groups = "drop") %>% arrange(desc(h))
top3_share <- r2(100 * sum(head(top3$h, 3)) / sum(top3$h))
n_ops <- length(unique(d$operator))
full <- d %>% group_by(month_date) %>% filter(n_distinct(operator) == n_ops) %>% ungroup()
if (nrow(full) > 0) {
  t <- full %>% group_by(platform_latest) %>% summarise(h = sum(handle), .groups = "drop") %>% arrange(desc(h))
  add("3", "Some operators were active for fewer months", paste0("Only months in which all ", n_ops, " operators took wagers"),
      "Share of the three largest brands (percent)", top3_share, nrow(d), r2(100 * sum(head(t$h, 3)) / sum(t$h)), nrow(full),
      paste0(length(unique(full$month_date)), " months qualify; largest three: ", paste(head(t$platform_latest, 3), collapse = ", ")))
} else {
  add("3", "Some operators were active for fewer months", paste0("Only months in which all ", n_ops, " operators took wagers"),
      "Share of the three largest brands (percent)", top3_share, nrow(d), NA, 0, "No month has all operators")
}
t <- d %>% group_by(platform_as_listed) %>% summarise(h = sum(handle), .groups = "drop") %>% arrange(desc(h))
add("3", "The brand named is the latest one; some licenses changed brand", "Brand as printed on each year's sheet instead of the latest brand",
    "Share of the three largest brands (percent)", top3_share, nrow(d), r2(100 * sum(head(t$h, 3)) / sum(t$h)), nrow(d),
    paste0("Largest three: ", paste(head(t$platform_as_listed, 3), collapse = ", ")))

# ---- Finding 4: which operators deduct the most per $100 ----
med <- fp %>% group_by(operator_short) %>% summarise(m = median(free_play_per_100), n = n(), .groups = "drop") %>% arrange(desc(m))
big3 <- c("FanDuel", "DraftKings", "BetMGM")
brand_of <- d %>% distinct(operator_short, platform_latest)
big_ranks <- function(tab) paste(sprintf("%s %d", big3, match(brand_of$operator_short[match(big3, brand_of$platform_latest)], tab$operator_short)), collapse = ", ")
agg <- d %>% group_by(operator_short) %>% summarise(r = 100 * sum(free_play_deduction, na.rm = TRUE) / sum(handle), n = n(), .groups = "drop") %>% arrange(desc(r))
add("4", "A median of monthly ratios lets small months count as much as large ones", "Each operator's total deduction divided by its total dollars wagered",
    "The two highest operators", paste(head(med$operator_short, 2), collapse = " and "), sum(head(med$n, 2)), paste(head(agg$operator_short, 2), collapse = " and "), sum(head(agg$n, 2)),
    paste0("Rank under the check of the two published: ", paste(match(head(med$operator_short, 2), agg$operator_short), collapse = " and "), " of ", nrow(agg), "; ranks of the three largest brands: ", big_ranks(agg), " (published: ", big_ranks(med), ")"))
mnf <- fp[!fpf, ] %>% group_by(operator_short) %>% summarise(m = median(free_play_per_100), n = n(), .groups = "drop") %>% arrange(desc(m))
add("4", "Lump-deduction months lift some operators", "Leave out the flagged months",
    "The two highest operators", paste(head(med$operator_short, 2), collapse = " and "), sum(head(med$n, 2)), paste(head(mnf$operator_short, 2), collapse = " and "), sum(head(mnf$n, 2)),
    paste0("Rank under the check of the two published: ", paste(match(head(med$operator_short, 2), mnf$operator_short), collapse = " and "), " of ", nrow(mnf), "; ranks of the three largest brands: ", big_ranks(mnf), " (published: ", big_ranks(med), ")"))
chg <- fp %>% group_by(operator_short) %>% filter(n_distinct(platform_as_listed) > 1) %>% arrange(month_date) %>%
  mutate(after = cumsum(platform_as_listed != first(platform_as_listed)) > 0) %>%
  summarise(before = median(free_play_per_100[!after]), after_m = median(free_play_per_100[after]), n_before = sum(!after), n_after = sum(after), .groups = "drop")
add("4", "A relaunch under a new brand brings a second round of launch promotions", "Median before and after the brand printed on the sheet changes, for each operator whose brand changed",
    "Operators whose median rose after the change, of those that changed", NA, NA, paste0(sum(chg$after_m > chg$before), " of ", nrow(chg)), sum(chg$n_before + chg$n_after),
    paste(sprintf("%s: $%.2f (%d months) then $%.2f (%d months)", chg$operator_short, chg$before, chg$n_before, chg$after_m, chg$n_after), collapse = "; "))

# ---- Finding 9: tribal months with no state tax, 2021 against 2026 ----
tri <- d[d$operator_type == "tribal", ]
share_yr <- function(x, y) { v <- x$paid_no_tax[x$year == y]; c(pct(v == 1), length(v)) }
base21 <- share_yr(tri, 2021); base26 <- share_yr(tri, 2026)
all6 <- tri %>% group_by(operator) %>% filter(all(2021:2026 %in% year)) %>% ungroup()
a21 <- share_yr(all6, 2021); a26 <- share_yr(all6, 2026)
add("9", "Which tribal operators are in the data changes over the years", paste0("Only the ", length(unique(all6$operator)), " tribal operators with wagering in all six years"),
    "Share with no tax (percent): 2021", base21[1], base21[2], a21[1], a21[2])
add("9", "Which tribal operators are in the data changes over the years", paste0("Only the ", length(unique(all6$operator)), " tribal operators with wagering in all six years"),
    "Share with no tax (percent): 2026", base26[1], base26[2], a26[1], a26[2])
tri$band <- cut(tri$log10_handle, c(-Inf, 6, 7, Inf), labels = c("under $1 million", "$1 million to under $10 million", "$10 million or more"))
for (b in levels(tri$band)) for (y in c(2021, 2026)) {
  v <- tri$paid_no_tax[tri$band == b & tri$year == y]
  add("9", "Operators grew, and size is related to paying no tax", paste0("Within one size band: ", b), paste0("Share with no tax (percent): ", y),
      if (y == 2021) base21[1] else base26[1], if (y == 2021) base21[2] else base26[2], if (length(v)) pct(v == 1) else NA, length(v))
}
jo <- tri[tri$month <= 10, ]
j21 <- share_yr(jo, 2021)
add("9", "2026 stops in October", "January to October only, in every year", "Share with no tax (percent): 2021", base21[1], base21[2], j21[1], j21[2])

# ---- Finding 10: tribal free play by months active ----
band10 <- function(m) cut(m, c(0, 6, 12, 24, 48, Inf), labels = c("1 to 6", "7 to 12", "13 to 24", "25 to 48", "49 or more"))
ftri <- fp[fp$operator_type == "tribal", ]; ftrif <- fpf[fp$operator_type == "tribal"]
m_b <- function(x, b) { v <- x$free_play_per_100[band10(x$months_active) == b]; c(r2(median(v)), length(v)) }
p1 <- m_b(ftri, "1 to 6"); p5 <- m_b(ftri, "49 or more")
start <- d %>% group_by(operator) %>% summarise(first = min(month_date), .groups = "drop")
late_ops <- start$operator[start$first > as.Date("2021-12-31")]
lt <- ftri[ftri$operator %in% late_ops, ]
add("10", "Most operators launched in early 2021, so age and calendar time are the same thing", paste0("Only tribal operators whose wagering started after 2021 (", length(unique(lt$operator)), " operators)"),
    "Median free play per $100 (dollars): 1 to 6 months active", p1[1], p1[2], m_b(lt, "1 to 6")[1], m_b(lt, "1 to 6")[2])
add("10", "Most operators launched in early 2021, so age and calendar time are the same thing", paste0("Only tribal operators whose wagering started after 2021 (", length(unique(lt$operator)), " operators)"),
    "Median free play per $100 (dollars): 49 or more months active", p5[1], p5[2], m_b(lt, "49 or more")[1], m_b(lt, "49 or more")[2])
nf <- ftri[!ftrif, ]
add("10", "Flagged months sit in the early bands", "Leave out the flagged months", "Median free play per $100 (dollars): 1 to 6 months active", p1[1], p1[2], m_b(nf, "1 to 6")[1], m_b(nf, "1 to 6")[2])
add("10", "Flagged months sit in the early bands", "Leave out the flagged months", "Median free play per $100 (dollars): 49 or more months active", p5[1], p5[2], m_b(nf, "49 or more")[1], m_b(nf, "49 or more")[2])
own <- ftri %>% mutate(b = band10(months_active)) %>% group_by(operator_short) %>%
  summarise(early = median(free_play_per_100[b == "1 to 6"]), late = median(free_play_per_100[b == "49 or more"]), n = sum(b %in% c("1 to 6", "49 or more")), .groups = "drop") %>%
  filter(!is.na(early), !is.na(late))
add("10", "Pooled medians mix operators that stayed with those that left", "Each tribal operator's own median, first six months against 49 months or more",
    "Operators whose own median fell, of those with months in both bands", NA, NA, paste0(sum(own$late < own$early), " of ", nrow(own)), sum(own$n))

# ---- Finding 12: each target and its own value the month before ----
cc <- function(x, y) { ok <- !is.na(x) & !is.na(y); c(r2(cor(x[ok], y[ok])), sum(ok)) }
within <- function(v, g) v - ave(v, g, FUN = function(z) mean(z, na.rm = TRUE))
for (tg in list(c("free_play_per_100", "prior_free_play_per_100", "Free play"), c("paid_no_tax", "prior_paid_no_tax", "No tax"))) {
  x <- d[[tg[1]]]; y <- d[[tg[2]]]; base <- cc(x, y)
  ok <- !is.na(x) & !is.na(y)
  w <- cc(within(ifelse(ok, x, NA), d$operator), within(ifelse(ok, y, NA), d$operator))
  add("12", "Lasting differences between operators, not carry-over from month to month", "Correlation within each operator (each operator's own average taken out)",
      paste0(tg[3], ": correlation with the month before"), base[1], base[2], w[1], w[2])
  wy <- cc(within(ifelse(ok, x, NA), d$year), within(ifelse(ok, y, NA), d$year))
  add("12", "Both months share the same drift over the years", "Correlation within each year (each year's average taken out)",
      paste0(tg[3], ": correlation with the month before"), base[1], base[2], wy[1], wy[2])
  nfl <- cc(x[!flag], y[!flag])
  add("12", "A few very large values drive a straight-line correlation", "Leave out the flagged months",
      paste0(tg[3], ": correlation with the month before"), base[1], base[2], nfl[1], nfl[2])
  if (tg[3] == "Free play") {
    ok2 <- !is.na(x) & !is.na(y)
    add("12", "A few very large values drive a straight-line correlation", "Rank correlation (Spearman) instead of straight-line",
        paste0(tg[3], ": correlation with the month before"), base[1], base[2], r2(cor(x[ok2], y[ok2], method = "spearman")), sum(ok2))
  }
}

# ---- Added after the 2026-12-12 review: the data-gate definition and the months with receipts but no tax ----
d$t <- d$year * 12 + d$month
d <- d[order(d$operator, d$t), ]
cons <- c(FALSE, diff(d$t) == 1 & d$operator[-1] == d$operator[-nrow(d)])
adj_none <- as.integer(d$adjusted_gross_receipts <= 0)
prior_adj_none <- ifelse(cons, c(NA, head(adj_none, -1)), NA)
base_nt <- cc(d$paid_no_tax, d$prior_paid_no_tax)
g1 <- cc(d$paid_no_tax, prior_adj_none)
add("12", "The data gate counted 'no tax' differently", "Last month counted as 'no tax' when adjusted receipts were zero or below (the data gate's definition)",
    "No tax: correlation with the month before", base_nt[1], base_nt[2], g1[1], g1[2], "The data gate reported 0.42 for this pair (proposal, section 4)")
g2 <- cc(adj_none, prior_adj_none)
add("12", "No tax may run in streaks for a reason other than free play", "Nothing left after free play (adjusted receipts zero or below), this month against the month before",
    "Correlation with the month before", base_nt[1], base_nt[2], g2[1], g2[2], "As published: paying no tax, this month against the month before")
pos <- d$adjusted_gross_receipts > 0 & d$paid_no_tax == 1
add("9", "Months with no tax are not only months with nothing left after free play", "Months with adjusted receipts above zero and no tax paid",
    "Months with no tax (count)", sum(d$paid_no_tax == 1), nrow(d), sum(pos), sum(d$paid_no_tax == 1), "Rows under the check: the months with no tax")

out <- do.call(rbind, rows)
write.csv(out, file.path("output", "tables", "eda_15_alternative_checks.csv"), row.names = FALSE, na = "")
message(sprintf("05b_alternative_checks: %d checks written to output/tables/eda_15_alternative_checks.csv. Rows read: %d.", nrow(out), nrow(d)))
