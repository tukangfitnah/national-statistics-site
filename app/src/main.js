// Indonesia in Numbers wiring: hash routing between the six pages and the
// province table's search and sort, which re-render the regions page in
// place. All data is static; the only state is the current route and the
// table's filter.

import { overview, people, economy, regions, compare, sourcesPage } from "./views.js";

const $ = (id) => document.getElementById(id);

const PAGES = [
  { hash: "#/", label: "Overview", render: () => overview() },
  { hash: "#/people", label: "People", render: () => people() },
  { hash: "#/economy", label: "Economy", render: () => economy() },
  { hash: "#/regions", label: "Provinces", render: () => regions(state.query, state.sort) },
  { hash: "#/compare", label: "Compare", render: () => compare() },
  { hash: "#/sources", label: "Sources", render: () => sourcesPage() },
];

const state = { query: "", sort: "population" };

function currentPage() {
  const h = location.hash || "#/";
  return PAGES.find((p) => p.hash === h) ?? PAGES[0];
}

function render() {
  $("nav").innerHTML = PAGES.map(
    (p) => `<a href="${p.hash}" class="${p.hash === (location.hash || "#/") ? "active" : ""}">${p.label}</a>`,
  ).join("");
  const page = currentPage();
  $("page").innerHTML = page.render();
  $("page-title").textContent = page.label;
}

document.addEventListener("input", (e) => {
  if (e.target.id === "province-search") {
    state.query = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const input = $("province-search");
    if (input) {
      input.focus();
      input.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "province-sort") {
    state.sort = e.target.value;
    render();
  }
});

window.addEventListener("hashchange", () => {
  state.query = "";
  state.sort = "population";
  render();
});

render();
