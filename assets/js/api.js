/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { CURATED_RECIPES } from "./recipes-data.js";

export const ROOT_ENDPOINT = "https://api.edamam.com/api/recipes/v2";
window.ACCESS_POINT = ROOT_ENDPOINT;

const APP_ID = window.COOKIO_CONFIG?.appId || "";
const API_KEY = window.COOKIO_CONFIG?.apiKey || "";
const TYPE = "public";

const hasLiveCredentials = () =>
  Boolean(
    APP_ID &&
    API_KEY &&
    APP_ID !== "Your APP ID" &&
    API_KEY !== "Your APP KEY"
  );

/**
 * Parse range filter strings like "5", "5-10", "60+"
 */
const matchesRange = (value, rangeStr) => {
  const str = String(rangeStr).trim();
  if (str.endsWith("+")) {
    const min = Number(str.slice(0, -1));
    return value >= min;
  }
  if (str.includes("-")) {
    const [min, max] = str.split("-").map(Number);
    return value >= min && value <= max;
  }
  const max = Number(str);
  return value <= max;
};

const normalize = str => String(str || "").toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Filter the curated local recipe dataset using Edamam-compatible query pairs
 * @param {Array<[string, string]> | null} queries
 * @returns {{ hits: Array, _links: Object, count: number }}
 */
export const queryLocalRecipes = (queries = []) => {
  const pairs = Array.isArray(queries) ? queries : [];
  const grouped = {};

  for (const [rawKey, rawVal] of pairs) {
    if (!rawKey || rawKey === "field" || rawVal === undefined || rawVal === "") continue;
    const key = rawKey.trim();
    const val = decodeURIComponent(String(rawVal)).trim();
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(val);
  }

  const hits = CURATED_RECIPES.filter(({ recipe }) => {
    // Free-text search
    if (grouped.q?.length) {
      const term = grouped.q.join(" ").toLowerCase();
      const haystack = [
        recipe.label,
        recipe.source,
        ...(recipe.cuisineType || []),
        ...(recipe.mealType || []),
        ...(recipe.dishType || []),
        ...(recipe.dietLabels || []),
        ...(recipe.healthLabels || []),
        ...(recipe.ingredientLines || [])
      ].join(" ").toLowerCase();
      if (!haystack.includes(term)) return false;
    }

    // Meal type (OR within same key)
    if (grouped.mealType?.length) {
      const recipeMeals = (recipe.mealType || []).map(normalize);
      const matched = grouped.mealType.some(v => recipeMeals.includes(normalize(v)));
      if (!matched) return false;
    }

    // Cuisine type (OR within same key)
    if (grouped.cuisineType?.length) {
      const recipeCuisines = (recipe.cuisineType || []).map(normalize);
      const matched = grouped.cuisineType.some(v => recipeCuisines.includes(normalize(v)));
      if (!matched) return false;
    }

    // Dish type (OR within same key)
    if (grouped.dishType?.length) {
      const recipeDishes = (recipe.dishType || []).map(normalize);
      const matched = grouped.dishType.some(v => recipeDishes.includes(normalize(v)));
      if (!matched) return false;
    }

    // Diet labels (OR within same key)
    if (grouped.diet?.length) {
      const recipeDiets = (recipe.dietLabels || []).map(normalize);
      const matched = grouped.diet.some(v => recipeDiets.includes(normalize(v)));
      if (!matched) return false;
    }

    // Health labels (AND across selected health preferences)
    if (grouped.health?.length) {
      const recipeHealth = (recipe.healthLabels || []).map(normalize);
      const allMatched = grouped.health.every(v => {
        const target = normalize(v);
        // Handle Edamam typo "pecatarian" -> "pescatarian"
        if (target === "pecatarian") return recipeHealth.includes("pescatarian");
        return recipeHealth.includes(target);
      });
      if (!allMatched) return false;
    }

    // Cooking time
    if (grouped.time?.length) {
      if (!matchesRange(recipe.totalTime || 0, grouped.time[0])) return false;
    }

    // Ingredient count
    if (grouped.ingr?.length) {
      if (!matchesRange((recipe.ingredientLines || []).length, grouped.ingr[0])) return false;
    }

    // Calories
    if (grouped.calories?.length) {
      if (!matchesRange(recipe.calories || 0, grouped.calories[0])) return false;
    }

    return true;
  });

  return {
    count: hits.length,
    hits,
    _links: {}
  };
};

/**
 * Look up a single recipe by ID from the curated dataset
 * @param {string} recipeId
 */
export const getLocalRecipeById = recipeId => {
  if (!recipeId) return CURATED_RECIPES[0];
  const found = CURATED_RECIPES.find(({ recipe }) => {
    const id = recipe.uri.slice(recipe.uri.lastIndexOf("_") + 1);
    return id === recipeId;
  });
  return found || null;
};

/**
 * Fetch recipe data from Edamam API when configured, with automatic fallback
 * to the curated built-in recipe dataset.
 * @param {Array<[string, string]> | null} queries
 * @param {Function} successCallback
 */
export const fetchData = async function (queries, successCallback) {
  const endpoint = window.ACCESS_POINT || ROOT_ENDPOINT;
  const isSingleLookup = endpoint !== ROOT_ENDPOINT && endpoint.startsWith(`${ROOT_ENDPOINT}/`);
  const recipeId = isSingleLookup ? endpoint.slice(ROOT_ENDPOINT.length + 1) : null;

  if (hasLiveCredentials()) {
    try {
      const query = queries
        ?.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
        .join("&");

      const url = `${endpoint}?app_id=${encodeURIComponent(APP_ID)}&app_key=${encodeURIComponent(API_KEY)}&type=${TYPE}${query ? `&${query}` : ""}`;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        if (isSingleLookup ? data?.recipe : Array.isArray(data?.hits)) {
          successCallback(data);
          return;
        }
      }
    } catch {
      // Gracefully fall back to curated dataset
    }
  }

  if (isSingleLookup) {
    const item = getLocalRecipeById(recipeId);
    successCallback(item);
  } else {
    const result = queryLocalRecipes(queries);
    successCallback(result);
  }
};
