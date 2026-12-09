// ============================================================
// Module: Học từ mới (Flashcard)
// ============================================================

const FlashcardModule = (() => {
  let currentUnit = null;
  let queue = [];
  let index = 0;

  function render(container, unitId) {
    currentUnit = getUnitById(unitId);
    queue = [...currentUnit.words];
    index = 0;
    renderCard(container);
  }

  function renderCard(container) {
    if (index >= queue.length) {
      container.innerHTML = `
        <div class="card finish-card">
          <div class="finish-emoji">🎉</div>
          <h2>Tuyệt vời! Bé đã học hết từ trong Unit ${currentUnit.id}</h2>
          <p>${currentUnit.titleVi} (${currentUnit.title})</p>
          <button class="btn btn-primary" onclick="FlashcardModule.restart()">Học lại</button>
          <button class="btn" onclick="App.goHome()">Về trang chủ</button>
        </div>`;
      return;
    }

    const w = queue[index];
    const status = getWordStatus(w.id);
    container.innerHTML = `
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill" style="width:${Math.round((index / queue.length) * 100)}%"></div>
      </div>
      <p class="muted">Từ ${index + 1}/${queue.length} • Unit ${currentUnit.id}: ${currentUnit.titleVi}</p>
      <div class="card flashcard">
        <div class="word-row">
          <h1 class="big-word">${w.word}</h1>
          <button class="icon-btn" title="Nghe phát âm" onclick="speak('${escapeJs(w.word)}')">🔊</button>
        </div>
        <p class="ipa">${w.ipa} <span class="pos-tag">${w.pos}</span></p>
        <p class="meaning">${w.meaningVi}</p>
        <div class="example-box">
          <p class="example-text">“${w.example}”</p>
          <button class="icon-btn small" title="Nghe câu ví dụ" onclick="speak('${escapeJs(w.example)}')">🔊 Nghe câu</button>
        </div>
        ${status === "known" ? '<p class="badge badge-known">✅ Đã thuộc</p>' : ''}
      </div>
      <div class="action-row">
        <button class="btn btn-review" onclick="FlashcardModule.markAndNext('learning')">🔁 Cần ôn thêm</button>
        <button class="btn btn-known" onclick="FlashcardModule.markAndNext('known')">✅ Đã nhớ</button>
      </div>`;
  }

  function markAndNext(status) {
    const w = queue[index];
    markWordStatus(w.id, status);
    index++;
    renderCard(document.getElementById('module-root'));
  }

  function restart() {
    index = 0;
    renderCard(document.getElementById('module-root'));
  }

  function escapeJs(str) {
    return str.replace(/'/g, "\\'");
  }

  return { render, markAndNext, restart };
})();
