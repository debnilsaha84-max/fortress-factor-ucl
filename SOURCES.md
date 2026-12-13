# Sources

## Dataset

- **OpenFootball — UEFA Champions League results.** Season result files from `2015-16/cl.txt` through `2025-26/cl.txt`, used to compile the group/league-phase match outcomes and goals in both `app/data.json` and `app/matches.json`.
- Repository: https://github.com/openfootball/champions-league
- Data licence: CC0 1.0 Universal dedication, as stated in the source repository's LICENSE.md: https://github.com/openfootball/champions-league/blob/master/LICENSE.md

## Competition context

- **UEFA Champions League official competition site:** https://www.uefa.com/uefachampionsleague/
- Used for competition context and naming, not as a source for the bundled match-level counts.

## Data handling

The website bundles compact season-level counts in `app/data.json`. It does not download data at runtime. The analysis uses 1,152 group/league-phase match results across eleven seasons. Knockout rounds and finals are outside the bundled analysis.
