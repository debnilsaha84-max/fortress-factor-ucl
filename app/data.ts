// Aggregated UEFA Champions League group/league-phase results.
// Source: OpenFootball Champions League season files, 2015-16 through 2025-26.
// https://github.com/openfootball/champions-league
// The source repository dedicates its data under CC0 1.0 (LICENSE.md).
export type SeasonSummary = {
  season: string;
  period: 0 | 1 | 2;
  matches: number;
  homeWins: number;
  draws: number;
  awayWins: number;
  homeGoals: number;
  awayGoals: number;
};
export const PERIODS = [
  { "id": 0, "label": "Before disruption", "description": "2015/16–2019/20" },
  { "id": 1, "label": "COVID-disrupted season", "description": "2020/21" },
  { "id": 2, "label": "Later seasons", "description": "2021/22–2025/26" }
] as const;
export const SEASONS: SeasonSummary[] = [
  { "season": "2015/16", "period": 0, "matches": 96, "homeWins": 53, "draws": 17, "awayWins": 26, "homeGoals": 169, "awayGoals": 111 },
  { "season": "2016/17", "period": 0, "matches": 96, "homeWins": 38, "draws": 30, "awayWins": 28, "homeGoals": 166, "awayGoals": 112 },
  { "season": "2017/18", "period": 0, "matches": 96, "homeWins": 45, "draws": 20, "awayWins": 31, "homeGoals": 173, "awayGoals": 133 },
  { "season": "2018/19", "period": 0, "matches": 96, "homeWins": 44, "draws": 24, "awayWins": 28, "homeGoals": 159, "awayGoals": 116 },
  { "season": "2019/20", "period": 0, "matches": 96, "homeWins": 40, "draws": 22, "awayWins": 34, "homeGoals": 163, "awayGoals": 145 },
  { "season": "2020/21", "period": 1, "matches": 96, "homeWins": 40, "draws": 20, "awayWins": 36, "homeGoals": 146, "awayGoals": 143 },
  { "season": "2021/22", "period": 2, "matches": 96, "homeWins": 47, "draws": 18, "awayWins": 31, "homeGoals": 164, "awayGoals": 133 },
  { "season": "2022/23", "period": 2, "matches": 96, "homeWins": 46, "draws": 19, "awayWins": 31, "homeGoals": 161, "awayGoals": 143 },
  { "season": "2023/24", "period": 2, "matches": 96, "homeWins": 45, "draws": 20, "awayWins": 31, "homeGoals": 169, "awayGoals": 127 },
  { "season": "2024/25", "period": 2, "matches": 144, "homeWins": 77, "draws": 18, "awayWins": 49, "homeGoals": 270, "awayGoals": 200 },
  { "season": "2025/26", "period": 2, "matches": 144, "homeWins": 71, "draws": 25, "awayWins": 48, "homeGoals": 278, "awayGoals": 209 }
];
