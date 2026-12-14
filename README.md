# The Fortress Effect — UEFA Champions League Home-Advantage Lab

**An offline, interactive React study of UEFA Champions League home advantage across 1,152 matches and eleven seasons (2015/16–2025/26).**

> **Research question:** How did home-win probability in the UCL group/league phase differ before, during and after the COVID-disrupted 2020/21 season?

The Fortress Effect is a compact, interactive research website built for the Stanford Probability for AI website project. It lets readers filter season-level results, compare outcome probabilities, inspect confidence intervals and understand the limits of the dataset.

## Project snapshot

- **Competition:** UEFA Champions League
- **Seasons:** 2015/16–2025/26
- **Sample:** 1,152 group/league-phase match results
- **Technology:** React, TypeScript, Recharts and local CSS
- **Runtime:** Offline; the app makes no network requests
- **Primary entry:** `App.tsx` (default export)

## Main findings in this bundled sample

| Period | Matches | Home wins | Draws | Away wins |
| --- | ---: | ---: | ---: | ---: |
| Before disruption (2015/16–2019/20) | 480 | 45.8% | 23.5% | 30.6% |
| COVID-disrupted season (2020/21) | 96 | 41.7% | 20.8% | 37.5% |
| Later seasons (2021/22–2025/26) | 576 | 49.7% | 17.4% | 33.0% |

The 2020/21 home-win rate is **4.2 percentage points lower** than the pre-disruption baseline in this sample. This is a descriptive comparison, not proof that attendance caused the difference.

## What the app explores

1. Home-win, draw and away-win probabilities for the selected sample.
2. Average home and away goals per match and their difference.
3. Season-by-season outcome distributions.
4. A comparison of pre-disruption, COVID-disrupted and later seasons.
5. 95% Wilson confidence intervals around home-win proportions.
6. The home-minus-away win-rate gap.

The default view uses the group/league phase. This phase provides the most consistent home-and-away structure across the selected seasons. Finals and other knockout rounds are excluded from the primary comparison because the designated home team in a final may not be playing at its regular home stadium.

## Data and provenance

The local season summaries and match-level outcomes were compiled from the public [OpenFootball Champions League repository](https://github.com/openfootball/champions-league), using its season result files from `2015-16/cl.txt` through `2025-26/cl.txt`.

OpenFootball publishes the dataset under a [CC0 1.0 Universal dedication](https://github.com/openfootball/champions-league/blob/master/LICENSE.md). The project bundles compact season summaries in `app/data.json` and match-level outcomes in `app/matches.json`; it does not download data when the app runs.

The season files contain 96 group-stage matches per season through 2023/24 and 144 league-phase matches per season in 2024/25 and 2025/26.

The UEFA Champions League introduced a new league-phase format in 2024/25, replacing the traditional group stage. Although both formats provide home and away match outcomes, differences in competition structure and scheduling may influence the distribution of results. Therefore, comparisons involving later seasons should be interpreted with this structural change in mind.

## Period definitions

- **Before disruption:** 2015/16 through 2019/20.
- **COVID-disrupted season:** 2020/21.
- **Later seasons:** 2021/22 through 2025/26.

The pandemic comparison is a **season-period proxy**, not a match-level spectator classification. The bundled result extract does not consistently include match attendance, stadium capacity restrictions, or verified neutral-venue status. Therefore, this project cannot directly test whether fans were present at a particular match or estimate the causal effect of spectators.

Other factors—including team strength, travel conditions, neutral venues, competition format and changes in tactics—may affect match outcomes.

## Method

For a selected set of matches:

- `Home win probability = home wins / matches`
- `Draw probability = draws / matches`
- `Away win probability = away wins / matches`
- `Home goal edge = home goals per match − away goals per match`
- `Home-away win gap = P(home win) − P(away win)`

The app calculates a **95% Wilson confidence interval** for the observed home-win proportion. It also displays an approximate interval for the home-away win gap using the per-match outcome values (+1 for a home win, 0 for a draw, −1 for an away win).

These intervals quantify sampling uncertainty under the chosen model; they do not remove bias, account for every confounder, or establish causality.

## Bayesian model and evaluation

Each match result is modelled as one of three categorical outcomes: home win (H), draw (D), or away win (A). The model uses a symmetric Dirichlet(1, 1, 1) prior. Given training counts `n_H`, `n_D` and `n_A`, the posterior predictive probability is:

`P(k | D) = (n_k + 1) / (N + 3)`

The chronological split fits the model on 2015/16–2024/25 (1,008 matches) and evaluates it on the subsequent 2025/26 season (144 matches). The holdout outcomes are not used to estimate the displayed probabilities.

Three evaluation measures are shown against a uniform 1/3–1/3–1/3 baseline:

- **Summed log₁₀ likelihood:** sum of the log₁₀ probability assigned to each observed test outcome; higher (less negative) is better.
- **Mean log loss:** average negative natural-log probability per match, measured in nats; lower is better.
- **Multiclass Brier score:** mean squared error across the three outcome probabilities; lower is better.

For this dataset, the model gives a summed log₁₀ likelihood of approximately **−63.94** (uniform: **−68.71**), mean log loss of **1.022** nats per match (uniform: **1.099**), and Brier score of **0.617** (uniform: **0.667**).

**Evaluation caveat:** The 2025/26 season is a chronological holdout, but it was designated after exploratory summaries of the dataset rather than being sealed in advance. Treat these scores as a transparent retrospective evaluation, not as a preregistered or fully untouched prospective test. The model is a simple categorical baseline and does not use team identities, ratings, venue characteristics or other match-level predictors.

The Bayesian model achieved better predictive performance than the uniform baseline, producing lower log loss and Brier scores. This suggests that historical outcome frequencies provide useful predictive information compared with assigning equal probabilities to all three outcomes. However, this evaluation does not establish that the model is optimal or that its predictions will generalise equally well to future seasons.

## Use with the Stanford starter bundle

1. Open the Stanford starter project supplied with the assignment.
2. Put `App.tsx`, `data.json`, `matches.json` and `styles.css` in the required application folder, keeping `App.tsx` at the root of that folder.
3. Keep the `App.tsx` default export and the local-file imports unchanged.
4. Run the starter bundle's provided checker (`node tools/check.mjs`) from the starter project root.
5. Use the starter's preview/submission flow and resolve any checker messages before submitting.

The Stanford starter provides the submission execution environment. The repository also includes a Vite entry point and GitHub Pages workflow for a separately hosted demonstration; that deployment does not change the Stanford starter's submission requirements.

## Stanford project constraints

The website is designed around the supplied assignment constraints:

- Root-level `App.tsx` with a default export.
- Application imports limited to React, Recharts and local files.
- No `fetch`, XMLHttpRequest, WebSocket, EventSource, sendBeacon or dynamic imports.
- No `require()`, `eval()`, cookies, browser storage, pop-up windows, script/iframe/object/embed elements.
- No remote images, fonts, stylesheets or CSS `@import`.
- Data and styling are bundled locally; no runtime network requests.
- App source and bundled data are far below the assignment's stated 1 MB code and 5 MB data/image limits.

Use the Stanford-provided checker and submission preview as the final authority before submitting.

## Short project description

An offline, interactive React study of UEFA Champions League home advantage across 1,152 matches and eleven seasons (2015/16–2025/26), comparing home-win probabilities before, during and after the COVID-disrupted 2020/21 season.

## Repository structure

- `app/App.tsx` — main React application and default export
- `app/data.json` — locally bundled season-level summaries and period labels
- `app/matches.json` — match-level outcomes used for the Bayesian model and holdout evaluation
- `app/styles.css` — responsive, locally bundled stylesheet
- `index.html` and `src/main.tsx` — Vite hosting entry points
- `.github/workflows/deploy-pages.yml` — GitHub Pages deployment workflow
- `package.json` — local development and build scripts
- `tsconfig.json` — TypeScript configuration
- `README.md` — project, data, method and limitation documentation

## Data attribution

OpenFootball — Champions League, public football match results:  
https://github.com/openfootball/champions-league

Data dedication: CC0 1.0 Universal.  
https://github.com/openfootball/champions-league/blob/master/LICENSE.md

---

**The Fortress Effect** is an educational analysis project. Its findings are descriptive and should not be treated as a causal or predictive claim about any individual team's future performance.
