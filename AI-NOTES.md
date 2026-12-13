# AI Notes

This note records the work completed so far for the Probability for AI project.

## Student decisions and contributions

- The student chose to explore the UEFA Champions League rather than the initially considered IPL direction.
- The student accepted the working topic, **The Fortress Effect**, focused on home-win, draw and away-win outcomes across UCL seasons.
- The student supplied the Stanford final-project starter bundle and its course rules for validation.
- The student's initial numerical prior/guess, formal model choice, and a genuinely locked test-set decision were not recorded in the conversations available while this version was built. They should not be invented after looking at the results.

## AI assistance

- Helped refine the research question and identify the limitation that the available result extract does not provide reliable match-level attendance or spectator-restriction labels.
- Aggregated published OpenFootball UCL season results into season-level counts for the app.
- Implemented the React dashboard, local data representation, filters, probability summaries, confidence intervals, chart, and explanatory limitations.
- Drafted project documentation and checked the app against the supplied Stanford website rules.
- Added an automated GitHub workflow that runs a local mirror of the starter checker rules and packages the `app/` folder.

## Important methodological status

This version is a descriptive probability dashboard. It reports observed outcome proportions and confidence intervals; it does not yet present a complete course-style probabilistic model with a student-chosen prior guess, a locked test set opened once, and a held-out evaluation. The project should not claim those steps have happened. The current COVID comparison is a season-period proxy, not a causal estimate of spectator effects.

## Student review still needed

- Confirm the model story and parameter(s) in the student's own words.
- Decide whether to add a true held-out test set using match-level source data before further analysis.
- Review the findings and limitations and write the final interpretation in the student's own words.
