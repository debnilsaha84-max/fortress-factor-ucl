# AI Notes

This note summarizes the assistance used in the Probability for AI project.

## Student decisions
- The student selected the UEFA Champions League direction and accepted the research question for **The Fortress Effect**.
- The student supplied the Stanford project starter bundle and its website constraints.

## AI assistance
- Helped refine the research question and identify relevant data limitations.
- Compiled OpenFootball match results into a local match-level dataset and season summaries.
- Implemented the React dashboard, probability calculations, Bayesian model, evaluation metrics, visualizations and documentation.
- Added the local checker workflow and packaging support.

## Statistical model
- Each match outcome is categorical: home win (H), draw (D), or away win (A).
- The model uses a symmetric Dirichlet(1, 1, 1) prior and a categorical likelihood.
- Posterior predictive probabilities are calculated as (outcome count + 1) / (training matches + 3).
- The model is fitted on 1,008 matches from 2015/16–2024/25.
- The 144 matches from 2025/26 are held out for evaluation using average log loss and multiclass Brier score. Log loss is compared with a uniform-probability baseline.

## Interpretation
The COVID-period comparison is descriptive. The available result data does not contain consistent match-level spectator or attendance information, so the analysis does not estimate a causal effect of spectators. The 2024/25 competition-format change is also a comparability consideration.
