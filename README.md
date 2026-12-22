# Brendan R. Peery · Applied Statistics & Analytics

[Visit the portfolio](https://brendanpeeryanalytics.github.io/)

This single-page Quarto portfolio presents five studies with charts and links to their R or SQL repositories.

## Updating the site

1. Edit the introduction, education or contact section in `index.qmd`. Edit study summaries, source links and the printable résumé in `portfolio.js`. Charts are local PNGs. The season slider uses the yearly percentage of attempts classified as threes from the WNBA project's zones.csv.
2. In a terminal in this directory, run `quarto render index.qmd`. The custom template is `template.html`. Keep the generated `index.html` beside the stylesheet, JavaScript and images.
3. Preview `index.html` locally. Check the filter buttons, chart slider and case study links.
4. Commit source changes, generated HTML and any updated assets to main. GitHub Pages serves the repository root.

The WNBA Tableau story is hosted by Ryan Morrow. The MLB proposal graphic uses ESPN team marks via [team-logos](https://github.com/frertommy/team-logos). Team marks belong to their owners. The housing study credits Brendan Peery, Whitney Tippets and Taran Stout. Each linked repository documents its data sources and limitations.
