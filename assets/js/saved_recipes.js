/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { createRecipeCard, getSavedRecipeKeys, updateSavedCount, showNotification } from "./global.js";

const $savedRecipeContainer = document.querySelector("[data-saved-recipe-container]");

const renderSavedRecipes = () => {
  const savedKeys = getSavedRecipeKeys();
  $savedRecipeContainer.innerHTML = "";

  const $header = document.createElement("div");
  $header.className = "saved-page-header";
  $header.innerHTML = `
    <div>
      <h1 class="headline-small section-title">All Saved Recipes</h1>
      <p class="body-medium saved-subtitle">${
        savedKeys.length
          ? `${savedKeys.length} ${savedKeys.length === 1 ? "recipe" : "recipes"} saved in your personal cookbook`
          : "Your personal cookbook is waiting for your favorite dishes"
      }</p>
    </div>
    ${
      savedKeys.length
        ? `<button type="button" class="btn btn-secondary label-large has-state" data-clear-saved>Clear all</button>`
        : ""
    }
  `;
  $savedRecipeContainer.appendChild($header);

  const $clearBtn = $header.querySelector("[data-clear-saved]");
  if ($clearBtn) {
    $clearBtn.addEventListener("click", () => {
      for (const key of getSavedRecipeKeys()) {
        window.localStorage.removeItem(key);
      }
      updateSavedCount();
      showNotification("Cleared all saved recipes");
      renderSavedRecipes();
    });
  }

  if (savedKeys.length) {
    const $gridList = document.createElement("div");
    $gridList.classList.add("grid-list");

    savedKeys.forEach((key, index) => {
      try {
        const parsed = JSON.parse(window.localStorage.getItem(key));
        if (parsed?.recipe) {
          $gridList.appendChild(createRecipeCard(parsed.recipe, index));
        }
      } catch {
        window.localStorage.removeItem(key);
      }
    });

    $savedRecipeContainer.appendChild($gridList);
  } else {
    const $empty = document.createElement("div");
    $empty.className = "empty-state";
    $empty.innerHTML = `
      <span class="material-symbols-outlined empty-icon" aria-hidden="true">bookmark_border</span>
      <h2 class="title-medium">No saved recipes yet</h2>
      <p class="body-medium">Tap the bookmark icon on any recipe to keep it handy for your next meal.</p>
      <a href="./recipes.html" class="btn btn-primary label-large">Explore Recipes</a>
    `;
    $savedRecipeContainer.appendChild($empty);
  }
};

window.addEventListener("cookio:saved-change", () => {
  renderSavedRecipes();
});

renderSavedRecipes();
