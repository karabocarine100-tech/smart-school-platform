"use client";

// app/admin/students/page.js
// Admin Student Management: View, search, edit, and remove registered student accounts.

import { useEffect, useMemo, useState } from "react";
import {
  STORAGE_KEYS,
  getUsers,
  getQuizAttempts,
  getCompletedMaterialsMap,
  readStorage,
  writeStorage,
  removeStorage,
} from "@/lib/storage";
import { formatDate } from "@/lib/quizUtils";
import { validateEmail } from "@/lib/validation";
import ConfirmModal from "@/components/ConfirmModal";

export default function AdminStudentsPage() {
  const [users, setUsers] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);
  const [editError, setEditError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = () => {
    setUsers(getUsers());
    setAttempts(getQuizAttempts());
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(loadData);
    window.addEventListener("ss-storage-updated", loadData);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", loadData);
    };
  }, []);

  const students = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users
      .filter((u) => u.role === "student")
      .filter(
        (u) =>
          !q ||
          u.fullName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          (u.studentClass || "").toLowerCase().includes(q)
      );
  }, [users, searchQuery]);

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingStudent) return;
    setEditError("");

    if (!editingStudent.fullName.trim()) {
      setEditError("Full name cannot be empty.");
      return;
    }
    const emailErr = validateEmail(editingStudent.email);
    if (emailErr) {
      setEditError(emailErr);
      return;
    }
    const normalizedEmail = editingStudent.email.trim().toLowerCase();
    const duplicate = users.some(
      (u) => u.id !== editingStudent.id && u.email.toLowerCase() === normalizedEmail
    );
    if (duplicate) {
      setEditError("Another account already uses this email address.");
      return;
    }

    const updated = users.map((u) =>
      u.id === editingStudent.id
        ? {
            ...u,
            fullName: editingStudent.fullName.trim(),
            email: normalizedEmail,
            studentClass: editingStudent.studentClass.trim(),
          }
        : u
    );
    writeStorage(STORAGE_KEYS.USERS, updated);
    setFeedback(`Updated student "${editingStudent.fullName.trim()}".`);
    setEditingStudent(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const removedId = deleteTarget.id;
    writeStorage(
      STORAGE_KEYS.USERS,
      users.filter((u) => u.id !== removedId)
    );
    // Clean up progress data so removed students do not leave orphaned records.
    writeStorage(
      STORAGE_KEYS.QUIZ_ATTEMPTS,
      attempts.filter((a) => a.userId !== removedId)
    );
    const completedMap = getCompletedMaterialsMap();
    if (completedMap[removedId]) {
      const { [removedId]: _removed, ...remainingCompleted } = completedMap;
      writeStorage(STORAGE_KEYS.COMPLETED_MATERIALS, remainingCompleted);
    }
    const session = readStorage(STORAGE_KEYS.SESSION, null);
    if (session && session.id === removedId) removeStorage(STORAGE_KEYS.SESSION);
    setFeedback(`Removed student account "${deleteTarget.fullName}" and saved progress.`);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Student Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          View registered students, update profile details, or remove accounts.
        </p>
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {feedback}
        </div>
      )}

      {/* Edit Student Form */}
      {editingStudent && (
        <form
          onSubmit={handleSaveEdit}
          className="space-y-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Edit Student Profile</h2>
            <button
              type="button"
              onClick={() => {
                setEditingStudent(null);
                setEditError("");
              }}
              className="text-xs font-semibold text-slate-600 hover:underline"
            >
              Cancel
            </button>
          </div>

          {editError && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 border border-rose-200">
              {editError}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Full Name</label>
              <input
                type="text"
                value={editingStudent.fullName}
                onChange={(e) =>
                  setEditingStudent((p) => ({ ...p, fullName: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Email</label>
              <input
                type="email"
                value={editingStudent.email}
                onChange={(e) =>
                  setEditingStudent((p) => ({ ...p, email: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Class</label>
              <input
                type="text"
                value={editingStudent.studentClass}
                onChange={(e) =>
                  setEditingStudent((p) => ({ ...p, studentClass: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-indigo-900 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
          >
            Save Student Changes
          </button>
        </form>
      )}

      {/* Search & Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Registered Students ({students.length})
          </h2>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email or class..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-600 focus:bg-white sm:w-72"
          />
        </div>

        {students.length === 0 ? (
          <p className="mt-6 text-sm text-slate-600">No students match your search.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pr-4">Student</th>
                  <th className="pb-3 pr-4">Class</th>
                  <th className="pb-3 pr-4">Quizzes</th>
                  <th className="pb-3 pr-4">Joined</th>
                  <th className="pb-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((student) => {
                  const quizCount = attempts.filter((a) => a.userId === student.id).length;
                  return (
                    <tr key={student.id}>
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-slate-900">{student.fullName}</p>
                        <p className="text-xs text-slate-500">{student.email}</p>
                      </td>
                      <td className="py-3 pr-4 text-slate-600">{student.studentClass || "—"}</td>
                      <td className="py-3 pr-4 text-slate-600">{quizCount}</td>
                      <td className="py-3 pr-4 text-slate-500">{formatDate(student.createdAt)}</td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingStudent({
                                id: student.id,
                                fullName: student.fullName,
                                email: student.email,
                                studentClass: student.studentClass || "",
                              })
                            }
                            className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(student)}
                            className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove Student Account"
        message={
          deleteTarget
            ? `Are you sure you want to remove "${deleteTarget.fullName}" (${deleteTarget.email})?`
            : ""
        }
        confirmLabel="Remove Account"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
