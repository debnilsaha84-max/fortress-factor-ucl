# The Fortress Effect: A Probability Study of UEFA Champions League Home Advantage

Student Name · Probability for AI, Fall 2026

## The question

How did the probability of a home win, draw or away win in the UEFA Champions League group/league phase differ before, during and after the COVID-disrupted 2020/21 season? This question is interesting because playing at home may provide familiarity and crowd support, while pandemic restrictions changed the match environment. The project measures the observed outcome differences; it does not assume that COVID restrictions were the only factor affecting results.

## The data

The dataset contains 1,152 group/league-phase match results from eleven UCL seasons, 2015/16 through 2025/26. It was compiled from the public OpenFootball Champions League season files. Each record contains the season, home goals, away goals and a derived outcome: home win (H), draw (D) or away win (A). Knockout rounds and finals are excluded to keep the main comparison focused on the group/league phase.

The pre-disruption period contains 480 matches, the 2020/21 season contains 96 matches, and the later period contains 576 matches. The competition format changed in 2024/25, which is a limitation when comparing pooled totals. The source does not consistently include attendance or verified empty-stadium information.

## The model

Each match is represented by one of three outcomes. The model story is that matches are independent draws from the same three-outcome probability distribution. Its parameters are (p_H), (p_D) and (p_A), the probabilities of a home win, draw and away win; they are non-negative and sum to 1.

A symmetric Dirichlet(1, 1, 1) prior gives equal initial weight to all three outcomes. In plain language, the update adds one prior count to each outcome. If the training data contains (n_H), (n_D) and (n_A) outcomes across (N) matches, the predictive probability for outcome (k) is:

\[
P(k\mid D)=\frac{n_k+1}{N+3}.
\]

This is a simple Bayesian categorical model. The Dirichlet distribution is used as a convenient way to express uncertainty about the three probabilities; it is explained here in terms of adding one prior count to each category.

## The test

The model is fitted on 1,008 matches from 2015/16–2024/25. The 144 matches from 2025/26 are kept out of model fitting and used as a chronological evaluation holdout. The test outcomes are 71 home wins, 25 draws and 48 away wins.

The chronological split was implemented after the dataset had already been explored, so it is an evaluation holdout rather than a test set prospectively locked before all exploration. The score is the sum of the log₁₀ predicted probabilities assigned to the observed test outcomes. Higher scores are better. A uniform model that assigns one-third probability to each outcome is the baseline. The multiclass Brier score is also reported as a supplementary measure, where lower is better.

## Results

The model's predictive probabilities, estimated from the training matches, are 47.1% for a home win, 20.7% for a draw and 32.2% for an away win.

On the 2025/26 evaluation matches, the log₁₀ likelihood score is -63.94, compared with -68.71 for the uniform baseline. The multiclass Brier score is 0.617, compared with 0.667 for the uniform baseline. On these metrics, the fitted probabilities perform better than the equal-probability baseline on this holdout.

For the descriptive COVID comparison, home wins account for 45.8% of the pre-disruption sample and 41.7% of the 2020/21 sample, a decrease of 4.2 percentage points. The later-period home-win rate is 49.7%.

## How sure are you?

The results describe this dataset, not a causal effect of spectators. The data does not provide reliable match-level attendance or restriction labels, and team strength, travel, neutral venues and competition-format changes may also influence outcomes. The model also assumes a common outcome distribution across matches, which is a simplification. More detailed match context and a test set locked before exploratory analysis would make the conclusions stronger.

## Sources

- OpenFootball, UEFA Champions League results, seasons 2015/16–2025/26: https://github.com/openfootball/champions-league
- OpenFootball data dedication: CC0 1.0 Universal: https://github.com/openfootball/champions-league/blob/master/LICENSE.md
- UEFA Champions League official competition site: https://www.uefa.com/uefachampionsleague/

## AI assistance

AI assistance was used to compile and summarize the public match data, implement the React dashboard and probability calculations, add the Bayesian model and evaluation metrics, and prepare documentation. The student selected the UCL topic and supplied the Stanford starter bundle. The model implementation and write-up were prepared with AI assistance and should be reviewed by the student before submission.
