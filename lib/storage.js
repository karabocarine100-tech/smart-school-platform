// lib/storage.js
// Centralized localStorage helper for the Smart School platform.
// NOTE: localStorage is browser-only and limited (~5 MB). It stores accounts,
// progress, and content updates locally and is not a secure production database.

import { seedUsers } from "@/data/seedUsers";
import { seedSubjects } from "@/data/subjects";
import { seedMaterials } from "@/data/materials";
import { seedPastPapers } from "@/data/pastPapers";
import { practiceQuestions } from "@/data/practiceQuestions";
import { quizzes } from "@/data/quizzes";

export const STORAGE_KEYS = {
  USERS: "ss_users",
  SESSION: "ss_session",
  SUBJECTS: "ss_subjects",
  MATERIALS: "ss_materials",
  PAST_PAPERS: "ss_past_papers",
  QUIZ_ATTEMPTS: "ss_quiz_attempts",
  COMPLETED_MATERIALS: "ss_completed_materials",
  SEEDED_VERSION: "ss_seeded_version",
  COMPLETED_TOPICS: "ss_completed_topics",
  LAST_POSITION: "ss_last_position",
  THEME: "ss_theme",
  PRACTICE_QUESTIONS: "ss_practice_questions",
  ADMIN_QUIZZES: "ss_admin_quizzes",
};

const CURRENT_SEED_VERSION = "1.4.0";

// Prevents recursive seeding when writeStorage's change event triggers listeners
// that call ensureSeeded() again (e.g. during a version upgrade migration).
let seedingInProgress = false;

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
 * Seeds initial data only when keys do not already exist.
 * This ensures first-time visitors see real content while preserving
 * edits made by students and administrators across browser refreshes.
 */
export function ensureSeeded() {
  if (!isBrowser() || seedingInProgress) return;
  seedingInProgress = true;
  try {
    if (window.localStorage.getItem(STORAGE_KEYS.USERS) === null) {
      writeStorage(STORAGE_KEYS.USERS, seedUsers);
    }
    if (window.localStorage.getItem(STORAGE_KEYS.SUBJECTS) === null) {
      writeStorage(STORAGE_KEYS.SUBJECTS, seedSubjects);
    }
    const storedMaterials = window.localStorage.getItem(STORAGE_KEYS.MATERIALS);
    const existingVersion = window.localStorage.getItem(STORAGE_KEYS.SEEDED_VERSION);
    // Repair browsers that loaded the unfinished v2.0.0 seed, which used
    // "Verified" / "Study Guide" instead of the current Admin verified / School Notes labels.
    const hasLegacyStatuses =
      storedMaterials !== null &&
      (existingVersion === "2.0.0" || /"status":"(Verified|Study Guide)"/.test(storedMaterials));

    const versionedMaterials = seedMaterials.map((m) => ({
      ...m,
      seedVersion: CURRENT_SEED_VERSION,
    }));

    if (storedMaterials === null || hasLegacyStatuses) {
      writeStorage(STORAGE_KEYS.MATERIALS, versionedMaterials);
    } else if (existingVersion !== CURRENT_SEED_VERSION) {
      // Upgrade unedited seeded notes (including structured sections) and add newly
      // introduced topics without overwriting administrator edits. Also replace any
      // legacy "AI-generated" status/label text stored by earlier versions.
      const existing = readStorage(STORAGE_KEYS.MATERIALS, []);
      const existingIds = new Set(existing.map((m) => m.id));
      const seedById = new Map(versionedMaterials.map((m) => [m.id, m]));
      const cleanLegacyText = (item) => ({
        ...item,
        status: item.status === "AI-generated" ? "School Notes" : item.status,
        curriculumFlag: (item.curriculumFlag || "").replace(
          /^AI-generated revision summary — /,
          ""
        ),
        content: (item.content || "").replace(
          "• Client-side role checks (like this demo's localStorage auth) are demonstration only, not security.",
          "• Client-side role checks (like browser-local authentication) are not real security."
        ),
      });
      const merged = existing.map((item) => {
        const seed = seedById.get(item.id);
        if (!seed) return cleanLegacyText(item);
        const unchanged =
          item.content === seed.content &&
          (item.status === seed.status || item.status === "AI-generated");
        const legacyUnstructured =
          !/DEFINITION/.test(item.content || "") &&
          (item.status === seed.status || item.status === "AI-generated");
        return unchanged || legacyUnstructured ? seed : cleanLegacyText(item);
      });
      const additions = versionedMaterials.filter((m) => !existingIds.has(m.id));
      writeStorage(STORAGE_KEYS.MATERIALS, [...merged, ...additions]);
    }
    for (const [key, fallbackLabel] of [
      [STORAGE_KEYS.PRACTICE_QUESTIONS, "Practice Bank"],
      [STORAGE_KEYS.ADMIN_QUIZZES, "School Quiz"],
    ]) {
      if (window.localStorage.getItem(key) !== null) {
        const entries = readStorage(key, []);
        if (entries.some((entry) => entry.sourceLabel === "AI-generated")) {
          writeStorage(
            key,
            entries.map((entry) =>
              entry.sourceLabel === "AI-generated"
                ? { ...entry, sourceLabel: fallbackLabel }
                : entry
            )
          );
        }
      }
    }
    const storedPapers = window.localStorage.getItem(STORAGE_KEYS.PAST_PAPERS);
    if (storedPapers === null || existingVersion === "2.0.0") {
      writeStorage(STORAGE_KEYS.PAST_PAPERS, seedPastPapers);
    }
    if (window.localStorage.getItem(STORAGE_KEYS.QUIZ_ATTEMPTS) === null) {
      writeStorage(STORAGE_KEYS.QUIZ_ATTEMPTS, []);
    }
    if (window.localStorage.getItem(STORAGE_KEYS.COMPLETED_MATERIALS) === null) {
      writeStorage(STORAGE_KEYS.COMPLETED_MATERIALS, {});
    }
    if (window.localStorage.getItem(STORAGE_KEYS.COMPLETED_TOPICS) === null) {
      writeStorage(STORAGE_KEYS.COMPLETED_TOPICS, {});
    }
    if (window.localStorage.getItem(STORAGE_KEYS.LAST_POSITION) === null) {
      writeStorage(STORAGE_KEYS.LAST_POSITION, {});
    }
    if (window.localStorage.getItem(STORAGE_KEYS.THEME) === null) {
      writeStorage(STORAGE_KEYS.THEME, "light");
    }
    if (window.localStorage.getItem(STORAGE_KEYS.PRACTICE_QUESTIONS) === null) {
      writeStorage(STORAGE_KEYS.PRACTICE_QUESTIONS, []);
    }
    if (window.localStorage.getItem(STORAGE_KEYS.ADMIN_QUIZZES) === null) {
      writeStorage(STORAGE_KEYS.ADMIN_QUIZZES, []);
    }
    if (existingVersion === null || existingVersion !== CURRENT_SEED_VERSION) {
      window.localStorage.setItem(STORAGE_KEYS.SEEDED_VERSION, CURRENT_SEED_VERSION);
    }
  } finally {
    seedingInProgress = false;
  }
}

/**
 * Generates a simple unique ID for client-side records.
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

/**
 * Returns a stable key for a topic even when a subject's topic list is edited.
 */
export function getTopicKey(subjectSlug, topicIdOrTitle = "") {
  return `${subjectSlug}::${topicIdOrTitle}`;
}

/**
 * Topic-level completion map keyed by user ID. Each value is an array of topic keys.
 */
export function getCompletedTopicsMap() {
  ensureSeeded();
  return readStorage(STORAGE_KEYS.COMPLETED_TOPICS, {});
}

export function getCompletedTopics(userId) {
  if (!userId) return [];
  const map = getCompletedTopicsMap();
  return Array.isArray(map[userId]) ? map[userId] : [];
}

export function setTopicCompleted(userId, subjectSlug, topicIdOrTitle, completed = true) {
  if (!userId || !subjectSlug || !topicIdOrTitle) return;
  const map = getCompletedTopicsMap();
  const current = Array.isArray(map[userId]) ? map[userId] : [];
  const key = getTopicKey(subjectSlug, topicIdOrTitle);
  const next = completed
    ? Array.from(new Set([...current, key]))
    : current.filter((item) => item !== key);
  writeStorage(STORAGE_KEYS.COMPLETED_TOPICS, { ...map, [userId]: next });
}

/**
 * Last learning position map keyed by user ID.
 * Value shape: { subjectSlug, topicId, topicTitle, materialId, visitedAt }
 */
export function getLastPositionMap() {
  ensureSeeded();
  return readStorage(STORAGE_KEYS.LAST_POSITION, {});
}

export function getLastPosition(userId) {
  if (!userId) return null;
  return getLastPositionMap()[userId] || null;
}

export function saveLastPosition(userId, position) {
  if (!userId || !position?.subjectSlug) return;
  const map = getLastPositionMap();
  writeStorage(STORAGE_KEYS.LAST_POSITION, {
    ...map,
    [userId]: { ...position, visitedAt: new Date().toISOString() },
  });
}

/**
 * Theme preference ("light" or "dark"), persisted across visits.
 */
export function getTheme() {
  ensureSeeded();
  return readStorage(STORAGE_KEYS.THEME, "light") === "dark" ? "dark" : "light";
}

export function setTheme(theme) {
  writeStorage(STORAGE_KEYS.THEME, theme === "dark" ? "dark" : "light");
}

/**
 * Static banks plus any questions/quizzes created by an administrator in localStorage.
 */
export function getPracticeQuestions() {
  ensureSeeded();
  const custom = readStorage(STORAGE_KEYS.PRACTICE_QUESTIONS, []);
  return [...practiceQuestions, ...(Array.isArray(custom) ? custom : [])];
}

export function getQuizzes() {
  ensureSeeded();
  const custom = readStorage(STORAGE_KEYS.ADMIN_QUIZZES, []);
  return [...quizzes, ...(Array.isArray(custom) ? custom : [])];
}
