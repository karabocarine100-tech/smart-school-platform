// lib/quizUtils.js
// Automatic quiz marking and performance summary helpers.

/**
 * Calculates quiz score using the exact assignment formula:
 * percentage = (correctAnswers / totalQuestions) * 100
 */
export function calculateQuizResult(questions, selectedAnswers) {
  const totalQuestions = questions.length;
  let correctCount = 0;

  const breakdown = questions.map((question) => {
    const selectedIndex =
      selectedAnswers[question.id] !== undefined ? selectedAnswers[question.id] : null;
    const isCorrect = selectedIndex === question.correctAnswer;
    if (isCorrect) correctCount += 1;

    return {
      questionId: question.id,
      question: question.question,
      options: question.options,
      selectedIndex,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      isCorrect,
    };
  });

  const percentage =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  return {
    correctCount,
    totalQuestions,
    percentage,
    feedback: getPerformanceFeedback(percentage),
    breakdown,
  };
}

/**
 * Returns encouraging, clear feedback based on percentage score.
 */
export function getPerformanceFeedback(percentage) {
  if (percentage >= 80) {
    return {
      label: "Excellent",
      tone: "emerald",
      message: "Great mastery of this topic! Keep revising to maintain this strong score.",
    };
  }
  if (percentage >= 60) {
    return {
      label: "Good Progress",
      tone: "blue",
      message: "Solid understanding. Review the missed explanations to push even higher.",
    };
  }
  if (percentage >= 50) {
    return {
      label: "Fair Pass",
      tone: "amber",
      message: "You passed! Spend extra time with the Learning Materials and Practice Questions.",
    };
  }
  return {
    label: "Needs Improvement",
    tone: "rose",
    message: "Do not worry — read the explanations below, practise the topic, and try again.",
  };
}

/**
 * Aggregates quiz attempts for a student into per-subject statistics.
 */
export function summarizeStudentPerformance(attempts = [], subjects = []) {
  const subjectNameMap = new Map(subjects.map((s) => [s.slug, s.name]));

  const totalAttempts = attempts.length;
  const averageScore =
    totalAttempts === 0
      ? 0
      : Math.round(attempts.reduce((sum, item) => sum + item.percentage, 0) / totalAttempts);

  const bySubject = {};
  for (const attempt of attempts) {
    if (!bySubject[attempt.subjectSlug]) {
      bySubject[attempt.subjectSlug] = {
        subjectSlug: attempt.subjectSlug,
        subjectName: subjectNameMap.get(attempt.subjectSlug) || attempt.subjectSlug,
        attempts: 0,
        totalScore: 0,
        bestScore: 0,
      };
    }
    const bucket = bySubject[attempt.subjectSlug];
    bucket.attempts += 1;
    bucket.totalScore += attempt.percentage;
    bucket.bestScore = Math.max(bucket.bestScore, attempt.percentage);
  }

  const subjectStats = Object.values(bySubject)
    .map((bucket) => ({
      ...bucket,
      averageScore: Math.round(bucket.totalScore / bucket.attempts),
    }))
    .sort((a, b) => b.averageScore - a.averageScore);

  const bestSubjects = subjectStats.filter((s) => s.averageScore >= 70).slice(0, 3);
  const weakSubjects = [...subjectStats]
    .filter((s) => s.averageScore < 70)
    .sort((a, b) => a.averageScore - b.averageScore)
    .slice(0, 3);

  return {
    totalAttempts,
    averageScore,
    subjectStats,
    bestSubjects,
    weakSubjects,
    recentAttempts: [...attempts].sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    ),
  };
}

/**
 * Formats an ISO date string into a readable short date (e.g. "28 Dec 2026").
 */
export function formatDate(isoString) {
  if (!isoString) return "—";
  try {
    return new Date(isoString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return isoString;
  }
}
