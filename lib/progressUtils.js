// lib/progressUtils.js
// Pure helpers for topic-level completion and Continue Learning.
// No points, streaks, or gamification — only factual progress.

import { getTopicKey } from "@/lib/storage";

/**
 * Adds completed/remaining topic counts and progress percentages to each subject.
 */
export function computeSubjectProgress(subjects, completedTopicKeys) {
  const completedSet = new Set(Array.isArray(completedTopicKeys) ? completedTopicKeys : []);

  return (Array.isArray(subjects) ? subjects : []).map((subject) => {
    const topics = Array.isArray(subject.topics) ? subject.topics : [];
    const topicStates = topics.map((topic) => ({
      ...topic,
      isCompleted: completedSet.has(getTopicKey(subject.slug, topic.id || topic.title)),
    }));
    const completedTopics = topicStates.filter((t) => t.isCompleted).length;
    const totalTopics = topicStates.length;

    return {
      ...subject,
      topicStates,
      completedTopics,
      remainingTopics: totalTopics - completedTopics,
      totalTopics,
      progressPercent: totalTopics === 0 ? 0 : Math.round((completedTopics / totalTopics) * 100),
      nextTopic: topicStates.find((t) => !t.isCompleted) || null,
    };
  });
}

/**
 * Resolves the exact topic a student should continue with:
 * 1. Their saved last unfinished topic (if any).
 * 2. The first unfinished topic in the same subject.
 * 3. The first unfinished topic across all subjects.
 */
export function findContinueTarget(subjectProgress, lastPosition) {
  if (lastPosition?.subjectSlug) {
    const subject = subjectProgress.find((s) => s.slug === lastPosition.subjectSlug);
    if (subject) {
      const match = subject.topicStates.find(
        (topic) =>
          !topic.isCompleted &&
          (topic.id === lastPosition.topicId || topic.title === lastPosition.topicTitle)
      );
      if (match) return { subject, topic: match };
      if (subject.nextTopic) return { subject, topic: subject.nextTopic };
    }
  }

  for (const subject of subjectProgress) {
    if (subject.nextTopic) return { subject, topic: subject.nextTopic };
  }
  return null;
}

/**
 * Builds the lesson link for a subject/topic pair.
 */
export function lessonHref(subjectSlug, topicTitle) {
  return `/materials?subject=${encodeURIComponent(subjectSlug)}&topic=${encodeURIComponent(topicTitle || "")}`;
}
