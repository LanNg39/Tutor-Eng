// ============================================================
// Tiện ích giọng nói: phát âm mẫu (TTS) và nhận diện giọng nói (STT)
// ============================================================

function speak(text, rate = 0.85) {
  if (!("speechSynthesis" in window)) {
    alert("Trình duyệt này chưa hỗ trợ phát âm. Hãy thử dùng Google Chrome.");
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = rate;
  // Ưu tiên chọn giọng tiếng Anh tự nhiên nếu có
  const voices = window.speechSynthesis.getVoices();
  const enVoice = voices.find(v => v.lang === "en-US") || voices.find(v => v.lang && v.lang.startsWith("en"));
  if (enVoice) utter.voice = enVoice;
  window.speechSynthesis.speak(utter);
}

// Nạp danh sách giọng nói (một số trình duyệt load bất đồng bộ)
if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function isRecognitionSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function createRecognizer() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const recognizer = new SR();
  recognizer.lang = "en-US";
  recognizer.interimResults = false;
  recognizer.maxAlternatives = 3;
  return recognizer;
}

// So khớp đơn giản giữa văn bản nhận diện và từ mục tiêu
function comparePronunciation(targetText, spokenText) {
  const clean = s => s.toLowerCase().replace(/[^a-z\s]/g, "").trim();
  const target = clean(targetText);
  const spoken = clean(spokenText);

  if (target === spoken) return { score: 100, verdict: "perfect" };

  // So khớp theo khoảng cách Levenshtein đơn giản ở mức ký tự
  const distance = levenshtein(target, spoken);
  const maxLen = Math.max(target.length, spoken.length, 1);
  const similarity = Math.round((1 - distance / maxLen) * 100);

  if (spoken.includes(target) || target.includes(spoken)) {
    return { score: Math.max(similarity, 80), verdict: "close" };
  }
  if (similarity >= 70) return { score: similarity, verdict: "close" };
  return { score: Math.max(similarity, 0), verdict: "wrong" };
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1];
      else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}
