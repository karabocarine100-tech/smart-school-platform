"use client";

// app/materials/page.js
// Learning Materials (notes, guides, PDFs) organised by subject, topic, and review status.
// Records last learning position and links lesson completion to topic progress.

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  STORAGE_KEYS,
  getMaterials,
  getSubjects,
  getCompletedMaterialsMap,
  getCompletedTopics,
  saveLastPosition,
  setTopicCompleted,
  writeStorage,
} from "@/lib/storage";
import { useAuth } from "@/components/AuthProvider";
import MaterialCard from "@/components/MaterialCard";

function MaterialsContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "all";
  const initialTopic = searchParams.get("topic") || "all";
  const { user } = useAuth();

  const [subjects, setSubjects] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [completedIds, setCompletedIds] = useState([]);
  const [completedTopics, setCompletedTopicsState] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(initialSubject);
  const [selectedTopic, setSelectedTopic] = useState(initialTopic);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(() => {
    setSubjects(getSubjects());
    setMaterials(getMaterials());
    if (user) {
      const map = getCompletedMaterialsMap();
      setCompletedIds(map[user.id] || []);
      setCompletedTopicsState(getCompletedTopics(user.id));
    } else {
      setCompletedIds([]);
      setCompletedTopicsState([]);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(loadData);
    window.addEventListener("ss-storage-updated", loadData);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ss-storage-updated", loadData);
    };
  }, [loadData]);

  // When arriving from a topic link, remember that position and show its lesson.
  useEffect(() => {
    if (!user || loading || !initialTopic || initialTopic === "all") return;
    const subject = subjects.find((s) => s.slug === initialSubject);
    const topic = subject?.topics?.find(
      (t) => t.id === initialTopic || t.title === initialTopic
    );
    if (!subject || !topic) return;
    saveLastPosition(user.id, {
      subjectSlug: subject.slug,
      topicId: topic.id,
      topicTitle: topic.title,
    });
  }, [user, loading, initialSubject, initialTopic, subjects]);

  const subjectNameMap = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s.name])),
    [subjects]
  );

  const topicOptions = useMemo(() => {
    if (selectedSubject === "all") {
      const seen = new Set();
      return materials
        .map((m) => m.topic)
        .filter((title) => {
          if (!title || seen.has(title)) return false;
          seen.add(title);
          return true;
        })
        .sort((a, b) => a.localeCompare(b));
    }
    const subject = subjects.find((s) => s.slug === selectedSubject);
    return (subject?.topics || []).map((t) => t.title);
  }, [selectedSubject, subjects, materials]);

  const activeTopic = useMemo(() => {
    if (selectedTopic === "all") return null;
    const subject = subjects.find((s) => s.slug === selectedSubject);
    return (
      subject?.topics?.find((t) => t.id === selectedTopic || t.title === selectedTopic) || null
    );
  }, [selectedTopic, selectedSubject, subjects]);

  const filteredMaterials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return materials.filter((item) => {
      const matchSubject = selectedSubject === "all" || item.subjectSlug === selectedSubject;
      const matchStatus = selectedStatus === "all" || item.status === selectedStatus;
      const matchTopic = selectedTopic === "all" || item.topic === selectedTopic;
      const matchSearch =
        !q ||
        (item.title || "").toLowerCase().includes(q) ||
        (item.topic || "").toLowerCase().includes(q) ||
        (item.summary || "").toLowerCase().includes(q);
      return matchSubject && matchStatus && matchTopic && matchSearch;
    });
  }, [materials, selectedSubject, selectedTopic, selectedStatus, searchQuery]);

  const handleOpenMaterial = (material) => {
    if (!user) return;
    const subject = subjects.find((s) => s.slug === material.subjectSlug);
    const topic = subject?.topics?.find((t) => t.title === material.topic);
    saveLastPosition(user.id, {
      subjectSlug: material.subjectSlug,
      topicId: topic?.id || material.topic,
      topicTitle: material.topic,
      materialId: material.id,
    });
  };

  const handleToggleComplete = (materialId) => {
    if (!user) return;
    const map = getCompletedMaterialsMap();
    const current = new Set(map[user.id] || []);
    const nowCompleted = !current.has(materialId);
    if (nowCompleted) {
      current.add(materialId);
    } else {
      current.delete(materialId);
    }
    writeStorage(STORAGE_KEYS.COMPLETED_MATERIALS, { ...map, [user.id]: Array.from(current) });

    // Keep topic progress in sync with lesson completion.
    const material = materials.find((m) => m.id === materialId);
    if (material) {
      const subject = subjects.find((s) => s.slug === material.subjectSlug);
      const topic = subject?.topics?.find((t) => t.title === material.topic);
      if (topic) {
        setTopicCompleted(user.id, subject.slug, topic.id, nowCompleted);
      }
    }
    loadData();
  };

  const handleToggleTopicComplete = () => {
    if (!user || !activeTopic || selectedSubject === "all") return;
    const key = `${selectedSubject}::${activeTopic.id || activeTopic.title}`;
    setTopicCompleted(user.id, selectedSubject, activeTopic.id || activeTopic.title, !completedTopics.includes(key));
    loadData();
  };

  const isActiveTopicCompleted = activeTopic && selectedSubject !== "all" && completedTopics.includes(
    `${selectedSubject}::${activeTopic.id || activeTopic.title}`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Study Notes &amp; PDF Guides
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Read clear topic explanations and download revision sheets. Every item shows
          whether it is <strong className="text-amber-700">AI-generated</strong> or{" "}
          <strong className="text-emerald-700">Admin verified</strong>.
        </p>
      </div>

      {activeTopic && (
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-indigo-700">
              Current Topic · {subjectNameMap.get(selectedSubject) || selectedSubject}
            </p>
            <h2 className="mt-1 text-lg font-bold text-indigo-950">{activeTopic.title}</h2>
            <p className="mt-1 text-sm text-indigo-900">
              {activeTopic.summary || "Core topic notes and revision exercises."}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {user?.role === "student" && (
              <button
                type="button"
                onClick={handleToggleTopicComplete}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  isActiveTopicCompleted
                    ? "border border-emerald-300 bg-emerald-100 text-emerald-900 hover:bg-emerald-200"
                    : "bg-indigo-900 text-white hover:bg-indigo-800"
                }`}
              >
                {isActiveTopicCompleted ? "Topic Completed ✓" : "Mark Topic Complete"}
              </button>
            )}
            <button
              type="button"
              onClick={() => setSelectedTopic("all")}
              className="rounded-xl border border-indigo-300 px-4 py-2 text-xs font-semibold text-indigo-900 hover:bg-indigo-100"
            >
              Clear Topic
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-2 lg:grid-cols-4">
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
          onChange={(e) => {
            setSelectedSubject(e.target.value);
            setSelectedTopic("all");
          }}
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
          value={topicOptions.includes(selectedTopic) ? selectedTopic : "all"}
          onChange={(e) => setSelectedTopic(e.target.value)}
          aria-label="Filter by topic"
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600"
        >
          <option value="all">All Topics</option>
          {topicOptions.map((title) => (
            <option key={title} value={title}>
              {title}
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
            Adjust your subject, topic, or search filter to explore available resources.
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
              onOpen={handleOpenMaterial}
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
