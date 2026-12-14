/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { fetchData } from "./api.js";
import { $skeletonCard, cardQueries, createRecipeCard } from "./global.js";

/**
 * Home page search
 */
const $searchField = document.querySelector("[data-search-field]");
const $searchBtn = document.querySelector("[data-search-btn]");

if ($searchBtn && $searchField) {
  $searchBtn.addEventListener("click", function () {
    const query = $searchField.value.trim();
    if (query) {
      window.location.href = `./recipes.html?q=${encodeURIComponent(query)}`;
    } else {
      window.location.href = "./recipes.html";
    }
  });

  $searchField.addEventListener("keydown", e => {
    if (e.key === "Enter") $searchBtn.click();
  });
}

/**
 * Tab panel navigation
 */
const $tabBtns = document.querySelectorAll("[data-tab-btn]");
const $tabPanels = document.querySelectorAll("[data-tab-panel]");

let [$lastActiveTabPanel] = $tabPanels;
let [$lastActiveTabBtn] = $tabBtns;

addEventOnElements($tabBtns, "click", function () {
  $lastActiveTabPanel.setAttribute("hidden", "");
  $lastActiveTabBtn.setAttribute("aria-selected", "false");
  $lastActiveTabBtn.setAttribute("tabindex", "-1");

  const $currentTabPanel = document.querySelector(`#${this.getAttribute("aria-controls")}`);
  $currentTabPanel.removeAttribute("hidden");
  this.setAttribute("aria-selected", "true");
  this.setAttribute("tabindex", "0");

  $lastActiveTabPanel = $currentTabPanel;
  $lastActiveTabBtn = this;

  addTabContent(this, $currentTabPanel);
});

/**
 * Navigate tabs with arrow keys
 */
addEventOnElements($tabBtns, "keydown", function (e) {
  const $nextElement = this.nextElementSibling;
  const $previousElement = this.previousElementSibling;

  if (e.key === "ArrowRight" && $nextElement) {
    this.setAttribute("tabindex", "-1");
    $nextElement.setAttribute("tabindex", "0");
    $nextElement.focus();
  } else if (e.key === "ArrowLeft" && $previousElement) {
    this.setAttribute("tabindex", "-1");
    $previousElement.setAttribute("tabindex", "0");
    $previousElement.focus();
  } else if (e.key === "Tab") {
    this.setAttribute("tabindex", "-1");
    $lastActiveTabBtn.setAttribute("tabindex", "0");
  }
});

/**
 * Render meal-type tab content
 */
const addTabContent = ($currentTabBtn, $currentTabPanel) => {
  const mealType = $currentTabBtn.textContent.trim().toLowerCase();

  $currentTabPanel.innerHTML = `
    <div class="grid-list">
      ${$skeletonCard.repeat(6)}
    </div>
  `;

  fetchData([["mealType", mealType], ...cardQueries], function (data) {
    $currentTabPanel.innerHTML = "";

    const $gridList = document.createElement("div");
    $gridList.classList.add("grid-list");

    const hits = (data?.hits || []).slice(0, 12);

    if (hits.length) {
      hits.forEach((item, i) => {
        $gridList.appendChild(createRecipeCard(item.recipe, i));
      });
    } else {
      $gridList.innerHTML = `<p class="body-large empty-note">No ${mealType} recipes found right now.</p>`;
    }

    $currentTabPanel.appendChild($gridList);

    const $showMore = document.createElement("a");
    $showMore.href = `./recipes.html?mealType=${encodeURIComponent(mealType)}`;
    $showMore.className = "btn btn-secondary label-large has-state show-more-btn";
    $showMore.textContent = `Explore all ${mealType} recipes`;
    $currentTabPanel.appendChild($showMore);
  });
};

if ($lastActiveTabBtn && $lastActiveTabPanel) {
  addTabContent($lastActiveTabBtn, $lastActiveTabPanel);
}

/**
 * Cuisine slider sections
 */
const cuisineType = ["Asian", "French"];
const $sliderSections = document.querySelectorAll("[data-slider-section]");

for (const [index, $sliderSection] of $sliderSections.entries()) {
  const cuisine = cuisineType[index] || "Mediterranean";
  const labelId = `slider-label-${index + 1}`;
  $sliderSection.setAttribute("aria-labelledby", labelId);

  $sliderSection.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title headline-small" id="${labelId}">Latest ${cuisine} Recipes</h2>
        <div class="slider-controls">
          <button type="button" class="icon-btn has-state slider-arrow" data-slider-prev aria-label="Scroll ${cuisine} recipes left">
            <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>
          </button>
          <button type="button" class="icon-btn has-state slider-arrow" data-slider-next aria-label="Scroll ${cuisine} recipes right">
            <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
          </button>
        </div>
      </div>

      <div class="slider" data-slider-scroll>
        <ul class="slider-wrapper" data-slider-wrapper>
          ${`<li class="slider-item">${$skeletonCard}</li>`.repeat(5)}
        </ul>
      </div>
    </div>
  `;

  const $sliderScroll = $sliderSection.querySelector("[data-slider-scroll]");
  const $sliderWrapper = $sliderSection.querySelector("[data-slider-wrapper]");
  const $prevBtn = $sliderSection.querySelector("[data-slider-prev]");
  const $nextBtn = $sliderSection.querySelector("[data-slider-next]");

  $prevBtn.addEventListener("click", () => {
    $sliderScroll.scrollBy({ left: -320, behavior: "smooth" });
  });

  $nextBtn.addEventListener("click", () => {
    $sliderScroll.scrollBy({ left: 320, behavior: "smooth" });
  });

  fetchData([...cardQueries, ["cuisineType", cuisine.toLowerCase()]], function (data) {
    $sliderWrapper.innerHTML = "";

    const hits = (data?.hits || []).slice(0, 10);

    hits.forEach((item, i) => {
      const $sliderItem = document.createElement("li");
      $sliderItem.classList.add("slider-item");
      $sliderItem.appendChild(createRecipeCard(item.recipe, i));
      $sliderWrapper.appendChild($sliderItem);
    });

    const $loadMoreItem = document.createElement("li");
    $loadMoreItem.classList.add("slider-item");
    $loadMoreItem.innerHTML = `
      <a href="./recipes.html?cuisineType=${encodeURIComponent(cuisine.toLowerCase())}" class="load-more-card has-state">
        <span class="label-large">Show more</span>
        <span class="material-symbols-outlined" aria-hidden="true">navigate_next</span>
      </a>
    `;
    $sliderWrapper.appendChild($loadMoreItem);
  });
}
