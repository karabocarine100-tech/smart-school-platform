"use client";

// app/materials/page.js
// SECTION A: Learning Materials (notes, guides, PDFs).
// Organized by subject, topic, and review status (AI-generated vs. Admin verified).

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  STORAGE_KEYS,
  getMaterials,
  getSubjects,
  getCompletedMaterialsMap,
  writeStorage,
} from "@/lib/storage";
import { useAuth } from "@/components/AuthProvider";
import MaterialCard from "@/components/MaterialCard";

function MaterialsContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "all";
  const { user } = useAuth();

  const [subjects, setSubjects] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [completedIds, setCompletedIds] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(initialSubject);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    setSubjects(getSubjects());
    setMaterials(getMaterials());
    if (user) {
      const map = getCompletedMaterialsMap();
      setCompletedIds(map[user.id] || []);
    } else {
      setCompletedIds([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(loadData);
    window.addEventListener("ss-storage-updated", loadData);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", loadData);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const subjectNameMap = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s.name])),
    [subjects]
  );

  const filteredMaterials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return materials.filter((item) => {
      const matchSubject = selectedSubject === "all" || item.subjectSlug === selectedSubject;
      const matchStatus = selectedStatus === "all" || item.status === selectedStatus;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchSubject && matchStatus && matchSearch;
    });
  }, [materials, selectedSubject, selectedStatus, searchQuery]);

  const handleToggleComplete = (materialId) => {
    if (!user) return;
    const map = getCompletedMaterialsMap();
    const current = new Set(map[user.id] || []);
    if (current.has(materialId)) {
      current.delete(materialId);
    } else {
      current.add(materialId);
    }
    const updated = { ...map, [user.id]: Array.from(current) };
    writeStorage(STORAGE_KEYS.COMPLETED_MATERIALS, updated);
    setCompletedIds(Array.from(current));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-800">
          Section A · Learning Materials
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Study Notes &amp; PDF Guides
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Read clear topic explanations and download revision sheets. Every item shows
          whether it is <strong className="text-amber-700">AI-generated</strong> or{" "}
          <strong className="text-emerald-700">Admin verified</strong>.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search notes or topics..."
          aria-label="Search learning materials"
          className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
        />
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          aria-label="Filter by subject"
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600"
        >
          <option value="all">All Subjects</option>
          {subjects.map((subject) => (
            <option key={subject.slug} value={subject.slug}>
              {subject.name}
            </option>
          ))}
        </select>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          aria-label="Filter by verification status"
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600"
        >
          <option value="all">All Statuses</option>
          <option value="Admin verified">Admin verified</option>
          <option value="AI-generated">AI-generated</option>
        </select>
      </div>

      <p className="mt-5 text-xs font-medium text-slate-500">
        Showing {filteredMaterials.length} learning material(s)
        {!user && " · Sign in as a student to mark lessons as completed."}
      </p>

      {loading ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : filteredMaterials.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-semibold text-slate-900">No learning materials found</p>
          <p className="mt-1 text-sm text-slate-600">
            Adjust your subject or search filter to explore available resources.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filteredMaterials.map((item) => (
            <MaterialCard
              key={item.id}
              material={item}
              subjectName={subjectNameMap.get(item.subjectSlug)}
              isCompleted={completedIds.includes(item.id)}
              onToggleComplete={user?.role === "student" ? handleToggleComplete : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MaterialsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <MaterialsContent />
    </Suspense>
  );
}
