/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { fetchData, ROOT_ENDPOINT } from "./api.js";
import { getTime, capitalize } from "./module.js";

/**
 * Add event listener on multiple elements
 * @param {NodeList | Array<Element>} $elements
 * @param {string} eventType
 * @param {Function} callback
 */
window.addEventOnElements = ($elements, eventType, callback) => {
  for (const $element of $elements) {
    $element.addEventListener(eventType, callback);
  }
};

export const cardQueries = [
  ["field", "uri"],
  ["field", "label"],
  ["field", "image"],
  ["field", "totalTime"]
];

/**
 * Skeleton loading card
 */
export const $skeletonCard = `
  <div class="card skeleton-card" aria-hidden="true">
    <div class="skeleton card-banner"></div>
    <div class="card-body">
      <div class="skeleton card-title"></div>
      <div class="skeleton card-text"></div>
    </div>
  </div>
`;

/**
 * Count saved recipes in localStorage and sync all header/mobile badges
 */
export const getSavedRecipeKeys = () =>
  Object.keys(window.localStorage).filter(key => key.startsWith("cookio-recipe"));

export const updateSavedCount = () => {
  const count = getSavedRecipeKeys().length;
  const $badges = document.querySelectorAll("[data-saved-count]");
  for (const $badge of $badges) {
    $badge.textContent = count > 99 ? "99+" : String(count);
    $badge.hidden = count === 0;
  }
};

/**
 * Toast notification container
 */
const $snackbarContainer = document.createElement("div");
$snackbarContainer.classList.add("snackbar-container");
$snackbarContainer.setAttribute("role", "status");
$snackbarContainer.setAttribute("aria-live", "polite");
document.body.appendChild($snackbarContainer);

export function showNotification(message) {
  const $snackbar = document.createElement("div");
  $snackbar.classList.add("snackbar");
  $snackbar.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">check_circle</span><p class="body-medium">${message}</p>`;
  $snackbarContainer.appendChild($snackbar);
  $snackbar.addEventListener("animationend", () => {
    if ($snackbar.parentElement === $snackbarContainer) {
      $snackbarContainer.removeChild($snackbar);
    }
  });
}

/**
 * Build a consistent recipe card element
 * @param {Object} recipe
 * @param {number} index
 * @returns {HTMLDivElement}
 */
export function createRecipeCard(recipe, index = 0) {
  const {
    image,
    label: title = "Untitled Recipe",
    totalTime: cookingTime = 0,
    calories = 0,
    cuisineType = [],
    uri = ""
  } = recipe;

  const recipeId = uri.slice(uri.lastIndexOf("_") + 1);
  const isSaved = Boolean(window.localStorage.getItem(`cookio-recipe${recipeId}`));
  const { time, timeUnit } = getTime(cookingTime);
  const cuisineLabel = cuisineType[0] ? capitalize(cuisineType[0]) : "";
  const calText = calories ? `${Math.round(calories)} kcal` : "";

  const $card = document.createElement("div");
  $card.classList.add("card");
  $card.dataset.recipeCard = recipeId;
  $card.style.animationDelay = `${Math.min(index, 10) * 60}ms`;

  $card.innerHTML = `
    <figure class="card-media img-holder">
      <img src="${image}" width="320" height="240" loading="lazy" alt="${title.replace(/"/g, "&quot;")}"
        class="img-cover" onerror="this.onerror=null;this.src='./assets/images/recipe.jpg';">
      ${cuisineLabel ? `<span class="card-badge label-small">${cuisineLabel}</span>` : ""}
    </figure>

    <div class="card-body">
      <h3 class="title-small">
        <a href="./detail.html?recipe=${encodeURIComponent(recipeId)}" class="card-link">${title}</a>
      </h3>

      <div class="meta-wrapper">
        <div class="meta-group">
          <div class="meta-item">
            <span class="material-symbols-outlined" aria-hidden="true">schedule</span>
            <span class="label-medium">${time || "<1"} ${timeUnit}</span>
          </div>
          ${calText ? `<span class="meta-dot" aria-hidden="true">·</span><span class="label-medium meta-cal">${calText}</span>` : ""}
        </div>

        <button class="icon-btn has-state ${isSaved ? "saved" : "removed"}"
          type="button"
          data-save-btn="${recipeId}"
          aria-label="${isSaved ? "Remove from saved recipes" : "Add to saved recipes"}"
          onclick="saveRecipe(this, '${recipeId}')">
          <span class="material-symbols-outlined bookmark-add" aria-hidden="true">bookmark_add</span>
          <span class="material-symbols-outlined bookmark" aria-hidden="true">bookmark</span>
        </button>
      </div>
    </div>
  `;

  return $card;
}

/**
 * Sync all save buttons on the page matching a recipeId
 */
const syncSaveButtons = (recipeId, isSaved) => {
  const $buttons = document.querySelectorAll(`[data-save-btn="${recipeId}"]`);
  for (const $btn of $buttons) {
    $btn.classList.toggle("saved", isSaved);
    $btn.classList.toggle("removed", !isSaved);
    $btn.setAttribute("aria-label", isSaved ? "Remove from saved recipes" : "Add to saved recipes");
  }
};

/**
 * Save or remove a recipe in localStorage
 */
window.saveRecipe = function (element, recipeId) {
  const storageKey = `cookio-recipe${recipeId}`;
  const isSaved = window.localStorage.getItem(storageKey);

  if (!isSaved) {
    window.ACCESS_POINT = `${ROOT_ENDPOINT}/${recipeId}`;
    fetchData(cardQueries, function (data) {
      window.ACCESS_POINT = ROOT_ENDPOINT;
      if (!data?.recipe) return;
      window.localStorage.setItem(storageKey, JSON.stringify(data));
      element.classList.add("saved");
      element.classList.remove("removed");
      syncSaveButtons(recipeId, true);
      updateSavedCount();
      showNotification("Added to Saved Recipes");
      window.dispatchEvent(new CustomEvent("cookio:saved-change", { detail: { recipeId, saved: true } }));
    });
  } else {
    window.localStorage.removeItem(storageKey);
    element.classList.remove("saved");
    element.classList.add("removed");
    syncSaveButtons(recipeId, false);
    updateSavedCount();
    showNotification("Removed from Saved Recipes");
    window.dispatchEvent(new CustomEvent("cookio:saved-change", { detail: { recipeId, saved: false } }));
  }
};

/**
 * Glassmorphic sticky header state on scroll + initial badge sync
 */
const $header = document.querySelector("[data-header]");
if ($header) {
  const onScroll = () => {
    $header.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

updateSavedCount();
