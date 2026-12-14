export default function App() {
  return <AppContent />;
}

import React, { useMemo, useState } from "react";
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis
} from "recharts";
import projectData from "./data.json";
import matchData from "./matches.json";

type MatchRecord = { season: string; outcome: "H" | "D" | "A"; homeGoals: number; awayGoals: number };
const MATCHES = matchData as MatchRecord[];
const OUTCOMES: Array<"H" | "D" | "A"> = ["H", "D", "A"];
const TRAIN = MATCHES.filter(match => match.season !== "2025/26");
const TEST = MATCHES.filter(match => match.season === "2025/26");
const TRAIN_COUNTS = OUTCOMES.map(outcome => TRAIN.filter(match => match.outcome === outcome).length);
const TEST_COUNTS = OUTCOMES.map(outcome => TEST.filter(match => match.outcome === outcome).length);
const ALPHA = 1;
const POSTERIOR_PREDICTIVE = TRAIN_COUNTS.map(count => (count + ALPHA) / (TRAIN.length + 3 * ALPHA));
const scoreLog10Likelihood = (rows: MatchRecord[], probabilities: number[]) => rows.reduce((sum, row) => sum + Math.log10(probabilities[OUTCOMES.indexOf(row.outcome)]), 0);
const scoreMeanLogLoss = (rows: MatchRecord[], probabilities: number[]) => rows.reduce((sum, row) => sum - Math.log(probabilities[OUTCOMES.indexOf(row.outcome)]), 0) / rows.length;
const scoreBrier = (rows: MatchRecord[], probabilities: number[]) => rows.reduce((sum, row) => sum + OUTCOMES.reduce((inner, outcome, i) => inner + Math.pow(probabilities[i] - (row.outcome === outcome ? 1 : 0), 2), 0), 0) / rows.length;
const TEST_SCORE = scoreLog10Likelihood(TEST, POSTERIOR_PREDICTIVE);
const PRIOR_SCORE = scoreLog10Likelihood(TEST, [1/3, 1/3, 1/3]);
const TEST_LOG_LOSS = scoreMeanLogLoss(TEST, POSTERIOR_PREDICTIVE);
const PRIOR_LOG_LOSS = scoreMeanLogLoss(TEST, [1/3, 1/3, 1/3]);
const TEST_BRIER = scoreBrier(TEST, POSTERIOR_PREDICTIVE);
const PRIOR_BRIER = scoreBrier(TEST, [1/3, 1/3, 1/3]);

type SeasonSummary = {
  season: string;
  period: 0 | 1 | 2;
  matches: number;
  homeWins: number;
  draws: number;
  awayWins: number;
  homeGoals: number;
  awayGoals: number;
};
const PERIODS = projectData.periods;
const SEASONS = projectData.seasons as SeasonSummary[];
import "./styles.css";

type Totals = {
  matches: number;
  homeWins: number;
  draws: number;
  awayWins: number;
  homeGoals: number;
  awayGoals: number;
};

const emptyTotals = (): Totals => ({
  matches: 0, homeWins: 0, draws: 0, awayWins: 0, homeGoals: 0, awayGoals: 0
});

const aggregate = (rows: SeasonSummary[]): Totals => rows.reduce((a, r) => ({
  matches: a.matches + r.matches,
  homeWins: a.homeWins + r.homeWins,
  draws: a.draws + r.draws,
  awayWins: a.awayWins + r.awayWins,
  homeGoals: a.homeGoals + r.homeGoals,
  awayGoals: a.awayGoals + r.awayGoals
}), emptyTotals());

const rate = (x: number, n: number) => n ? x / n : 0;
const percent = (x: number, n: number) => (rate(x, n) * 100).toFixed(1) + "%";

function wilson(successes: number, total: number): [number, number] {
  if (!total) return [0, 0];
  const z = 1.96;
  const p = successes / total;
  const z2 = z * z;
  const denominator = 1 + z2 / total;
  const center = (p + z2 / (2 * total)) / denominator;
  const margin = z * Math.sqrt((p * (1 - p) + z2 / (4 * total)) / total) / denominator;
  return [(center - margin) * 100, (center + margin) * 100];
}

function homeAwayGap(t: Totals) {
  if (!t.matches) return { estimate: 0, low: 0, high: 0 };
  const home = t.homeWins / t.matches;
  const away = t.awayWins / t.matches;
  const estimate = (home - away) * 100;
  // Per match: +1 home win, 0 draw, -1 away win.
  const variance = Math.max(0, home + away - Math.pow(home - away, 2));
  const standardError = Math.sqrt(variance / t.matches) * 100;
  return { estimate, low: estimate - 1.96 * standardError, high: estimate + 1.96 * standardError };
}

function AppContent() {
  const [periodFilter, setPeriodFilter] = useState("all");
  const [seasonFilter, setSeasonFilter] = useState("all");

  const selected = useMemo(() => SEASONS.filter(row =>
    (seasonFilter !== "all"
      ? row.season === seasonFilter
      : periodFilter === "all" || String(row.period) === periodFilter)
  ), [periodFilter, seasonFilter]);

  const availableSeasons = useMemo(() => SEASONS.filter(row =>
    periodFilter === "all" || String(row.period) === periodFilter
  ), [periodFilter]);

  const totals = useMemo(() => aggregate(selected), [selected]);
  const [homeLow, homeHigh] = wilson(totals.homeWins, totals.matches);
  const homeGoalsPerMatch = rate(totals.homeGoals, totals.matches);
  const awayGoalsPerMatch = rate(totals.awayGoals, totals.matches);

  const chartRows = useMemo(() => selected.slice()
    .sort((a, b) => a.season.localeCompare(b.season))
    .map(row => ({
      season: row.season,
      home: rate(row.homeWins, row.matches),
      draw: rate(row.draws, row.matches),
      away: rate(row.awayWins, row.matches)
    })), [selected]);

  const comparison = useMemo(() => PERIODS.map(period => {
    const t = aggregate(SEASONS.filter(row => row.period === period.id));
    const [low, high] = wilson(t.homeWins, t.matches);
    return {
      ...period, ...t,
      homeRate: rate(t.homeWins, t.matches),
      gap: homeAwayGap(t),
      low, high
    };
  }), []);

  const before = comparison.find(p => p.id === 0);
  const covid = comparison.find(p => p.id === 1);
  const covidVsBefore = before && covid ? (covid.homeRate - before.homeRate) * 100 : 0;

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="masthead">
          <div className="monogram">FF</div>
          <div className="masthead-name">FOOTBALL PROBABILITY PROJECT</div>
          <div className="masthead-season">UEFA CHAMPIONS LEAGUE</div>
        </div>
        <div className="eyebrow">THE FORTRESS EFFECT</div>
        <h1>Did home advantage<br /><span>change during COVID?</span></h1>
        <p className="hero-copy">
          An 11-season probability investigation of UEFA Champions League home,
          draw and away results — comparing seasons before, during and after
          COVID disruption.
        </p>
        <div className="hero-meta">
          <span className="status-dot" /> OFFLINE RESEARCH APP <b>·</b>
          1,152 MATCHES <b>·</b> 2015/16–2025/26
        </div>
      </header>

      <section className="filters-panel">
        <div className="filter-heading">
          <div>
            <div className="eyebrow">EXPLORE THE SAMPLE</div>
            <h2>Choose a period or season</h2>
          </div>
          <div className="local-tag">All analysis runs locally</div>
        </div>
        <div className="filters">
          <label>Time period
            <select value={periodFilter} onChange={event => { setPeriodFilter(event.target.value); setSeasonFilter("all"); }}>
              <option value="all">All periods</option>
              {PERIODS.map(p => <option key={p.id} value={String(p.id)}>{p.label}</option>)}
            </select>
          </label>
          <label>UCL season
            <select value={seasonFilter} onChange={event => setSeasonFilter(event.target.value)}>
              <option value="all">All seasons</option>
              {availableSeasons.map(s => <option key={s.season} value={s.season}>{s.season}</option>)}
            </select>
          </label>
          <button className="reset-button" onClick={() => { setPeriodFilter("all"); setSeasonFilter("all"); }}>
            Reset filters
          </button>
        </div>
      </section>

      <section className="section-title">
        <div><div className="eyebrow">01 / THE SCOREBOARD</div><h2>Home advantage, quantified</h2></div>
        <span className="sample-size">n = {totals.matches.toLocaleString()} matches</span>
      </section>

      <section className="metric-grid">
        <article className="metric-card featured">
          <div className="metric-label">HOME WIN PROBABILITY</div>
          <div className="metric-value">{percent(totals.homeWins, totals.matches)}</div>
          <div className="metric-foot">95% Wilson interval: {homeLow.toFixed(1)}–{homeHigh.toFixed(1)}%</div>
        </article>
        <article className="metric-card">
          <div className="metric-label">DRAW PROBABILITY</div>
          <div className="metric-value">{percent(totals.draws, totals.matches)}</div>
          <div className="metric-foot">{totals.draws.toLocaleString()} drawn matches</div>
        </article>
        <article className="metric-card">
          <div className="metric-label">AWAY WIN PROBABILITY</div>
          <div className="metric-value">{percent(totals.awayWins, totals.matches)}</div>
          <div className="metric-foot">{totals.awayWins.toLocaleString()} away wins</div>
        </article>
        <article className="metric-card">
          <div className="metric-label">HOME GOAL ADVANTAGE</div>
          <div className="metric-value">
            {homeGoalsPerMatch - awayGoalsPerMatch >= 0 ? "+" : ""}
            {(homeGoalsPerMatch - awayGoalsPerMatch).toFixed(2)}
          </div>
          <div className="metric-foot">
            {homeGoalsPerMatch.toFixed(2)} home vs {awayGoalsPerMatch.toFixed(2)} away goals / match
          </div>
        </article>
      </section>

      <section className="panel chart-panel">
        <div className="panel-heading">
          <div>
            <div className="eyebrow">02 / SEASON-BY-SEASON</div>
            <h2>How match outcomes are distributed</h2>
            <p>Each column shows the share of home wins, draws and away wins in that season.</p>
          </div>
          <div className="chart-legend-key" aria-label="Chart legend">
            <span><i className="legend-swatch home" />Home win</span>
            <span><i className="legend-swatch draw" />Draw</span>
            <span><i className="legend-swatch away" />Away win</span>
          </div>
        </div>
        {chartRows.length > 0 ? (
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={chartRows} margin={{ top: 14, right: 12, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#263b34" />
                <XAxis dataKey="season" tick={{ fill: "#9daf9f", fontSize: 16 }} axisLine={{ stroke: "#40594d" }} tickLine={false} />
                <YAxis domain={[0, 1]} tickFormatter={value => Math.round(value * 100) + "%"} tick={{ fill: "#9daf9f", fontSize: 16 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 16 }}
                  labelStyle={{ fontWeight: 800, color: "#14251b" }}
                  itemStyle={{ color: "#243b2d" }}
                  formatter={(value, name) => [(Number(value) * 100).toFixed(1) + "%", String(name)]}
                  labelFormatter={label => "Season " + label}
                />
                <Bar dataKey="home" name="Home win" stackId="result" fill="#78c99b" />
                <Bar dataKey="draw" name="Draw" stackId="result" fill="#d9b36a" />
                <Bar dataKey="away" name="Away win" stackId="result" fill="#7d9bb7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : <div className="empty-state">No matches match these filters.</div>}
        <div className="chart-caption">
          <span>↗</span> Home win = home team scored more goals. Draw = equal score. Away win = away team scored more goals.
        </div>
      </section>

      <section className="panel comparison-panel">
        <div className="panel-heading">
          <div>
            <div className="eyebrow">03 / THE COVID-DISRUPTION COMPARISON</div>
            <h2>Before, during and after</h2>
            <p>Reference comparison across the complete 2015/16–2025/26 dataset.</p>
          </div>
        </div>
        <div className="period-grid">
          {comparison.map(card => (
            <article className={"period-card period-" + card.id} key={card.id}>
              <div className="period-title">{card.label}</div>
              <div className="period-subtitle">{card.description}</div>
              <div className="period-probability">{percent(card.homeWins, card.matches)}</div>
              <div className="period-caption">Home wins · {card.matches.toLocaleString()} matches</div>
              <div className="rate-track"><span style={{ width: (card.homeRate * 100) + "%" }} /></div>
              <div className="period-detail">
                <span>Home / Draw / Away</span>
                <b>{card.homeWins} / {card.draws} / {card.awayWins}</b>
              </div>
              <div className="period-detail">
                <span>Home-win 95% CI</span>
                <b>{card.low.toFixed(1)}–{card.high.toFixed(1)}%</b>
              </div>
              <div className="period-detail">
                <span>Home − away win gap</span>
                <b>{card.gap.estimate >= 0 ? "+" : ""}{card.gap.estimate.toFixed(1)} pp</b>
              </div>
            </article>
          ))}
        </div>
        <div className="observation">
          <div className="eyebrow">A FIRST LOOK AT THE DIFFERENCE</div>
          <p>
            In the 2020/21 group stage, the home-win rate was
            <strong> {Math.abs(covidVsBefore).toFixed(1)} percentage points {covidVsBefore < 0 ? "lower" : "higher"}</strong>
            {" "}than the 2015/16–2019/20 baseline. This is a descriptive difference, not an estimate of the causal effect of spectators.
          </p>
        </div>
      </section>

      <section className="panel model-panel">
        <div className="panel-heading">
          <div>
            <div className="eyebrow">04 / BAYESIAN CATEGORICAL MODEL</div>
            <h2>From observed outcomes to predictive probabilities</h2>
            <p>A Dirichlet–categorical model learns the probabilities of a home win, draw and away win from earlier UCL seasons.</p>
          </div>
          <span className="chart-note">Chronological holdout · 2025/26</span>
        </div>
        <div className="model-explainer">
          <div><b>Likelihood</b><span>Match outcomes follow a categorical distribution with probabilities for H, D and A.</span></div>
          <div><b>Prior</b><span>Symmetric Dirichlet(1, 1, 1), giving equal prior weight to all three outcomes.</span></div>
          <div><b>Posterior predictive</b><span>(training count + 1) / (training matches + 3).</span></div>
        </div>
        <div className="model-prob-grid">
          {OUTCOMES.map((outcome, i) => (
            <article className="model-prob-card" key={outcome}>
              <span>{outcome === "H" ? "HOME WIN" : outcome === "D" ? "DRAW" : "AWAY WIN"}</span>
              <strong>{(POSTERIOR_PREDICTIVE[i] * 100).toFixed(1)}%</strong>
              <small>Training count: {TRAIN_COUNTS[i]}</small>
            </article>
          ))}
        </div>
        <div className="evaluation-grid">
          <div className="evaluation-card">
            <span>TEST SCORE (LOG₁₀ LIKELIHOOD)</span>
            <strong>{TEST_SCORE.toFixed(2)}</strong>
            <small>Higher is better · 2025/26, n = {TEST.length}</small>
          </div>
          <div className="evaluation-card">
            <span>UNIFORM BASELINE SCORE</span>
            <strong>{PRIOR_SCORE.toFixed(2)}</strong>
            <small>Equal 33.3% probability for each outcome</small>
          </div>
          <div className="evaluation-card">
            <span>MEAN LOG LOSS (NATS / MATCH)</span>
            <strong>{TEST_LOG_LOSS.toFixed(3)}</strong>
            <small>Uniform baseline: {PRIOR_LOG_LOSS.toFixed(3)} · lower is better</small>
          </div>
          <div className="evaluation-card">
            <span>MULTICLASS BRIER SCORE</span>
            <strong>{TEST_BRIER.toFixed(3)}</strong>
            <small>Uniform baseline: {PRIOR_BRIER.toFixed(3)} · lower is better</small>
          </div>
        </div>
        <div className="model-footnote">
          <b>Evaluation design:</b> The model is fitted using 1,008 matches from 2015/16–2024/25. The subsequent 144 matches from 2025/26 are evaluated separately and are not used to estimate the model probabilities. The log-likelihood score is the sum of log₁₀ predicted probabilities; higher scores are better. Mean log loss is the average negative natural-log probability per match (nats); lower is better. Both are compared with a uniform 1/3–1/3–1/3 baseline.
          <br /><b>Observed test outcomes:</b> {TEST_COUNTS[0]} home wins, {TEST_COUNTS[1]} draws and {TEST_COUNTS[2]} away wins.
          <p className="model-interpretation">The Bayesian model achieved better predictive performance than the uniform baseline, producing lower log loss and Brier scores. This suggests that historical outcome frequencies provide useful predictive information compared with assigning equal probabilities to all three outcomes. However, this evaluation does not establish that the model is optimal or that its predictions will generalise equally well to future seasons.</p>
        </div>
      </section>

      <section className="panel method-panel">
        <div className="method-main">
          <div className="eyebrow">05 / HOW TO READ THE PROBABILITIES</div>
          <h2>What does “home advantage” mean here?</h2>
          <p>
            Home advantage is described using the probability of a home win compared
            with the probabilities of a draw and an away win. We also calculate
            the difference between the home-win and away-win rates.
          </p>
          <div className="formula">Home-win gap = P(Home win) − P(Away win)</div>
          <p>
            A symmetric Dirichlet(1, 1, 1) prior is updated with training match counts. The posterior predictive probability for each outcome is (count + 1) / (N + 3). The home-win interval is a 95% Wilson confidence interval. It expresses
            sampling uncertainty around the observed home-win rate; it does not
            account for every source of bias in the comparison.
          </p>
        </div>
        <aside className="limitation">
          <div className="eyebrow">IMPORTANT DATA LIMITATION</div>
          <h3>This is a pandemic-period proxy — not attendance data.</h3>
          <p>
            The bundled OpenFootball match-result extract includes teams and scores,
            but it does not consistently provide match-by-match crowd attendance
            or verified empty-stadium status.
          </p>
          <p>
            The app compares the COVID-disrupted 2020/21 season with surrounding
            periods. It cannot prove that spectators caused a change in results.
            Team strength, travel restrictions and neutral venues may also matter.
          </p>
          <p>
            The UEFA Champions League introduced a new league-phase format in
            2024/25, replacing the traditional group stage. Although both formats
            provide home and away match outcomes, differences in competition
            structure and scheduling may influence the distribution of results.
            Therefore, comparisons involving later seasons should be interpreted
            with this structural change in mind.
          </p>
        </aside>
      </section>

      <section className="panel conclusion-panel">
        <div className="eyebrow">06 / CONCLUSION</div>
        <h2>What does the evidence suggest?</h2>
        <p>
          Across the 1,152 UEFA Champions League matches examined, home teams won
          more often than away teams, supporting the presence of a home advantage
          in the overall sample. The home-win rate was lower during the 2020/21
          COVID-disrupted season than in the preceding seasons, while it rose again
          in the later period. This pattern is consistent with a possible weakening
          of home advantage during the disruption, but it does not establish that
          reduced stadium attendance was the cause.
        </p>
        <p>
          The Bayesian model provides a second perspective by turning historical
          results into predictive probabilities. On the 2025/26 holdout sample, it
          performed better than the uniform baseline on both log-likelihood and
          Brier score. Overall, the findings illustrate how probability and
          statistical inference can be used to investigate patterns in sports data,
          while also showing why conclusions must be considered alongside the
          limits of the available data and model.
        </p>
      </section>

      <section className="source-panel">
        <div>
          <div className="eyebrow">DATA PROVENANCE</div>
          <h2>Eleven seasons of UCL results</h2>
          <p>
            1,152 group/league-phase matches from 2015/16 through 2025/26.
            The main analysis uses this phase because it provides the most
            comparable home-and-away structure across the selected seasons.
          </p>
        </div>
        <div className="source-links">
          <a href="https://github.com/openfootball/champions-league">OpenFootball · Champions League data</a>
          <a href="https://github.com/openfootball/champions-league/blob/master/LICENSE.md">OpenFootball data licence · CC0 1.0</a>
          <a href="https://www.uefa.com/uefachampionsleague/">UEFA Champions League</a>
        </div>
      </section>

      <footer>
        <span>THE FORTRESS EFFECT · UCL HOME-ADVANTAGE LAB</span>
        <span>Offline React app · No network requests by the application</span>
      </footer>
    </main>
  );
}
