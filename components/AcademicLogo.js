// components/AcademicLogo.js
// Reusable inline SVG academic mark (open book + graduation cap), no external dependency.

export default function AcademicLogo({ size = 32, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Smart School academic logo"
      className={className}
    >
      <rect width="48" height="48" rx="12" fill="#1e3a8a" />
      {/* Graduation cap */}
      <path d="M24 11L38 17.5L24 24L10 17.5L24 11Z" fill="#ffffff" />
      <path d="M16 20.5V27C16 29.5 19.6 31.5 24 31.5C28.4 31.5 32 29.5 32 27V20.5L24 24.3L16 20.5Z" fill="#c7d2fe" />
      <path d="M37 19.5V28" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />
      <circle cx="37" cy="29.5" r="1.8" fill="#fde68a" />
      {/* Open book */}
      <path d="M11 33.5C15 32 19 32.3 23 34.5V40C19 37.8 15 37.5 11 39V33.5Z" fill="#e0e7ff" />
      <path d="M37 33.5C33 32 29 32.3 25 34.5V40C29 37.8 33 37.5 37 39V33.5Z" fill="#e0e7ff" />
      <path d="M24 34.5V40" stroke="#ffffff" strokeWidth="1.4" />
    </svg>
  );
}
