// lib/storage.js
// Centralized localStorage helper for the Smart School demo platform.
// NOTE: localStorage is browser-only and limited (~5 MB). It is used here
// for the Level 5 assignment prototype, NOT as a secure production database.

import { seedUsers } from "@/data/seedUsers";
import { seedSubjects } from "@/data/subjects";
import { seedMaterials } from "@/data/materials";
import { seedPastPapers } from "@/data/pastPapers";

export const STORAGE_KEYS = {
  USERS: "ss_users",
  SESSION: "ss_session",
  SUBJECTS: "ss_subjects",
  MATERIALS: "ss_materials",
  PAST_PAPERS: "ss_past_papers",
  QUIZ_ATTEMPTS: "ss_quiz_attempts",
  COMPLETED_MATERIALS: "ss_completed_materials",
  SEEDED_VERSION: "ss_seeded_version",
};

const CURRENT_SEED_VERSION = "1.0.0";

/**
 * Safely checks whether we are running in the browser (Client Component).
 */
function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

/**
 * Reads and parses a JSON value from localStorage.
 * Returns `fallback` if missing, invalid JSON, or running on the server.
 */
export function readStorage(key, fallback = null) {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.error(`Failed to read localStorage key "${key}":`, error);
    return fallback;
  }
}

/**
 * Saves a value as JSON in localStorage and notifies listeners on the page.
 */
export function writeStorage(key, value) {
  if (!isBrowser()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("ss-storage-updated", { detail: { key } }));
    return true;
  } catch (error) {
    console.error(`Failed to write localStorage key "${key}":`, error);
    return false;
  }
}

/**
 * Removes a single key from localStorage.
 */
export function removeStorage(key) {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(key);
    window.dispatchEvent(new CustomEvent("ss-storage-updated", { detail: { key } }));
  } catch (error) {
    console.error(`Failed to remove localStorage key "${key}":`, error);
  }
}

/**
 * Seeds initial demo data only when keys do not already exist.
 * This ensures first-time visitors see real content while preserving
 * edits made by students and administrators across browser refreshes.
 */
export function ensureSeeded() {
  if (!isBrowser()) return;

  if (window.localStorage.getItem(STORAGE_KEYS.USERS) === null) {
    writeStorage(STORAGE_KEYS.USERS, seedUsers);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.SUBJECTS) === null) {
    writeStorage(STORAGE_KEYS.SUBJECTS, seedSubjects);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.MATERIALS) === null) {
    writeStorage(STORAGE_KEYS.MATERIALS, seedMaterials);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.PAST_PAPERS) === null) {
    writeStorage(STORAGE_KEYS.PAST_PAPERS, seedPastPapers);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.QUIZ_ATTEMPTS) === null) {
    writeStorage(STORAGE_KEYS.QUIZ_ATTEMPTS, []);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.COMPLETED_MATERIALS) === null) {
    writeStorage(STORAGE_KEYS.COMPLETED_MATERIALS, {});
  }
  if (window.localStorage.getItem(STORAGE_KEYS.SEEDED_VERSION) === null) {
    window.localStorage.setItem(STORAGE_KEYS.SEEDED_VERSION, CURRENT_SEED_VERSION);
  }
}

/**
 * Generates a simple unique ID for client-side demo records.
 */
export function createId(prefix = "id") {
  const randomPart = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${randomPart}`;
}

/**
 * Converts a display name into a clean URL slug (e.g. "UI/UX Design" -> "ui-ux-design").
 */
export function toSlug(text = "") {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Convenience getters for common collections.
 */
export function getUsers() {
  ensureSeeded();
  return readStorage(STORAGE_KEYS.USERS, []);
}

export function getSubjects() {
  ensureSeeded();
  return readStorage(STORAGE_KEYS.SUBJECTS, []);
}

export function getMaterials() {
  ensureSeeded();
  return readStorage(STORAGE_KEYS.MATERIALS, []);
}

export function getPastPapers() {
  ensureSeeded();
  return readStorage(STORAGE_KEYS.PAST_PAPERS, []);
}

export function getQuizAttempts() {
  ensureSeeded();
  return readStorage(STORAGE_KEYS.QUIZ_ATTEMPTS, []);
}

export function getCompletedMaterialsMap() {
  ensureSeeded();
  return readStorage(STORAGE_KEYS.COMPLETED_MATERIALS, {});
}
