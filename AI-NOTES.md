# AI Notes

## Student decisions
- The student selected the UEFA Champions League direction and accepted the research question for **The Fortress Effect**.
- The student supplied the Stanford Probability for AI final-project starter bundle and its constraints.

## AI assistance
- Helped refine the research question and identify data limitations.
- Compiled OpenFootball results into season summaries and a local match-level dataset.
- Implemented the React dashboard, probability calculations, Bayesian categorical model, evaluation metrics, charts and project documentation.
- Added the GitHub validation and packaging workflow.

## Model and evaluation
- Each match is represented as home win, draw or away win. The three model parameters are the probabilities of these outcomes and sum to 1.
- The implementation uses a symmetric Dirichlet(1, 1, 1) prior. In plain language, it adds one prior count to each outcome before calculating the predictive probabilities.
- The model is fitted on 1,008 matches from 2015/16–2024/25. The 144 matches from 2025/26 are kept out of fitting and used as a chronological evaluation holdout.
- Evaluation uses the course's log₁₀ likelihood score (higher is better) and the supplementary multiclass Brier score (lower is better). The uniform 1/3–1/3–1/3 prediction is the baseline.
- The chronological split was implemented after the exploratory dataset had been assembled; it should not be described as a prospectively locked test set.

## Interpretation
The COVID-period comparison is descriptive. The result data does not contain consistent match-level spectator or attendance information, so the analysis does not estimate a causal effect of spectators. The 2024/25 competition-format change is also a comparability consideration.
