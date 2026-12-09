// ============================================================
// Quản lý tiến độ học tập - lưu trong localStorage của trình duyệt
// ============================================================

const STORAGE_KEY = "english7_progress_v1";

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return { ...defaultProgress(), ...parsed };
  } catch (e) {
    return defaultProgress();
  }
}

function defaultProgress() {
  return {
    words: {},       // wordId -> { status: "new"|"learning"|"known", lastSeen: timestamp }
    quizHistory: [],  // { date, unitId, score, total }
    pronScores: {},   // wordId -> { attempts, bestScore }
    lastVisit: null
  };
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.warn("Không thể lưu tiến độ:", e);
  }
}

function markWordStatus(wordId, status) {
  const progress = loadProgress();
  progress.words[wordId] = { status, lastSeen: Date.now() };
  saveProgress(progress);
  return progress;
}

function getWordStatus(wordId) {
  const progress = loadProgress();
  const entry = progress.words[wordId];
  return entry ? entry.status : "new";
}

function getUnitProgress(unitId) {
  const unit = getUnitById(unitId);
  if (!unit) return { known: 0, total: 0, percent: 0 };
  const progress = loadProgress();
  let known = 0;
  unit.words.forEach(w => {
    const entry = progress.words[w.id];
    if (entry && entry.status === "known") known++;
  });
  return { known, total: unit.words.length, percent: Math.round((known / unit.words.length) * 100) };
}

function getOverallProgress() {
  const all = getAllWords();
  const progress = loadProgress();
  let known = 0, learning = 0;
  all.forEach(w => {
    const entry = progress.words[w.id];
    if (entry) {
      if (entry.status === "known") known++;
      else if (entry.status === "learning") learning++;
    }
  });
  return { known, learning, total: all.length, percent: Math.round((known / all.length) * 100) };
}

function recordQuizResult(unitId, score, total) {
  const progress = loadProgress();
  progress.quizHistory.push({ date: Date.now(), unitId, score, total });
  if (progress.quizHistory.length > 50) progress.quizHistory.shift();
  saveProgress(progress);
}

function recordPronScore(wordId, scorePercent) {
  const progress = loadProgress();
  const current = progress.pronScores[wordId] || { attempts: 0, bestScore: 0 };
  current.attempts += 1;
  current.bestScore = Math.max(current.bestScore, scorePercent);
  progress.pronScores[wordId] = current;
  saveProgress(progress);
}
