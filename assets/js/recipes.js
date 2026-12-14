/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { fetchData } from "./api.js";
import { $skeletonCard, cardQueries, createRecipeCard } from "./global.js";
import { capitalize } from "./module.js";

/**
 * Accordion
 */
const $accordions = document.querySelectorAll("[data-accordion]");

const initAccordion = function ($element) {
  const $button = $element.querySelector("[data-accordion-btn]");
  if (!$button) return;

  let isExpanded = $button.getAttribute("aria-expanded") === "true";

  $button.addEventListener("click", function () {
    isExpanded = !isExpanded;
    this.setAttribute("aria-expanded", String(isExpanded));
  });
};

for (const $accordion of $accordions) initAccordion($accordion);

/**
 * Filter bar toggle for mobile screen
 */
const $filterBar = document.querySelector("[data-filter-bar]");
const $filterTogglers = document.querySelectorAll("[data-filter-toggler]");
const $overlay = document.querySelector("[data-overlay]");

const closeFilterBar = () => {
  $filterBar.classList.remove("active");
  $overlay.classList.remove("active");
  document.body.style.overflow = "";
};

addEventOnElements($filterTogglers, "click", function () {
  const isActive = $filterBar.classList.toggle("active");
  $overlay.classList.toggle("active", isActive);
  document.body.style.overflow = isActive ? "hidden" : "";
});

window.addEventListener("keydown", e => {
  if (e.key === "Escape" && $filterBar.classList.contains("active")) {
    closeFilterBar();
  }
});

/**
 * Filter submit and clear
 */
const $filterSubmit = document.querySelector("[data-filter-submit]");
const $filterClear = document.querySelector("[data-filter-clear]");
const $filterSearch = $filterBar.querySelector("input[type='search']");

const applyFilters = () => {
  const $filterCheckboxes = $filterBar.querySelectorAll("input:checked");
  const params = new URLSearchParams();

  if ($filterSearch.value.trim()) {
    params.append("q", $filterSearch.value.trim());
  }

  for (const $checkbox of $filterCheckboxes) {
    const key = $checkbox.closest("[data-filter]")?.dataset.filter;
    if (key) params.append(key, $checkbox.value);
  }

  const queryString = params.toString();
  window.location.href = queryString ? `./recipes.html?${queryString}` : "./recipes.html";
};

$filterSubmit.addEventListener("click", applyFilters);

$filterSearch.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    applyFilters();
  }
});

$filterClear.addEventListener("click", function () {
  const $filterCheckboxes = $filterBar.querySelectorAll("input:checked");
  $filterCheckboxes.forEach(elem => { elem.checked = false; });
  $filterSearch.value = "";
});

/**
 * Parse URL query parameters safely
 */
const urlParams = new URLSearchParams(window.location.search);
const queries = [];
for (const [key, value] of urlParams.entries()) {
  if (value.trim()) queries.push([key, value.trim()]);
}

const $filterCount = document.querySelector("[data-filter-count]");
if (queries.length) {
  $filterCount.style.display = "inline-flex";
  $filterCount.textContent = String(queries.length);
} else {
  $filterCount.style.display = "none";
}

// Restore form inputs from URL params
for (const [key, value] of queries) {
  if (key === "q") {
    $filterSearch.value = value;
  } else {
    const $container = $filterBar.querySelector(`[data-filter="${CSS.escape(key)}"]`);
    const $input = $container
      ? Array.from($container.querySelectorAll("input")).find(
          el => el.value.toLowerCase() === value.toLowerCase()
        )
      : null;
    if ($input) {
      $input.checked = true;
      const $accordionBtn = $input.closest("[data-accordion]")?.querySelector("[data-accordion-btn]");
      if ($accordionBtn) $accordionBtn.setAttribute("aria-expanded", "true");
    }
  }
}

/**
 * Render active filter chips bar
 */
const $activeFilters = document.querySelector("[data-active-filters]");
if ($activeFilters && queries.length) {
  $activeFilters.hidden = false;
  const labelMap = {
    q: "Search",
    time: "Time",
    ingr: "Ingredients",
    calories: "Calories",
    diet: "Diet",
    health: "Health",
    mealType: "Meal",
    dishType: "Dish",
    cuisineType: "Cuisine"
  };

  queries.forEach(([key, value], idx) => {
    const $chip = document.createElement("button");
    $chip.type = "button";
    $chip.className = "active-filter-chip label-medium has-state";
    $chip.innerHTML = `
      <span>${labelMap[key] || capitalize(key)}: ${capitalize(value.replace(/-/g, " "))}</span>
      <span class="material-symbols-outlined" aria-hidden="true">close</span>
    `;
    $chip.addEventListener("click", () => {
      const nextParams = new URLSearchParams();
      queries.forEach(([k, v], i) => {
        if (i !== idx) nextParams.append(k, v);
      });
      const qs = nextParams.toString();
      window.location.href = qs ? `./recipes.html?${qs}` : "./recipes.html";
    });
    $activeFilters.appendChild($chip);
  });

  const $resetAll = document.createElement("a");
  $resetAll.href = "./recipes.html";
  $resetAll.className = "clear-filters-link label-medium";
  $resetAll.textContent = "Clear all";
  $activeFilters.appendChild($resetAll);
}

/**
 * Floating mobile filter button on scroll
 */
const $filterBtn = document.querySelector("[data-filter-btn]");
if ($filterBtn) {
  window.addEventListener("scroll", () => {
    $filterBtn.classList.toggle("active", window.scrollY >= 120);
  }, { passive: true });
}

/**
 * Fetch and render recipes
 */
const $gridList = document.querySelector("[data-grid-list]");
const $loadMore = document.querySelector("[data-load-more]");
const $resultsCount = document.querySelector("[data-results-count]");

const defaultQueries = [
  ["mealType", "breakfast"],
  ["mealType", "dinner"],
  ["mealType", "lunch"],
  ["mealType", "snack"],
  ["mealType", "teatime"],
  ...cardQueries
];

$gridList.innerHTML = $skeletonCard.repeat(8);
let nextPageUrl = "";
let requestedBefore = true;

const renderRecipeList = data => {
  (data?.hits || []).forEach((item, index) => {
    $gridList.appendChild(createRecipeCard(item.recipe, index));
  });
};

fetchData(queries.length ? [...queries, ...cardQueries] : defaultQueries, data => {
  nextPageUrl = data?._links?.next?.href || "";
  $gridList.innerHTML = "";
  requestedBefore = false;

  const hits = data?.hits || [];
  if ($resultsCount) {
    $resultsCount.textContent = hits.length
      ? `${hits.length} ${hits.length === 1 ? "recipe" : "recipes"}`
      : "0 recipes";
  }

  if (hits.length) {
    renderRecipeList(data);
    if (!nextPageUrl) {
      $loadMore.innerHTML = `<p class="body-medium info-text">You've reached the end of the recipes.</p>`;
    }
  } else {
    $gridList.innerHTML = `
      <div class="empty-state">
        <span class="material-symbols-outlined empty-icon" aria-hidden="true">restaurant_menu</span>
        <h3 class="headline-small">No matching recipes found</h3>
        <p class="body-medium">Try adjusting your search keywords or removing one of the active filters.</p>
        <a href="./recipes.html" class="btn btn-primary label-large">Reset all filters</a>
      </div>
    `;
    $loadMore.innerHTML = "";
  }
});

/**
 * Infinite scroll for paginated API responses
 */
const CONTAINER_MAX_WIDTH = 1200;
const CONTAINER_MAX_CARD = 6;

window.addEventListener("scroll", async () => {
  if ($loadMore.getBoundingClientRect().top < window.innerHeight && !requestedBefore && nextPageUrl) {
    $loadMore.innerHTML = $skeletonCard.repeat(
      Math.max(2, Math.round(($loadMore.clientWidth / CONTAINER_MAX_WIDTH) * CONTAINER_MAX_CARD))
    );
    requestedBefore = true;

    try {
      const response = await fetch(nextPageUrl);
      if (response.ok) {
        const data = await response.json();
        nextPageUrl = data?._links?.next?.href || "";
        renderRecipeList(data);
      } else {
        nextPageUrl = "";
      }
    } catch {
      nextPageUrl = "";
    }

    $loadMore.innerHTML = nextPageUrl ? "" : `<p class="body-medium info-text">No more recipes</p>`;
    requestedBefore = false;
  }
}, { passive: true });
