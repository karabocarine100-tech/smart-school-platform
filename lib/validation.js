// lib/validation.js
// Reusable client-side validation functions with clear, friendly messages.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  const trimmed = (email || "").trim();
  if (!trimmed) return "Email address is required.";
  if (!EMAIL_PATTERN.test(trimmed)) return "Please enter a valid email address.";
  return "";
}

export function validatePassword(password, { minLength = 6 } = {}) {
  const value = password || "";
  if (!value) return "Password is required.";
  if (value.length < minLength) {
    return `Password must be at least ${minLength} characters long.`;
  }
  return "";
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;
  if (!(password || "").trim()) errors.password = "Password is required.";
  return errors;
}

export function validateRegisterForm({ fullName, email, studentClass, password, confirmPassword }) {
  const errors = {};
  if (!(fullName || "").trim()) {
    errors.fullName = "Full name is required.";
  } else if (fullName.trim().length < 3) {
    errors.fullName = "Full name must be at least 3 characters.";
  }

  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;

  if (!(studentClass || "").trim()) {
    errors.studentClass = "Please select or enter your class/level.";
  }

  const passErr = validatePassword(password, { minLength: 6 });
  if (passErr) errors.password = passErr;

  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

export function validateSubjectForm({ name, category, description, topicsText }) {
  const errors = {};
  if (!(name || "").trim()) errors.name = "Subject name is required.";
  if (!(category || "").trim()) errors.category = "Please choose a category.";
  if (!(description || "").trim()) {
    errors.description = "A short subject description is required.";
  }
  const topics = (topicsText || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  if (topics.length < 3) {
    errors.topicsText = "Please enter at least 3 topics (one per line).";
  }
  return errors;
}

export function validateMaterialForm({ title, subjectSlug, topic, summary }) {
  const errors = {};
  if (!(title || "").trim()) errors.title = "Material title is required.";
  if (!(subjectSlug || "").trim()) errors.subjectSlug = "Please select a subject.";
  if (!(topic || "").trim()) errors.topic = "Please provide a topic name.";
  if (!(summary || "").trim()) errors.summary = "A short explanation or summary is required.";
  return errors;
}

export function validatePastPaperForm({ title, subjectSlug, year, description }) {
  const errors = {};
  if (!(title || "").trim()) errors.title = "Paper title is required.";
  if (!(subjectSlug || "").trim()) errors.subjectSlug = "Please select a subject.";
  const numericYear = Number(year);
  if (!year || Number.isNaN(numericYear) || numericYear < 2000 || numericYear > 2030) {
    errors.year = "Enter a valid examination year (2000–2030).";
  }
  if (!(description || "").trim()) {
    errors.description = "Paper description is required.";
  }
  return errors;
}
