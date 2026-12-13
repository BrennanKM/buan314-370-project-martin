# 07_models.R
# Fits the two models Brennan planned (course Prompts 8.2 and 8.3).
# Ordinary linear regression only, on all rows of the processed data that have
# a value for the target and every predictor. No train/test split, no variable
# selection, no transformation beyond what is in the processed file, and no
# trimming, rounding or capping of predictions. No interpretation is written.
#
# Model 1 (regression problem):      free_play_per_100 ~ prior_free_play_per_100 + months_active + operator type
# Model 2 (classification problem):  paid_no_tax       ~ prior_paid_no_tax + prior_log10_handle + operator type
#                                    (a linear probability model; cutoff 0.5)
# Predictors were chosen by Brennan on 2026-11-23 (decision D-023), and the
# direction he expects for each slope was recorded before this script existed.
#
# Reads:  data/processed/mgcb_operator_months.csv
# Writes: output/tables/model1_estimates.csv, model2_estimates.csv, model_equations.csv,
#         model_fit.csv, model_rows_left_out.csv, model2_classification_table.csv,
#         model_hand_predictions.csv, model1_error_summary.csv,
#         model_scenarios.csv, model_scenario_arithmetic.csv (course Prompt 8.4),
#         model_next_month_review_list.csv, model2_vs_last_month.csv (added 2026-12-07)
#         output/figures/fig_m1_predicted_vs_actual, fig_m1_errors_vs_predicted,
#         fig_m2_predicted_probability (PNG and PDF each)

suppressPackageStartupMessages({library(dplyr); library(tidyr); library(ggplot2)})
source(file.path("scripts", "00_style.R"))
set.seed(314)   # only used to pick three rows for the hand-calculated predictions

d <- read.csv(file.path("data", "processed", "mgcb_operator_months.csv"), stringsAsFactors = FALSE)
# Operator type enters as a 0/1 column: 1 = commercial, 0 = tribal. Tribal is the
# category the other is compared with (the reference category).
d$commercial <- as.integer(d$operator_type == "commercial")
tbl_dir <- file.path("output", "tables")
save_tbl <- function(x, name) write.csv(x, file.path(tbl_dir, paste0(name, ".csv")), row.names = FALSE, na = "")

labels <- c(`(Intercept)` = "Intercept (a tribal operator with every numeric predictor at zero)",
            prior_free_play_per_100 = "Prior month: free play per $100 wagered",
            months_active = "Months the operator has been active",
            commercial = "Commercial operator (1 = commercial, 0 = tribal)",
            prior_paid_no_tax = "Prior month: paid no state tax (1 = yes, 0 = no)",
            prior_log10_handle = "Prior month: size (log10 of dollars wagered)")

specs <- list(
  model1 = list(target = "free_play_per_100", target_label = "Free play per $100 wagered", preds = c("prior_free_play_per_100", "months_active", "commercial")),
  model2 = list(target = "paid_no_tax", target_label = "Probability of paying no state tax", preds = c("prior_paid_no_tax", "prior_log10_handle", "commercial"))
)

fits <- list(); used <- list(); left_out <- list(); eqs <- list(); fit_rows <- list(); hand <- list()
for (m in names(specs)) {
  s <- specs[[m]]; vars <- c(s$target, s$preds)
  complete <- complete.cases(d[vars])
  # Rows left out, and the first variable (in the order target, predictors) that is missing for each
  first_missing <- apply(is.na(d[!complete, vars, drop = FALSE]), 1, function(r) vars[which(r)[1]])
  no_prior <- is.na(d$prior_log10_handle[!complete])
  cause <- ifelse(no_prior, "No prior month in the data for this operator (first active month, or first month after a pause)",
                  paste0("Missing value of ", first_missing, " (set to missing in cleaning steps 6 or 8)"))
  left_out[[m]] <- as.data.frame(table(cause), stringsAsFactors = FALSE) %>% transmute(Model = m, `Why the row was left out` = cause, Rows = Freq)
  u <- d[complete, ]; used[[m]] <- u
  f <- lm(reformulate(s$preds, s$target), data = u); fits[[m]] <- f
  co <- summary(f)$coefficients
  est <- tibble(Term = rownames(co), Label = unname(labels[rownames(co)]), Estimate = co[, "Estimate"], `Standard error` = co[, "Std. Error"],
                `t value` = co[, "t value"], `p value` = co[, "Pr(>|t|)"])
  save_tbl(est, paste0(m, "_estimates"))
  b <- coef(f)
  eqs[[m]] <- tibble(Model = m, Equation = paste0(s$target_label, " = ", sprintf("%.4f", b[1]), paste(sprintf(" %s %.4f x [%s]", ifelse(b[-1] < 0, "-", "+"), abs(b[-1]), labels[names(b)[-1]]), collapse = "")))
  pred <- fitted(f); res <- resid(f)
  fit_rows[[m]] <- tibble(Model = m, Target = s$target, `Rows in the processed data` = nrow(d), `Rows used` = nrow(u), `Rows left out` = nrow(d) - nrow(u),
                          `R-squared` = summary(f)$r.squared, `Root mean squared error (target units)` = sqrt(mean(res^2)))
  # Three rows, prediction worked out step by step from the fitted equation
  pick <- sort(sample(seq_len(nrow(u)), 3))
  hand[[m]] <- bind_rows(lapply(pick, function(i) {
    x <- unlist(u[i, s$preds]); terms <- b[-1] * x
    tibble(Model = m, Operator = u$operator_short[i], Month = u$month_date[i],
           `Predictor values` = paste(sprintf("%s = %s", s$preds, format(round(x, 4), trim = TRUE)), collapse = "; "),
           `Step by step` = paste0(sprintf("%.4f", b[1]), paste(sprintf(" %s %.4f x %s", ifelse(b[-1] < 0, "-", "+"), abs(b[-1]), format(round(x, 4), trim = TRUE)), collapse = ""),
                                   " = ", sprintf("%.4f", b[1] + sum(terms))),
           `Prediction by hand` = round(b[1] + sum(terms), 4), `Prediction from the script` = round(unname(pred[i]), 4), Actual = round(u[[s$target]][i], 4))
  }))
}
save_tbl(bind_rows(left_out), "model_rows_left_out")
save_tbl(bind_rows(eqs), "model_equations")
save_tbl(bind_rows(hand), "model_hand_predictions")

# ---- Model 2: classification measures (cutoff 0.5; nothing trimmed) ----
u2 <- used$model2; p2 <- fitted(fits$model2)
pred_yes <- as.integer(p2 >= 0.5)
tab <- table(Actual = u2$paid_no_tax, Predicted = pred_yes)
get <- function(a, p) if (as.character(a) %in% rownames(tab) && as.character(p) %in% colnames(tab)) tab[as.character(a), as.character(p)] else 0L
ct <- tibble(` ` = c("Actual: paid no tax (yes)", "Actual: paid tax (no)", "Total"),
             `Predicted yes (0.5 or more)` = c(get(1, 1), get(0, 1), sum(pred_yes == 1)),
             `Predicted no (under 0.5)` = c(get(1, 0), get(0, 0), sum(pred_yes == 0)),
             Total = c(sum(u2$paid_no_tax == 1), sum(u2$paid_no_tax == 0), nrow(u2)))
save_tbl(ct, "model2_classification_table")
share_yes <- mean(u2$paid_no_tax)
fit_tbl <- bind_rows(fit_rows) %>% mutate(
  `Smallest prediction` = c(min(fitted(fits$model1)), min(p2)), `Largest prediction` = c(max(fitted(fits$model1)), max(p2)),
  `Predictions below 0` = c(NA, sum(p2 < 0)), `Predictions above 1` = c(NA, sum(p2 > 1)),
  `Share of predictions outside 0 to 1 (percent)` = c(NA, 100 * mean(p2 < 0 | p2 > 1)),
  `Share classified correctly at 0.5 (percent)` = c(NA, 100 * mean(pred_yes == u2$paid_no_tax)),
  `More common category` = c(NA, ifelse(share_yes >= 0.5, "paid no tax (yes)", "paid tax (no)")),
  `Share correct by always guessing the more common category (percent)` = c(NA, 100 * max(share_yes, 1 - share_yes)),
  `Share of yes rows in the rows used (percent)` = c(NA, 100 * share_yes),
  `Average predicted probability (percent)` = c(NA, 100 * mean(p2)))
save_tbl(fit_tbl, "model_fit")

# ---- Figures (project style) ----
# Titles state a finding and are read from documentation/figure_titles.csv (the AI
# assistant's wording, kept unchanged by Brennan). The numbers in the
# titles are checked against the tables by scripts/10_number_audit.R.
u1 <- used$model1; u1$predicted <- fitted(fits$model1); u1$error <- resid(fits$model1)
r2_1 <- summary(fits$model1)$r.squared; rmse_1 <- sqrt(mean(u1$error^2))
within5 <- mean(abs(u1$error) <= 5); big_under <- sum(u1$error > 10); big_over <- sum(u1$error < -10)
save_tbl(tibble(Measure = c("Rows used", "Errors within $5 either way (rows)", "Errors within $5 either way (percent)", "Actual more than $10 above the prediction (rows)",
                            "Of those, months flagged as lump deductions (rows)", "Actual more than $10 below the prediction (rows)", "Largest error above the prediction (dollars per $100)", "Largest error below the prediction (dollars per $100)"),
                Value = c(nrow(u1), sum(abs(u1$error) <= 5), round(100 * within5, 2), big_under, sum(u1$error > 10 & u1$lump_deduction == 1), big_over, round(max(u1$error), 2), round(min(u1$error), 2))), "model1_error_summary")
u1$Operator_type <- u1$operator_type
lim <- range(c(u1$predicted, u1$free_play_per_100))
g1 <- ggplot(u1, aes(predicted, free_play_per_100, colour = Operator_type)) +
  geom_abline(slope = 1, intercept = 0, colour = "#555555", linetype = "dashed") + geom_point(alpha = 0.55, size = 1.3) +
  scale_colour_manual(values = project_colors$operator_type, labels = c(commercial = "Commercial (Detroit casino)", tribal = "Tribal"), name = "Operator type") + coord_equal(xlim = lim, ylim = lim) +
  scale_x_continuous(trans = scales::pseudo_log_trans(sigma = 1), breaks = c(0, 1, 2, 5, 10, 20, 50, 100)) +
  scale_y_continuous(trans = scales::pseudo_log_trans(sigma = 1), breaks = c(0, 1, 2, 5, 10, 20, 50, 100)) +
  labs(title = wrap_title(fig_title("fig_m1_predicted_vs_actual"), 52),   # the square frame leaves less room than 6.5 inches
        subtitle = wrap_text("Dashed line: prediction equals actual. Both axes are stretched at the low end so the crowded months can be seen", 62),
       x = "Predicted free play per $100 wagered (dollars)", y = "Actual free play per $100 wagered (dollars)", caption = caption_source(nrow(u1), "In-sample: fit is measured on the rows used to fit.", width = 80)) + theme_project()
save_figure(g1, "fig_m1_predicted_vs_actual", height_in = 6.2)
g2 <- ggplot(u1, aes(predicted, error, colour = Operator_type)) + geom_hline(yintercept = 0, colour = "#555555", linetype = "dashed") + geom_point(alpha = 0.55, size = 1.3) +
  scale_colour_manual(values = project_colors$operator_type, labels = c(commercial = "Commercial (Detroit casino)", tribal = "Tribal"), name = "Operator type") +
  labs(title = wrap_title(fig_title("fig_m1_errors_vs_predicted")), subtitle = wrap_text(sprintf("Error = actual minus predicted. %d months came in more than $10 above the prediction, %d more than $10 below", big_under, big_over), 80),
       x = "Predicted free play per $100 wagered (dollars)", y = "Prediction error\n(dollars per $100 wagered)", caption = caption_source(nrow(u1), "In-sample: fit is measured on the rows used to fit.")) + theme_project()
save_figure(g2, "fig_m1_errors_vs_predicted", height_in = 4.7)
u2$predicted <- p2; u2$Actual <- factor(ifelse(u2$paid_no_tax == 1, "Paid no tax", "Paid tax"), levels = c("Paid no tax", "Paid tax"))
out_lab <- u2 %>% group_by(Actual) %>% summarise(below = sum(predicted < 0), above = sum(predicted > 1), .groups = "drop")
out_lab <- rbind(data.frame(Actual = out_lab$Actual, x = 0, hj = 1.08, label = sprintf("%d below 0", out_lab$below)),
                 data.frame(Actual = out_lab$Actual, x = 1, hj = -0.08, label = sprintf("%d above 1", out_lab$above)))
g3 <- ggplot(u2, aes(predicted, fill = Actual)) + geom_vline(xintercept = c(0, 1), colour = "#999999", linewidth = 0.3) +
  geom_histogram(binwidth = 0.05, boundary = 0, colour = "white", linewidth = 0.2) + geom_vline(xintercept = 0.5, linetype = "dashed", colour = "#555555") +
  geom_text(data = out_lab, aes(x = x, y = Inf, label = label, hjust = hj), vjust = 1.4, size = 2.8, colour = "#333333", inherit.aes = FALSE) +
  facet_wrap(~ Actual, ncol = 1) + scale_fill_manual(values = project_colors$paid_no_tax, guide = "none") +
  scale_x_continuous(breaks = seq(0, 1, 0.25)) + coord_cartesian(xlim = c(-0.3, 1.3)) +
  labs(title = wrap_title(fig_title("fig_m2_predicted_probability")), subtitle = "Dashed line: the 0.5 cutoff. Solid grey lines: 0 and 1; the counts give the predictions beyond them",
       x = "Predicted probability of paying no state tax", y = "Sportsbook-months", caption = caption_source(nrow(u2), "In-sample: fit is measured on the rows used to fit.")) + theme_project()
save_figure(g3, "fig_m2_predicted_probability", height_in = 5)

# ---- Scenario predictions (course Prompt 8.4) ----
# Three cases the decision-maker might ask about, each with a value for every
# predictor in both models. The cases are PROVISIONAL: chosen by the AI assistant
# (decision D-026) so the table can be built; choosing them is Brennan's call.
# Nothing is adjusted: a prediction below 0 or above 1 is reported as it is.
cases <- tibble(
  Case = c("1. Large commercial sportsbook, four years in, paid tax last month",
           "2. Small tribal sportsbook, five years in, paid no tax last month",
           "3. Tribal sportsbook in its fourth month, heavy free play, paid no tax last month"),
  prior_free_play_per_100 = c(4, 5, 9),
  months_active           = c(48, 60, 4),
  commercial              = c(1, 0, 0),
  prior_paid_no_tax       = c(0, 1, 1),
  prior_handle_dollars    = c(100e6, 1.5e6, 3e6)
) %>% mutate(prior_log10_handle = log10(prior_handle_dollars))
rng <- function(v) range(v, na.rm = TRUE)
in_range <- function(x, v) x >= rng(v)[1] & x <= rng(v)[2]
beyond <- vapply(seq_len(nrow(cases)), function(i) {
  out <- c(if (!in_range(cases$prior_free_play_per_100[i], used$model1$prior_free_play_per_100)) "prior-month free play per $100",
           if (!in_range(cases$months_active[i], used$model1$months_active)) "months active",
           if (!in_range(cases$prior_log10_handle[i], used$model2$prior_log10_handle)) "prior-month size")
  if (length(out)) paste("Beyond the data:", paste(out, collapse = ", ")) else "No: every value is inside the range of the rows used"
}, character(1))
sc <- cases %>% transmute(Case, `Prior month: free play per $100 wagered` = prior_free_play_per_100, `Months active` = months_active,
                          `Operator type` = ifelse(commercial == 1, "commercial", "tribal"), `Prior month: paid no state tax` = ifelse(prior_paid_no_tax == 1, "yes", "no"),
                          `Prior month: dollars wagered` = formatC(prior_handle_dollars, format = "d", big.mark = ","), `Prior month: size (log10 of dollars wagered)` = round(prior_log10_handle, 4),
                          `Model 1: predicted free play per $100 wagered (dollars)` = round(predict(fits$model1, newdata = cases), 2),
                          `Model 2: predicted probability of paying no state tax` = round(predict(fits$model2, newdata = cases), 4),
                          `Model 2: called at the 0.5 cutoff` = ifelse(predict(fits$model2, newdata = cases) >= 0.5, "no tax (yes)", "pays tax (no)"),
                          `Reaches beyond the data?` = beyond)
save_tbl(sc, "model_scenarios")
b1 <- coef(fits$model1); b2 <- coef(fits$model2); k <- 1   # arithmetic shown for case 1
arith <- tibble(Model = c("Model 1", "Model 2"), Case = cases$Case[k],
  `Step by step` = c(sprintf("%.4f + %.4f x %g - %.4f x %g + %.4f x %g = %.4f", b1[1], b1[2], cases$prior_free_play_per_100[k], abs(b1[3]), cases$months_active[k], b1[4], cases$commercial[k],
                             b1[1] + b1[2] * cases$prior_free_play_per_100[k] + b1[3] * cases$months_active[k] + b1[4] * cases$commercial[k]),
                     sprintf("%.4f + %.4f x %g - %.4f x %.4f - %.4f x %g = %.4f", b2[1], b2[2], cases$prior_paid_no_tax[k], abs(b2[3]), cases$prior_log10_handle[k], abs(b2[4]), cases$commercial[k],
                             b2[1] + b2[2] * cases$prior_paid_no_tax[k] + b2[3] * cases$prior_log10_handle[k] + b2[4] * cases$commercial[k])),
  `Prediction from the script` = c(round(unname(predict(fits$model1, newdata = cases)[k]), 4), round(unname(predict(fits$model2, newdata = cases)[k]), 4)))
save_tbl(arith, "model_scenario_arithmetic")

# ---- Review list for the next month (added 2026-12-07, decision D-037) ----
# The predictive statement: as soon as last month is reported, estimate both targets for
# every sportsbook for the coming month, and review first every sportsbook with a predicted
# probability of no tax of 0.5 or more, highest first. Here the last reported month is
# October 2026, so the list is for November 2026. Each predictor is a value known once
# October is reported. The slopes themselves were fitted on all months, October included.
last_month <- max(d$month_date)
nxt <- d[d$month_date == last_month, ] %>%
  transmute(Operator = operator_short, `Operator type` = operator_type, commercial,
            prior_free_play_per_100 = free_play_per_100, months_active = months_active + 1,
            prior_paid_no_tax = paid_no_tax, prior_log10_handle = log10_handle)
nxt$p1 <- predict(fits$model1, newdata = nxt); nxt$p2 <- predict(fits$model2, newdata = nxt)
nxt_beyond <- vapply(seq_len(nrow(nxt)), function(i) {
  out <- c(if (!is.na(nxt$prior_free_play_per_100[i]) && !in_range(nxt$prior_free_play_per_100[i], used$model1$prior_free_play_per_100)) "last month's free play per $100",
           if (!in_range(nxt$months_active[i], used$model1$months_active)) "months active",
           if (!in_range(nxt$prior_log10_handle[i], used$model2$prior_log10_handle)) "last month's size")
  if (length(out)) paste("Beyond the data:", paste(out, collapse = ", ")) else "No"
}, character(1))
review <- nxt %>% mutate(`Reaches beyond the data?` = nxt_beyond) %>% arrange(desc(p2), Operator) %>%
  transmute(Rank = row_number(), Operator, `Operator type`,
            `Month predicted` = format(as.Date(last_month) + 31, "%B %Y"),
            `Last month: paid no state tax` = ifelse(prior_paid_no_tax == 1, "yes", "no"),
            `Last month: free play per $100 wagered` = round(prior_free_play_per_100, 2),
            `Model 1: predicted free play per $100 wagered (dollars)` = round(p1, 2),
            `Model 2: predicted probability of paying no state tax` = round(p2, 4),
            `On the review list (0.5 or more)` = ifelse(p2 >= 0.5, "yes", "no"),
            `Reaches beyond the data?`)
save_tbl(review, "model_next_month_review_list")

# ---- Model 2 against "same as last month" (added 2026-12-07, decision D-037) ----
# A reviewer noticed that at the 0.5 cutoff Model 2's calls may equal last month's status.
call_m2 <- p2 >= 0.5; call_last <- u2$prior_paid_no_tax == 1
save_tbl(tibble(Measure = c("Months used by Model 2", "Months where Model 2's call at 0.5 equals last month's status",
                            "Months where they differ", "Months called correctly by Model 2", "Months called correctly by last month's status"),
                Value = c(length(p2), sum(call_m2 == call_last), sum(call_m2 != call_last),
                          sum(call_m2 == (u2$paid_no_tax == 1)), sum(call_last == (u2$paid_no_tax == 1)))), "model2_vs_last_month")

message(sprintf("07_models: model 1 used %d rows (R-squared %.3f, RMSE %.2f); model 2 used %d rows (R-squared %.3f, %d predictions outside 0 to 1).",
                nrow(u1), summary(fits$model1)$r.squared, sqrt(mean(resid(fits$model1)^2)), nrow(u2), summary(fits$model2)$r.squared, sum(p2 < 0 | p2 > 1)))
