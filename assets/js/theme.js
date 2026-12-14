/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

const $HTML = document.documentElement;
const STORAGE_KEY = "cookio-theme";
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

const savedTheme = window.localStorage.getItem(STORAGE_KEY);
$HTML.dataset.theme = savedTheme || (prefersDark ? "dark" : "light");

const syncThemeButton = $btn => {
  if (!$btn) return;
  const isDark = $HTML.dataset.theme === "dark";
  $btn.setAttribute("aria-pressed", String(isDark));
};

const changeTheme = function () {
  const nextTheme = $HTML.dataset.theme === "light" ? "dark" : "light";
  $HTML.setAttribute("data-theme", nextTheme);
  window.localStorage.setItem(STORAGE_KEY, nextTheme);
  syncThemeButton(this);
};

window.addEventListener("DOMContentLoaded", function () {
  const $themeBtn = document.querySelector("[data-theme-btn]");
  if (!$themeBtn) return;
  syncThemeButton($themeBtn);
  $themeBtn.addEventListener("click", changeTheme);
});
