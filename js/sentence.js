// ============================================================
// Module: Đặt câu - sắp xếp từ thành câu đúng + điền từ vào chỗ trống
// ============================================================

const SentenceModule = (() => {
  let currentUnit = null;
  let queue = [];
  let index = 0;
  let selectedOrder = [];
  let currentChips = [];
  let mode = "arrange"; // "arrange" | "fill"

  function render(container, unitId) {
    currentUnit = getUnitById(unitId);
    queue = shuffleArr([...currentUnit.words]);
    index = 0;
    renderQuestion(container);
  }

  function shuffleArr(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function renderQuestion(container) {
    if (index >= queue.length) {
      container.innerHTML = `
        <div class="card finish-card">
          <div class="finish-emoji">✍️</div>
          <h2>Bé đã hoàn thành luyện đặt câu Unit ${currentUnit.id}!</h2>
          <button class="btn btn-primary" onclick="SentenceModule.restart()">Làm lại</button>
          <button class="btn" onclick="App.goHome()">Về trang chủ</button>
        </div>`;
      return;
    }

    const w = queue[index];
    // Xen kẽ 2 dạng bài: sắp xếp từ (chẵn) và điền từ (lẻ)
    mode = index % 2 === 0 ? "arrange" : "fill";

    if (mode === "arrange") {
      renderArrange(container, w);
    } else {
      renderFill(container, w);
    }
  }

  function renderArrange(container, w) {
    const words = w.example.replace(/\./g, "").split(" ");
    currentChips = shuffleArr([...words]);
    selectedOrder = [];

    container.innerHTML = `
      <p class="muted">Câu ${index + 1}/${queue.length} • Unit ${currentUnit.id} • Dạng: Sắp xếp câu</p>
      <div class="card sentence-card">
        <p class="instruction">👉 Sắp xếp các từ dưới đây thành câu đúng (có từ <b>${w.word}</b>):</p>
        <button class="icon-btn small" onclick="speak('${w.example.replace(/'/g, "\\'")}')">🔊 Nghe câu đúng</button>
        <div id="answer-slot" class="answer-slot"></div>
        <div id="chip-row" class="chip-row"></div>
        <div id="sentence-feedback" class="pron-result"></div>
      </div>
      <div class="action-row">
        <button class="btn" onclick="SentenceModule.resetChips()">↺ Làm lại câu</button>
        <button class="btn btn-primary" onclick="SentenceModule.checkArrange('${encodeExample(w.example)}')">Kiểm tra</button>
      </div>`;

    renderChips();
  }

  function renderChips() {
    const answerSlot = document.getElementById('answer-slot');
    const chipRow = document.getElementById('chip-row');
    answerSlot.innerHTML = selectedOrder.map((word, i) =>
      `<span class="chip chip-selected" onclick="SentenceModule.removeChip(${i})">${word}</span>`).join("") || '<span class="placeholder">Chạm vào từ bên dưới để xếp câu...</span>';
    chipRow.innerHTML = currentChips.map((word, i) =>
      `<span class="chip" onclick="SentenceModule.pickChip(${i})">${word}</span>`).join("");
  }

  function pickChip(i) {
    selectedOrder.push(currentChips[i]);
    currentChips.splice(i, 1);
    renderChips();
  }

  function removeChip(i) {
    currentChips.push(selectedOrder[i]);
    selectedOrder.splice(i, 1);
    renderChips();
  }

  function resetChips() {
    const w = queue[index];
    const words = w.example.replace(/\./g, "").split(" ");
    currentChips = shuffleArr([...words]);
    selectedOrder = [];
    renderChips();
  }

  function checkArrange(encoded) {
    const correct = decodeExample(encoded).replace(/\./g, "");
    const attempt = selectedOrder.join(" ");
    const fb = document.getElementById('sentence-feedback');
    if (attempt.toLowerCase() === correct.toLowerCase()) {
      fb.innerHTML = `<p class="pron-feedback perfect">🎉 Chính xác! Câu đúng là: "${correct}."</p>`;
      setTimeout(() => { index++; renderQuestion(document.getElementById('module-root')); }, 1400);
    } else {
      fb.innerHTML = `<p class="pron-feedback wrong">Chưa đúng, bé thử sắp xếp lại nhé!</p>`;
    }
  }

  function renderFill(container, w) {
    const blanked = w.example.replace(new RegExp(escapeRegex(capitalize(w.word.split(" ")[0])), "i"), "____")
                              .replace(new RegExp(escapeRegex(w.word), "i"), "____");
    const options = buildOptions(w);

    container.innerHTML = `
      <p class="muted">Câu ${index + 1}/${queue.length} • Unit ${currentUnit.id} • Dạng: Điền từ</p>
      <div class="card sentence-card">
        <p class="instruction">👉 Chọn từ đúng để điền vào chỗ trống:</p>
        <p class="example-text big">${blanked}</p>
        <div class="option-grid">
          ${options.map(opt => `<button class="btn option-btn" onclick="SentenceModule.checkFill(this,'${opt.replace(/'/g,"\\'")}','${w.word.replace(/'/g,"\\'")}')">${opt}</button>`).join("")}
        </div>
        <div id="sentence-feedback" class="pron-result"></div>
      </div>`;
  }

  function buildOptions(w) {
    const unitWords = currentUnit.words.filter(x => x.id !== w.id).map(x => x.word);
    const distractors = shuffleArr(unitWords).slice(0, 3);
    return shuffleArr([w.word, ...distractors]);
  }

  function checkFill(btn, chosen, correct) {
    const fb = document.getElementById('sentence-feedback');
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(b => b.disabled = true);
    if (chosen.toLowerCase() === correct.toLowerCase()) {
      btn.classList.add('option-correct');
      fb.innerHTML = `<p class="pron-feedback perfect">🎉 Đúng rồi!</p>`;
    } else {
      btn.classList.add('option-wrong');
      fb.innerHTML = `<p class="pron-feedback wrong">Chưa đúng. Đáp án đúng là: <b>${correct}</b></p>`;
    }
    setTimeout(() => { index++; renderQuestion(document.getElementById('module-root')); }, 1400);
  }

  function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function encodeExample(s) { return encodeURIComponent(s); }
  function decodeExample(s) { return decodeURIComponent(s); }

  function restart() {
    index = 0;
    queue = shuffleArr(queue);
    renderQuestion(document.getElementById('module-root'));
  }

  return { render, pickChip, removeChip, resetChips, checkArrange, checkFill, restart };
})();
