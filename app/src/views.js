// The pages. Each view is a function of the data that returns its HTML;
// main.js mounts it and wires the controls. Every figure names its source
// and year, on the card itself or in the section's source line.

import { COUNTRY, HEADLINES, POPULATION_SERIES, GDP_SERIES, GROWTH_SERIES, INFLATION_SERIES, UNEMPLOYMENT_SERIES, AGE_STRUCTURE, SECTORS, EXPENDITURE, PROVINCES, NEIGHBOURS, SOURCES, OTHER_FACTS } from "./data.js";
import { barChart, donut, lineChart } from "./charts.js";

function srcLine(text) {
  return `<p class="src">Source: ${text}</p>`;
}

export function overview() {
  return `
  <section class="hero">
    <h2>Indonesia at a glance</h2>
    <p class="lede">The world's fourth most populous country and Southeast Asia's largest economy — 281.6 million people across more than 17,000 islands, with an economy of $1.40 trillion in 2024. Capital ${COUNTRY.capital} · language ${COUNTRY.language} · currency ${COUNTRY.currency} · land area ${COUNTRY.landAreaKm2.toLocaleString("en-US")} km².</p>
    <div class="stat-grid">
      ${HEADLINES.map((h) => `<div class="stat">
        <span class="stat-label">${h.label}</span>
        <span class="stat-value">${h.value}</span>
        <span class="stat-note">${h.note}</span>
        <span class="stat-src">${h.source}</span>
      </div>`).join("")}
    </div>
  </section>
  <div class="two-col">
    <section class="panel">
      <h3>Population, 2020–2024</h3>
      ${lineChart(POPULATION_SERIES, { unit: "m", decimals: 1, color: "#0f4c5c" })}
      ${srcLine("BPS — Statistics Indonesia, population projections. 2024: 281.6 million, growing about 0.8% a year.")}
    </section>
    <section class="panel">
      <h3>GDP, 2020–2024</h3>
      ${lineChart(GDP_SERIES, { unit: "", decimals: 0, color: "#b97e1e" })}
      <p class="chart-note">Billion US dollars, nominal. ${srcLine("World Bank WDI / IMF World Economic Outlook. 2024: $1,396.3bn, ranked 16th in the world.")}</p>
    </section>
  </div>
  <section class="panel">
    <h3>More numbers</h3>
    <div class="fact-grid">
      ${OTHER_FACTS.map((f) => `<div class="fact"><span class="fact-label">${f.label}</span><strong>${f.value}</strong><span class="fact-src">${f.source}</span></div>`).join("")}
    </div>
  </section>`;
}

export function people() {
  return `
  <section class="hero">
    <h2>People</h2>
    <p class="lede">A young country: more than two-thirds of Indonesians are of working age, and the population is still growing by about 2.9 million people a year.</p>
  </section>
  <div class="two-col">
    <section class="panel">
      <h3>Age structure, 2024</h3>
      ${barChart(AGE_STRUCTURE.map((a) => ({ label: a.label, value: a.value, note: a.note })), "%")}
      ${srcLine("World Bank WDI, 2024. Ages 0–14: 24.6% · ages 15–64: 68.1% · ages 65+: 7.3%.")}
      <p>Indonesia is in its demographic dividend: the working-age share is at its peak, and the elderly share is still small — but it is ageing: the 65+ share was 5.7% in 2015 and 7.3% in 2024.</p>
    </section>
    <section class="panel">
      <h3>Population growth, 2020–2024</h3>
      ${lineChart(POPULATION_SERIES, { unit: "m", decimals: 1, color: "#0f4c5c" })}
      ${srcLine("BPS, 2024. Growth slowed from 1.25% a year in 2010–2020 to about 0.8% in 2024.")}
      <h3>Health &amp; family</h3>
      <ul class="plain-list">
        <li><strong>Life expectancy 71.3 years</strong> — women 73.4, men 69.2 (World Bank WDI, 2024).</li>
        <li><strong>Fertility 2.1 children per woman</strong> — at replacement level (World Bank WDI, 2023).</li>
        <li><strong>58.8% urban</strong> — up from 53.7% in 2015 (World Bank WDI, 2024).</li>
        <li><strong>149 people per km²</strong> — but Java holds 55.7% of the population on about 7% of the land (World Bank WDI, 2023; BPS).</li>
      </ul>
    </section>
  </div>
  <section class="panel">
    <h3>Where people live</h3>
    <p>Java's six provinces hold 156.9 million people — 55.7% of the country. The most populous province, West Java (50.35 million), has more people than Spain. <a class="link-btn" href="#/regions">See all provinces →</a></p>
    ${srcLine("BPS, 2024.")}
  </section>`;
}

export function economy() {
  const top = SECTORS.slice(0, 5);
  const other = 100 - top.reduce((s, x) => s + x.value, 0);
  return `
  <section class="hero">
    <h2>Economy</h2>
    <p class="lede">A $1.40 trillion economy that grew 5.0% in 2024, driven by household spending — 54.0% of GDP — and a manufacturing sector worth Rp 4,203 trillion.</p>
  </section>
  <div class="two-col">
    <section class="panel">
      <h3>What the economy makes, 2024</h3>
      ${donut([
        { label: "Manufacturing", value: 19.0, color: "#0f4c5c" },
        { label: "Trade", value: 13.1, color: "#b97e1e" },
        { label: "Agriculture", value: 12.6, color: "#2a7d4f" },
        { label: "Construction", value: 10.1, color: "#6a9a8a" },
        { label: "Mining", value: 9.2, color: "#8a6d3b" },
        { label: "All other sectors", value: other, color: "#c9d6ce" },
      ])}
      ${srcLine("BPS, 2024, nominal GDP by sector. Total GDP Rp 22,139 trillion.")}
    </section>
    <section class="panel">
      <h3>GDP by sector, share of GDP</h3>
      ${barChart(SECTORS.map((s) => ({ label: s.label, value: s.value, note: s.amount })), "%")}
      ${srcLine("BPS, 2024. Broad split: agriculture 12.6% · industry 39.3% · services 43.8%.")}
    </section>
  </div>
  <div class="two-col">
    <section class="panel">
      <h3>What the economy spends on, 2024</h3>
      ${barChart(EXPENDITURE.map((e) => ({ label: e.label, value: e.value, note: e.note })), "%")}
      ${srcLine("BPS, 2024, GDP by expenditure. Exports $266.3bn of goods; imports $235.2bn (Destatis, 2024).")}
    </section>
    <section class="panel">
      <h3>Growth, inflation &amp; jobs</h3>
      <h4>Real GDP growth, %</h4>
      ${lineChart(GROWTH_SERIES, { unit: "%", decimals: 1, color: "#0f4c5c" })}
      ${srcLine("BPS, 2024. The economy contracted 2.1% in the pandemic year 2020, then grew 3.7%, 5.3%, 5.0% and 5.0%.")}
      <h4>Inflation, %</h4>
      ${lineChart(INFLATION_SERIES, { unit: "%", decimals: 2, color: "#b97e1e" })}
      ${srcLine("BPS / Bank Indonesia, 2024. Inflation spiked to 5.51% in 2022, then fell to 1.57% in 2024.")}
      <h4>Unemployment, %</h4>
      ${lineChart(UNEMPLOYMENT_SERIES, { unit: "%", decimals: 2, color: "#2a7d4f" })}
      ${srcLine("BPS Sakernas, August each year. 4.91% in August 2024 — 7.47 million people out of a 152.11 million labour force.")}
    </section>
  </div>`;
}

export function regions(query = "", sort = "population") {
  const q = query.trim().toLowerCase();
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
  if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "share") list = [...list].sort((a, b) => b.share - a.share);
  else list = [...list].sort((a, b) => b.population - a.population);
  return `
  <section class="hero">
    <h2>Provinces</h2>
    <p class="lede">Indonesia has 38 provinces. These eight hold 187.6 million people — 66.6% of the country. Five of the six largest are on Java, an island that covers about 7% of the land.</p>
    <div class="filter-row">
      <label>Search <input id="province-search" type="search" value="${query.replaceAll('"', "&quot;")}" placeholder="Province or island, e.g. Java"></label>
      <label>Sort by <select id="province-sort">
        <option value="population"${sort === "population" ? " selected" : ""}>Population</option>
        <option value="share"${sort === "share" ? " selected" : ""}>Share of country</option>
        <option value="name"${sort === "name" ? " selected" : ""}>Name</option>
      </select></label>
      <span class="summary-line">${list.length} of 8 provinces shown</span>
    </div>
  </section>
  <section class="panel">
    <table class="prov-table">
      <thead><tr><th>Province</th><th>Island</th><th class="r">Population</th><th class="r">Share of Indonesia</th><th class="r">vs. a country</th></tr></thead>
      <tbody>
      ${list.map((p) => `<tr>
        <td><strong>${p.name}</strong></td>
        <td>${p.island}</td>
        <td class="r">${p.population.toFixed(2)} million</td>
        <td class="r">${p.share.toFixed(1)}%</td>
        <td class="r">${compareCountry(p.name)}</td>
      </tr>`).join("")}
      </tbody>
    </table>
    ${srcLine("BPS, 2024. Java's six provinces together: 156.93 million people, 55.7% of Indonesia.")}
    <p class="hint">West Java alone (50.35 million) has more people than Spain (48 million); East Java (41.81 million) has more than Poland (38 million); Central Java (37.89 million) is close behind Canada (40 million). Country populations: World Bank WDI, 2024.</p>
  </section>`;
}

function compareCountry(name) {
  const map = {
    "West Java": "more than Spain",
    "East Java": "more than Poland",
    "Central Java": "almost Canada",
    "North Sumatra": "more than Sweden",
    "Banten": "more than Portugal",
    "Jakarta": "more than Hungary",
    "South Sulawesi": "more than Austria",
    "Lampung": "more than Switzerland",
  };
  return map[name] || "—";
}

export function compare() {
  const sorted = [...NEIGHBOURS].sort((a, b) => b.gdpPerCapita - a.gdpPerCapita);
  return `
  <section class="hero">
    <h2>Indonesia vs. its neighbours</h2>
    <p class="lede">Indonesia is Southeast Asia's biggest economy by far — $1.40 trillion, more than twice Thailand's — but its income per person, $4,925, is fifth of these six, ahead of only Vietnam and the Philippines.</p>
  </section>
  <section class="panel">
    <h3>GDP per capita, 2024 (US$)</h3>
    ${barChart(sorted.map((n) => ({ label: n.name, value: n.gdpPerCapita, note: n.name === "Indonesia" ? "← Indonesia" : "" })), "")}
    ${srcLine("World Bank WDI, 2024, nominal GDP per capita. Singapore $94,897 · Malaysia $11,874 · Thailand $7,387 · Indonesia $4,925 · Vietnam $4,717 · Philippines $3,985.")}
  </section>
  <section class="panel">
    <h3>The six economies side by side</h3>
    <table class="prov-table">
      <thead><tr><th>Country</th><th class="r">Population</th><th class="r">GDP per capita</th><th class="r">GDP growth 2024</th></tr></thead>
      <tbody>
      ${sorted.map((n) => `<tr>
        <td><strong>${n.name}</strong>${n.name === "Indonesia" ? " ← this site" : ""}</td>
        <td class="r">${n.population.toFixed(1)} million</td>
        <td class="r">$${n.gdpPerCapita.toLocaleString("en-US")}</td>
        <td class="r">${n.growth.toFixed(1)}%</td>
      </tr>`).join("")}
      </tbody>
    </table>
    ${srcLine("World Bank WDI, 2024. Population: BPS for Indonesia, WDI for the rest. Growth: real GDP growth, 2024.")}
    <p class="hint">Income per person is not the whole story: on a purchasing-power basis Indonesia's GDP per capita is about $16,500 (World Bank, 2024), because prices are lower than in Singapore or Malaysia.</p>
  </section>`;
}

export function sourcesPage() {
  return `
  <section class="hero">
    <h2>Sources &amp; method</h2>
    <p class="lede">Every figure on this site names its publisher and year. Figures from different publishers can disagree slightly — BPS's population projection for 2024 is 281.6 million, while the World Bank's series gives 283.5 million — because they count differently. Where two sources disagree, this site uses one consistently and says which.</p>
  </section>
  <section class="panel">
    <h3>Publishers</h3>
    <table class="prov-table">
      <thead><tr><th>Publisher</th><th>What it covers here</th><th>Years</th></tr></thead>
      <tbody>
      ${SOURCES.map((s) => `<tr><td><strong>${s.publisher}</strong></td><td>${s.covers}</td><td>${s.years}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>
  <section class="panel">
    <h3>How to read the figures</h3>
    <ul class="plain-list">
      <li><strong>Nominal GDP</strong> is measured at current prices in US dollars; it moves with the exchange rate. <strong>Real growth</strong> strips out price changes.</li>
      <li><strong>GDP per capita</strong> divides GDP by population; it is an average, not a typical income — the median Indonesian earns less than $4,925 a year.</li>
      <li><strong>Unemployment</strong> is the open unemployment rate from the August National Labour Force Survey (Sakernas): people without work who are looking for it. It does not count underemployment.</li>
      <li><strong>Poverty</strong> is the national poverty line: 8.57% in September 2024. The World Bank's $6.85-a-day line for upper-middle-income countries puts about 60% of Indonesians below it — a different line, not a different country.</li>
      <li><strong>Provinces</strong> are the 38 first-level divisions; populations are BPS 2024 mid-year estimates.</li>
      <li><strong>GDP (PPP)</strong> is shown in constant 2021 international dollars ($4.10 trillion, World Bank WDI / CIA, 2024). In current international dollars the 2024 total is about $4.66 trillion — that is the basis for the per-capita PPP figure of about $16,500 on the comparison page.</li>
    </ul>
    <p class="hint">Indonesia in Numbers is an independent statistics site. It is not affiliated with BPS, the World Bank or any government.</p>
  </section>`;
}
