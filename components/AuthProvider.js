"use client";

// components/AuthProvider.js
// Shares the current logged-in user across Navbar, Dashboards, and Pages via React Context.
// IMPORTANT SECURITY REMINDER:
// Reading session data from localStorage is for classroom demonstration only.
// Client-side checks cannot protect real secrets; production apps require server sessions.

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  STORAGE_KEYS,
  ensureSeeded,
  getUsers,
  readStorage,
  writeStorage,
  removeStorage,
  createId,
} from "@/lib/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  // Sync current user from localStorage on mount and when storage updates.
  const syncSession = useCallback(() => {
    ensureSeeded();
    const session = readStorage(STORAGE_KEYS.SESSION, null);
    if (!session || !session.id) {
      setUser(null);
      setIsReady(true);
      return;
    }
    const users = getUsers();
    const matched = users.find((u) => u.id === session.id);
    if (matched) {
      // Never expose the raw password in React state
      const { password: _unused, ...safeUser } = matched;
      setUser(safeUser);
    } else {
      removeStorage(STORAGE_KEYS.SESSION);
      setUser(null);
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(syncSession);
    const handleStorageChange = () => syncSession();
    window.addEventListener("ss-storage-updated", handleStorageChange);
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", handleStorageChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [syncSession]);

  /**
   * Attempts login against users stored in localStorage.
   * Returns { ok: true, user } or { ok: false, error }.
   */
  const login = useCallback((email, password) => {
    const normalizedEmail = (email || "").trim().toLowerCase();
    const users = getUsers();
    const found = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!found || found.password !== password) {
      return { ok: false, error: "Invalid email address or password." };
    }

    writeStorage(STORAGE_KEYS.SESSION, { id: found.id, role: found.role });
    const { password: _unused, ...safeUser } = found;
    setUser(safeUser);
    return { ok: true, user: safeUser };
  }, []);

  /**
   * Registers a new STUDENT account only.
   * Security rule: NEVER trust a role supplied by a public registration form.
   */
  const registerStudent = useCallback(({ fullName, email, studentClass, password }) => {
    const normalizedEmail = (email || "").trim().toLowerCase();
    const users = getUsers();

    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const newStudent = {
      id: createId("student"),
      fullName: fullName.trim(),
      email: normalizedEmail,
      password, // Demo only — real apps must hash passwords on the server
      role: "student", // Always hardcoded to "student" on self-registration
      studentClass: studentClass.trim(),
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newStudent];
    writeStorage(STORAGE_KEYS.USERS, updatedUsers);
    writeStorage(STORAGE_KEYS.SESSION, { id: newStudent.id, role: "student" });

    const { password: _unused, ...safeUser } = newStudent;
    setUser(safeUser);
    return { ok: true, user: safeUser };
  }, []);

  const logout = useCallback(() => {
    removeStorage(STORAGE_KEYS.SESSION);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isReady, login, registerStudent, logout, refreshUser: syncSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>.");
  }
  return ctx;
}
