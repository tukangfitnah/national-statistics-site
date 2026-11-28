# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/tukangfitnah/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/tukangfitnah/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Indonesia in Numbers is a national statistics site: population, GDP, jobs, prices, provinces and neighbours for Indonesia, 2020–2024 — every figure with its source and year, from BPS (Statistics Indonesia) and the World Bank's World Development Indicators. Six pages: overview, people, economy, provinces (searchable, sortable), a Southeast Asia comparison, and a full sources & method page.

## Run it

```sh
# Open it: serve app/ with any static server, then open index.html
python3 -m http.server 8080 --directory app
# Hand it in (writes app/, screenshots/ and dossier.json to out/):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are renders of the site's own code: `1-overview` (headline indicators, population and GDP charts), `2-economy` (GDP by sector and by expenditure, growth/inflation/jobs), `3-phone` (the overview on a phone), `4-compare` (Indonesia vs. five Southeast Asian neighbours).

## License

MIT. See [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
