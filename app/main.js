// DealHound: search, filter and sort the deals, on hash routes. The deals live
// in data.js, so the site needs no network to show them; each deal links out to
// its store.
//
//   #/                 all deals, with search and filters
//   #/deal/<id>        one deal
//   #/cat/<category>   one category, with the filters set to it
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CHECKED_AT, deals } from "./data.js";
import { dealList, dealPage, notFound } from "./cards.js";

const app = document.getElementById("app");
const count = document.getElementById("count");
const search = document.getElementById("search");
const category = document.getElementById("category");
const store = document.getElementById("store");
const discount = document.getElementById("discount");
const sort = document.getElementById("sort");

const CATEGORIES = [...new Set(deals.map((d) => d.category))].sort();
const STORES = [...new Set(deals.map((d) => d.store))].sort();
const pct = (d) => Math.round((1 - d.price / d.was) * 100);

function fillOptions(select, values, label) {
  select.innerHTML = `<option value="">${label}</option>` + values.map((v) => `<option>${v}</option>`).join("");
}
fillOptions(category, CATEGORIES, "All categories");
fillOptions(store, STORES, "All stores");

const SORTS = {
  verdict: (a, b) => rank(b) - rank(a) || pct(b) - pct(a),
  pct: (a, b) => pct(b) - pct(a),
  saved: (a, b) => b.was - b.price - (a.was - a.price),
  price: (a, b) => a.price - b.price,
};
function rank(d) {
  return d.verdict === "TRUE LOW" ? 2 : d.verdict === "STRONG DEAL" ? 1 : 0;
}

function current() {
  const q = search.value.trim().toLowerCase();
  const min = Number(discount.value);
  let shown = deals.filter(
    (d) =>
      (category.value === "" || d.category === category.value) &&
      (store.value === "" || d.store === store.value) &&
      pct(d) >= min &&
      (q === "" || `${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)),
  );
  shown = [...shown].sort(SORTS[sort.value] || SORTS.verdict);
  return shown;
}

function renderList() {
  const shown = current();
  document.title = "DealHound — Black Friday Deal Finder";
  count.textContent = `Showing ${shown.length} of ${deals.length} deals · prices checked ${new Date(CHECKED_AT).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC`;
  app.innerHTML = dealList(shown);
}

function render() {
  window.__shotReady = false;
  const dealMatch = location.hash.match(/^#\/deal\/([^/?]+)/);
  const catMatch = location.hash.match(/^#\/cat\/(.+)$/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | DealHound`;
    app.innerHTML = found ? dealPage(found) : notFound();
    count.textContent = "";
  } else {
    if (catMatch) {
      const wanted = decodeURIComponent(catMatch[1]);
      if (CATEGORIES.includes(wanted)) category.value = wanted;
    }
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

for (const el of [search, category, store, discount, sort]) {
  el.addEventListener("input", () => {
    if (location.hash.startsWith("#/deal/") || location.hash.startsWith("#/cat/")) {
      history.replaceState(null, "", "#/");
    }
    renderList();
  });
}
window.addEventListener("hashchange", render);
render();
