// ============================================================
// Module: Bài tập tự động / ôn tập tổng hợp
// Tự sinh câu hỏi trắc nghiệm: nghĩa của từ, nghe-chọn từ, điền câu
// ============================================================

const QuizModule = (() => {
  let currentUnit = null;
  let questions = [];
  let index = 0;
  let score = 0;
  const TOTAL_QUESTIONS = 10;

  function render(container, unitId) {
    currentUnit = getUnitById(unitId);
    questions = generateQuestions(currentUnit);
    index = 0;
    score = 0;
    renderQuestion(container);
  }

  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function generateQuestions(unit) {
    const words = unit.words;
    const types = ["meaning", "word", "listen", "fill"];
    const pool = [];
    const shuffledWords = shuffleArr(words);

    for (let i = 0; i < Math.min(TOTAL_QUESTIONS, words.length); i++) {
      const w = shuffledWords[i];
      const type = types[i % types.length];
      pool.push(buildQuestion(w, type, words));
    }
    return shuffleArr(pool);
  }

  function buildQuestion(w, type, allWords) {
    const distractorsPool = allWords.filter(x => x.id !== w.id);

    if (type === "meaning") {
      // Hỏi nghĩa của từ tiếng Anh
      const options = shuffleArr([w.meaningVi, ...shuffleArr(distractorsPool).slice(0, 3).map(d => d.meaningVi)]);
      return { type, prompt: `"${w.word}" có nghĩa là gì?`, word: w, options, answer: w.meaningVi };
    }
    if (type === "word") {
      // Cho nghĩa, chọn từ tiếng Anh đúng
      const options = shuffleArr([w.word, ...shuffleArr(distractorsPool).slice(0, 3).map(d => d.word)]);
      return { type, prompt: `Từ nào có nghĩa là "${w.meaningVi}"?`, word: w, options, answer: w.word };
    }
    if (type === "listen") {
      // Nghe và chọn đúng từ
      const options = shuffleArr([w.word, ...shuffleArr(distractorsPool).slice(0, 3).map(d => d.word)]);
      return { type, prompt: `Nghe và chọn từ đúng:`, word: w, options, answer: w.word, isListening: true };
    }
    // fill: điền từ vào câu ví dụ
    const options = shuffleArr([w.word, ...shuffleArr(distractorsPool).slice(0, 3).map(d => d.word)]);
    const blanked = w.example.replace(new RegExp(escapeRegex(w.word), "i"), "____");
    return { type, prompt: `Điền từ còn thiếu vào câu:`, sentence: blanked, word: w, options, answer: w.word };
  }

  function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function renderQuestion(container) {
    if (index >= questions.length) {
      finish(container);
      return;
    }
    const q = questions[index];
    const percent = Math.round((index / questions.length) * 100);

    let bodyHtml = "";
    if (q.type === "meaning" || q.type === "word") {
      bodyHtml = `<p class="example-text big">${q.prompt}</p>`;
    } else if (q.type === "listen") {
      bodyHtml = `
        <p class="instruction">${q.prompt}</p>
        <button class="btn btn-primary wide" onclick="speak('${q.word.word.replace(/'/g,"\\'")}', 0.8)">🔊 Nghe từ</button>`;
    } else if (q.type === "fill") {
      bodyHtml = `<p class="instruction">${q.prompt}</p><p class="example-text big">${q.sentence}</p>`;
    }

    container.innerHTML = `
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill" style="width:${percent}%"></div>
      </div>
      <p class="muted">Câu ${index + 1}/${questions.length} • Điểm hiện tại: ${score}</p>
      <div class="card quiz-card">
        ${bodyHtml}
        <div class="option-grid" id="quiz-options">
          ${q.options.map(opt => `<button class="btn option-btn" onclick="QuizModule.answer(this,'${encodeURIComponent(opt)}')">${opt}</button>`).join("")}
        </div>
        <div id="quiz-feedback" class="pron-result"></div>
      </div>`;
  }

  function answer(btn, chosenEncoded) {
    const chosen = decodeURIComponent(chosenEncoded);
    const q = questions[index];
    const allButtons = document.querySelectorAll('#quiz-options .option-btn');
    allButtons.forEach(b => b.disabled = true);
    const fb = document.getElementById('quiz-feedback');
    const correct = chosen === q.answer;

    if (correct) {
      score++;
      btn.classList.add('option-correct');
      fb.innerHTML = `<p class="pron-feedback perfect">🎉 Chính xác!</p>`;
    } else {
      btn.classList.add('option-wrong');
      fb.innerHTML = `<p class="pron-feedback wrong">Chưa đúng. Đáp án đúng là: <b>${q.answer}</b></p>`;
    }
    setTimeout(() => {
      index++;
      renderQuestion(document.getElementById('module-root'));
    }, 1300);
  }

  function finish(container) {
    recordQuizResult(currentUnit.id, score, questions.length);
    const percent = Math.round((score / questions.length) * 100);
    let emoji = "🙂", msg = "Bé cố gắng hơn ở lần sau nhé!";
    if (percent >= 90) { emoji = "🏆"; msg = "Xuất sắc! Bé giỏi quá!"; }
    else if (percent >= 70) { emoji = "🌟"; msg = "Rất tốt! Tiếp tục phát huy nhé!"; }
    else if (percent >= 50) { emoji = "👍"; msg = "Khá ổn, bé ôn lại thêm để giỏi hơn nhé!"; }

    container.innerHTML = `
      <div class="card finish-card">
        <div class="finish-emoji">${emoji}</div>
        <h2>Kết quả: ${score}/${questions.length} (${percent}%)</h2>
        <p>${msg}</p>
        <button class="btn btn-primary" onclick="QuizModule.render(document.getElementById('module-root'), ${currentUnit.id})">Làm lại</button>
        <button class="btn" onclick="App.goHome()">Về trang chủ</button>
      </div>`;
  }

  return { render, answer };
})();
