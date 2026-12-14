/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

/**
 * Convert cooking duration in minutes into a friendly value and unit
 * @param {number} minute
 * @returns {{ time: number, timeUnit: string }}
 */
export const getTime = minute => {
  const mins = Math.max(0, Number(minute) || 0);
  const hour = Math.floor(mins / 60);
  const day = Math.floor(hour / 24);

  const time = day || hour || mins;
  const unitIndex = [day, hour, mins].lastIndexOf(time);
  const units = [
    time === 1 ? "day" : "days",
    time === 1 ? "hour" : "hours",
    time === 1 ? "minute" : "minutes"
  ];

  return { time, timeUnit: units[unitIndex] };
};

/**
 * Format scaled numbers cleanly (e.g. 0.5 -> "1/2", 1.5 -> "1.5", 2.0 -> "2")
 * @param {number} num
 * @returns {string}
 */
export const formatQuantity = num => {
  if (!Number.isFinite(num)) return "";
  const rounded = Math.round(num * 100) / 100;
  const whole = Math.floor(rounded);
  const frac = Math.round((rounded - whole) * 100) / 100;

  const fractionMap = {
    0.25: "1/4",
    0.33: "1/3",
    0.5: "1/2",
    0.67: "2/3",
    0.75: "3/4"
  };

  for (const [dec, label] of Object.entries(fractionMap)) {
    if (Math.abs(frac - Number(dec)) < 0.04) {
      return whole > 0 ? `${whole} ${label}` : label;
    }
  }

  return Number.isInteger(rounded) ? String(rounded) : String(Number(rounded.toFixed(1)));
};

/**
 * Scale leading numeric quantity in an ingredient line by a multiplier
 * @param {string} line
 * @param {number} factor
 * @returns {string}
 */
export const scaleIngredientLine = (line, factor) => {
  if (!line || factor === 1) return line;
  return line.replace(/^(\d+(?:\.\d+)?(?:\s*\/\s*\d+)?)/, match => {
    let value;
    if (match.includes("/")) {
      const [num, den] = match.split("/").map(Number);
      value = den ? num / den : Number(match);
    } else {
      value = Number(match);
    }
    return Number.isFinite(value) ? formatQuantity(value * factor) : match;
  });
};

/**
 * Capitalize each word in a label
 * @param {string} text
 * @returns {string}
 */
export const capitalize = text =>
  String(text || "")
    .split(" ")
    .map(w => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
