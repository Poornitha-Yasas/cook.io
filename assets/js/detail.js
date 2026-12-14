/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { fetchData, ROOT_ENDPOINT } from "./api.js";
import { getTime, scaleIngredientLine, capitalize } from "./module.js";

const $detailContainer = document.querySelector("[data-detail-container]");
const params = new URLSearchParams(window.location.search);
const requestedId = params.get("recipe") || "";

window.ACCESS_POINT = requestedId
  ? `${ROOT_ENDPOINT}/${requestedId}`
  : `${ROOT_ENDPOINT}/avocado-poached-egg-sourdough`;

fetchData(null, data => {
  window.ACCESS_POINT = ROOT_ENDPOINT;

  if (!data?.recipe) {
    $detailContainer.innerHTML = `
      <div class="empty-state detail-empty">
        <span class="material-symbols-outlined empty-icon" aria-hidden="true">menu_book</span>
        <h1 class="headline-small">Recipe not found</h1>
        <p class="body-medium">The recipe you are looking for might have been moved or removed.</p>
        <a href="./recipes.html" class="btn btn-primary label-large">Browse all recipes</a>
      </div>
    `;
    return;
  }

  const {
    images = {},
    image,
    label: title = "Untitled Recipe",
    source: author = "Cook.io Kitchen",
    ingredients = [],
    totalTime: cookingTime = 0,
    calories = 0,
    cuisineType = [],
    dietLabels = [],
    dishType = [],
    healthLabels = [],
    yield: baseServingsRaw = 2,
    ingredientLines = [],
    instructions = [],
    totalNutrients = {},
    uri = ""
  } = data.recipe;

  const baseServings = Math.max(1, Math.round(Number(baseServingsRaw) || 2));
  let currentServings = baseServings;

  document.title = `${title} — Cook.io`;

  const banner = images.LARGE ?? images.REGULAR ?? images.SMALL ?? images.THUMBNAIL ?? {
    url: image || "./assets/images/detail-banner.jpg",
    width: 800,
    height: 600
  };
  const { url: bannerUrl, width = 800, height = 600 } = banner;

  const recipeId = uri.slice(uri.lastIndexOf("_") + 1);
  const isSaved = Boolean(window.localStorage.getItem(`cookio-recipe${recipeId}`));
  const { time, timeUnit } = getTime(cookingTime);

  const tags = [
    ...cuisineType.map(tag => ({ tag, type: "cuisineType" })),
    ...dietLabels.map(tag => ({ tag, type: "diet" })),
    ...dishType.map(tag => ({ tag, type: "dishType" })),
    ...healthLabels.slice(0, 3).map(tag => ({ tag, type: "health" }))
  ];

  const tagElements = tags
    .map(
      ({ tag, type }) =>
        `<a href="./recipes.html?${type}=${encodeURIComponent(tag.toLowerCase())}" class="filter-chip label-large has-state">${capitalize(tag)}</a>`
    )
    .join("");

  const protein = Math.round(totalNutrients.PROCNT?.quantity ?? 0);
  const carbs = Math.round(totalNutrients.CHOCDF?.quantity ?? 0);
  const fat = Math.round(totalNutrients.FAT?.quantity ?? 0);
  const fiber = Math.round(totalNutrients.FIBTG?.quantity ?? 0);

  const instructionItems = instructions.length
    ? instructions
        .map(
          (step, idx) => `
            <li class="instruction-item">
              <span class="step-number label-large" aria-hidden="true">${idx + 1}</span>
              <p class="body-large">${step}</p>
            </li>
          `
        )
        .join("")
    : "";

  $detailContainer.innerHTML = `
    <div class="detail-media-col">
      <a href="./recipes.html" class="back-link label-large">
        <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
        <span>Back to Recipes</span>
      </a>

      <figure class="detail-banner img-holder">
        <img src="${bannerUrl}" width="${width}" height="${height}" alt="${title.replace(/"/g, "&quot;")}"
          class="img-cover" onerror="this.onerror=null;this.src='./assets/images/detail-banner.jpg';">
      </figure>

      <div class="nutrition-card" aria-label="Nutrition facts per serving">
        <h2 class="title-medium nutrition-heading">Nutrition per serving</h2>
        <div class="nutrition-grid">
          <div class="nutrition-item">
            <span class="title-medium">${Math.round(calories)}</span>
            <span class="label-medium">Calories</span>
          </div>
          <div class="nutrition-item">
            <span class="title-medium">${protein}g</span>
            <span class="label-medium">Protein</span>
          </div>
          <div class="nutrition-item">
            <span class="title-medium">${carbs}g</span>
            <span class="label-medium">Carbs</span>
          </div>
          <div class="nutrition-item">
            <span class="title-medium">${fat}g</span>
            <span class="label-medium">Fat</span>
          </div>
          <div class="nutrition-item">
            <span class="title-medium">${fiber}g</span>
            <span class="label-medium">Fiber</span>
          </div>
        </div>
      </div>
    </div>

    <div class="detail-content">
      <div class="title-wrapper">
        <h1 class="display-small">${title}</h1>

        <button class="btn btn-secondary has-state has-icon ${isSaved ? "saved" : "removed"}"
          type="button"
          data-save-btn="${recipeId}"
          onclick="saveRecipe(this, '${recipeId}')">
          <span class="material-symbols-outlined bookmark-add" aria-hidden="true">bookmark_add</span>
          <span class="material-symbols-outlined bookmark" aria-hidden="true">bookmark</span>
          <span class="label-large save-text">Save</span>
          <span class="label-large unsaved-text">Saved</span>
        </button>
      </div>

      <div class="detail-author label-large">
        <span class="span">by</span> ${author}
      </div>

      <div class="detail-stats">
        <div class="stats-item">
          <span class="display-medium">${ingredientLines.length || ingredients.length}</span>
          <span class="label-medium">Ingredients</span>
        </div>

        <div class="stats-item">
          <span class="display-medium">${time || "<1"}</span>
          <span class="label-medium">${timeUnit}</span>
        </div>

        <div class="stats-item">
          <span class="display-medium" data-calories-display>${Math.round(calories)}</span>
          <span class="label-medium">Cal / serving</span>
        </div>
      </div>

      ${tagElements ? `<div class="tag-list">${tagElements}</div>` : ""}

      <div class="ingr-header">
        <div>
          <h2 class="title-medium ingr-title-text">Ingredients</h2>
          <p class="label-medium ingr-progress" data-ingr-progress>0 of ${ingredientLines.length} ready</p>
        </div>

        <div class="serving-scaler" aria-label="Adjust servings">
          <button type="button" class="scaler-btn has-state" data-serving-dec aria-label="Decrease servings">
            <span class="material-symbols-outlined" aria-hidden="true">remove</span>
          </button>
          <span class="label-large scaler-value">
            <strong data-serving-value>${currentServings}</strong>
            <span data-serving-label>${currentServings === 1 ? "serving" : "servings"}</span>
          </span>
          <button type="button" class="scaler-btn has-state" data-serving-inc aria-label="Increase servings">
            <span class="material-symbols-outlined" aria-hidden="true">add</span>
          </button>
        </div>
      </div>

      <ul class="body-large ingr-list" data-ingr-list></ul>

      ${
        instructionItems
          ? `
            <div class="instructions-section">
              <h2 class="title-medium instructions-title">Directions</h2>
              <ol class="instruction-list">${instructionItems}</ol>
            </div>
          `
          : ""
      }
    </div>
  `;

  const $ingrList = $detailContainer.querySelector("[data-ingr-list]");
  const $ingrProgress = $detailContainer.querySelector("[data-ingr-progress]");
  const $servingValue = $detailContainer.querySelector("[data-serving-value]");
  const $servingLabel = $detailContainer.querySelector("[data-serving-label]");
  const $decBtn = $detailContainer.querySelector("[data-serving-dec]");
  const $incBtn = $detailContainer.querySelector("[data-serving-inc]");

  const checkedIndices = new Set();

  const updateProgress = () => {
    if ($ingrProgress) {
      $ingrProgress.textContent = `${checkedIndices.size} of ${ingredientLines.length} ready`;
    }
  };

  const renderIngredients = () => {
    const factor = currentServings / baseServings;
    $ingrList.innerHTML = "";

    ingredientLines.forEach((line, idx) => {
      const scaled = scaleIngredientLine(line, factor);
      const isChecked = checkedIndices.has(idx);
      const $li = document.createElement("li");
      $li.className = `ingr-item ${isChecked ? "checked" : ""}`;

      $li.innerHTML = `
        <label class="ingr-checkbox-label">
          <input type="checkbox" class="ingr-checkbox" ${isChecked ? "checked" : ""}>
          <span class="ingr-checkmark" aria-hidden="true">
            <span class="material-symbols-outlined">check</span>
          </span>
          <span class="ingr-text">${scaled}</span>
        </label>
      `;

      const $checkbox = $li.querySelector(".ingr-checkbox");
      $checkbox.addEventListener("change", () => {
        if ($checkbox.checked) {
          checkedIndices.add(idx);
        } else {
          checkedIndices.delete(idx);
        }
        $li.classList.toggle("checked", $checkbox.checked);
        updateProgress();
      });

      $ingrList.appendChild($li);
    });
  };

  const updateServings = nextVal => {
    currentServings = Math.min(24, Math.max(1, nextVal));
    $servingValue.textContent = String(currentServings);
    $servingLabel.textContent = currentServings === 1 ? "serving" : "servings";
    $decBtn.disabled = currentServings <= 1;
    $incBtn.disabled = currentServings >= 24;
    renderIngredients();
  };

  $decBtn.addEventListener("click", () => updateServings(currentServings - 1));
  $incBtn.addEventListener("click", () => updateServings(currentServings + 1));

  updateServings(baseServings);
  updateProgress();
});
