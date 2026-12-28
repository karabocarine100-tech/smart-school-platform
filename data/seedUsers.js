// data/seedUsers.js
// Demonstration accounts seeded on first load into localStorage.
// SECURITY NOTE: Storing plain passwords in client-side code or localStorage
// is ONLY acceptable for an offline classroom demonstration. A real school
// system MUST use a backend server, database, and hashed passwords (e.g. bcrypt).

export const seedUsers = [
  {
    id: "user-admin-1",
    fullName: "System Administrator",
    email: "admin@smartschool.rw",
    password: "Admin123!",
    role: "admin",
    studentClass: "Administration",
    createdAt: "2026-09-01T08:00:00.000Z",
  },
  {
    id: "user-student-1",
    fullName: "Aline Mukamana",
    email: "student@smartschool.rw",
    password: "Student123!",
    role: "student",
    studentClass: "Level 5 Software Development",
    createdAt: "2026-09-10T09:30:00.000Z",
  },
];
