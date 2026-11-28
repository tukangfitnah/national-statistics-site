// Indonesia in Numbers — every figure with its source and year.
// Population and sector figures are from BPS (Statistics Indonesia);
// dollar figures and cross-country comparisons are from the World Bank's
// World Development Indicators; trade figures are from Destatis'
// international statistics (which republishes the WDI/UN series). Nothing
// here is estimated by this site: each number names its publisher.

export const COUNTRY = {
  name: "Indonesia",
  capital: "Jakarta",
  language: "Indonesian",
  currency: "Indonesian rupiah (IDR)",
  landAreaKm2: 1892555,
  landAreaSource: "World Bank WDI, 2024",
};

// Headline indicators, each with its value, unit, source and year.
export const HEADLINES = [
  { label: "Population", value: "281.6 million", note: "4th largest in the world", source: "BPS, 2024", year: 2024 },
  { label: "GDP", value: "$1.40 trillion", note: "16th largest economy", source: "World Bank WDI, 2024", year: 2024 },
  { label: "GDP per capita", value: "$4,925", note: "Upper-middle income", source: "World Bank WDI, 2024", year: 2024 },
  { label: "GDP growth", value: "5.0%", note: "Real, year on year", source: "BPS, 2024", year: 2024 },
  { label: "Unemployment", value: "4.91%", note: "August, 7.47m people", source: "BPS Sakernas, Aug 2024", year: 2024 },
  { label: "Inflation", value: "1.57%", note: "Consumer prices, annual", source: "BPS / Bank Indonesia, 2024", year: 2024 },
  { label: "Life expectancy", value: "71.3 years", note: "Women 73.4 · men 69.2", source: "World Bank WDI, 2024", year: 2024 },
  { label: "Poverty rate", value: "8.57%", note: "24.06m people below the line", source: "BPS, Sep 2024", year: 2024 },
];

// Population, millions, 2020–2024 (BPS).
export const POPULATION_SERIES = [
  { year: 2020, value: 269.6 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.7 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Nominal GDP, billion US$, 2020–2024 (World Bank WDI / IMF).
export const GDP_SERIES = [
  { year: 2020, value: 1059.1 },
  { year: 2021, value: 1186.5 },
  { year: 2022, value: 1319.1 },
  { year: 2023, value: 1371.2 },
  { year: 2024, value: 1396.3 },
];

// Real GDP growth, % (BPS).
export const GROWTH_SERIES = [
  { year: 2020, value: -2.1 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.3 },
  { year: 2023, value: 5.0 },
  { year: 2024, value: 5.0 },
];

// Inflation, % (BPS / Bank Indonesia).
export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate, % (BPS Sakernas, August).
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Age structure, % of population, 2024 (World Bank WDI).
export const AGE_STRUCTURE = [
  { label: "Ages 0–14", value: 24.6, note: "69.3 million children" },
  { label: "Ages 15–64", value: 68.1, note: "191.8 million working age" },
  { label: "Ages 65+", value: 7.3, note: "20.6 million older people" },
];

// GDP by sector, share of GDP, 2024 (BPS, nominal).
export const SECTORS = [
  { label: "Manufacturing", value: 19.0, amount: "Rp 4,203 trillion" },
  { label: "Wholesale & retail trade", value: 13.1, amount: "Rp 2,893 trillion" },
  { label: "Agriculture, forestry & fishery", value: 12.6, amount: "Rp 2,792 trillion" },
  { label: "Construction", value: 10.1, amount: "Rp 2,234 trillion" },
  { label: "Mining & quarrying", value: 9.2, amount: "Rp 2,027 trillion" },
  { label: "Transport & warehousing", value: 6.1, amount: "Rp 1,358 trillion" },
  { label: "Information & communication", value: 4.3, amount: "Rp 960 trillion" },
  { label: "Financial services & insurance", value: 4.2, amount: "Rp 923 trillion" },
  { label: "Government administration", value: 3.0, amount: "Rp 674 trillion" },
  { label: "Education", value: 2.8, amount: "Rp 621 trillion" },
  { label: "Hotels, restaurants & catering", value: 2.6, amount: "Rp 584 trillion" },
  { label: "Real estate", value: 2.4, amount: "Rp 521 trillion" },
];

// GDP by expenditure, share, 2024 (BPS).
export const EXPENDITURE = [
  { label: "Household consumption", value: 54.0, note: "Rp 11,965 trillion" },
  { label: "Exports of goods & services", value: 22.2, note: "$266.3bn of goods" },
  { label: "Government consumption", value: 7.7, note: "Final consumption" },
  { label: "Imports of goods & services", value: -20.4, note: "$235.2bn of goods" },
];

// Largest provinces by population, millions, 2024 (BPS).
export const PROVINCES = [
  { name: "West Java", population: 50.35, share: 17.9, island: "Java" },
  { name: "East Java", population: 41.81, share: 14.8, island: "Java" },
  { name: "Central Java", population: 37.89, share: 13.5, island: "Java" },
  { name: "North Sumatra", population: 15.59, share: 5.5, island: "Sumatra" },
  { name: "Banten", population: 12.43, share: 4.4, island: "Java" },
  { name: "Jakarta", population: 10.68, share: 3.8, island: "Java" },
  { name: "South Sulawesi", population: 9.46, share: 3.4, island: "Sulawesi" },
  { name: "Lampung", population: 9.42, share: 3.3, island: "Sumatra" },
];

// Southeast Asian neighbours, 2024 (World Bank WDI).
export const NEIGHBOURS = [
  { name: "Singapore", population: 6.0, gdpPerCapita: 94897, growth: 4.4 },
  { name: "Malaysia", population: 35.6, gdpPerCapita: 11874, growth: 5.1 },
  { name: "Thailand", population: 71.7, gdpPerCapita: 7387, growth: 2.5 },
  { name: "Indonesia", population: 281.6, gdpPerCapita: 4925, growth: 5.0 },
  { name: "Vietnam", population: 101.0, gdpPerCapita: 4717, growth: 7.1 },
  { name: "Philippines", population: 115.8, gdpPerCapita: 3985, growth: 5.7 },
];

export const SOURCES = [
  { publisher: "BPS — Statistics Indonesia", covers: "Population, GDP (rupiah), GDP by sector and by expenditure, unemployment (Sakernas), inflation, poverty", years: "2020–2024" },
  { publisher: "World Bank — World Development Indicators", covers: "Population, GDP and GDP per capita in US dollars, life expectancy, age structure, fertility, urban share", years: "2023–2024" },
  { publisher: "Bank Indonesia", covers: "Inflation (CPI) series", years: "2020–2024" },
  { publisher: "Destatis — Federal Statistical Office of Germany", covers: "Exports and imports of goods, land area, population density", years: "2023–2024" },
  { publisher: "IMF — World Economic Outlook", covers: "Nominal GDP history in US dollars", years: "2020–2024" },
];

export const OTHER_FACTS = [
  { label: "Fertility rate", value: "2.1 children per woman", source: "World Bank WDI, 2023" },
  { label: "Urban population", value: "58.8%", source: "World Bank WDI, 2024" },
  { label: "Population density", value: "149 people per km²", source: "World Bank WDI, 2023" },
  { label: "Foreign direct investment", value: "$24.2 billion", source: "World Bank WDI, 2024" },
  { label: "Government debt", value: "40.2% of GDP", source: "IMF WEO, 2024" },
  { label: "GDP (PPP)", value: "$4.10 trillion", source: "World Bank WDI (constant 2021 intl$) / CIA, 2024" },
];
