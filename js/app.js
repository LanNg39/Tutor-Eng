// ============================================================
// App chính: điều hướng giữa Trang chủ / các Unit / các bài học
// ============================================================

const App = (() => {
  let selectedUnitId = null;

  function init() {
    goHome();
  }

  function goHome() {
    selectedUnitId = null;
    renderHome();
  }

  function renderHome() {
    const container = document.getElementById('view-container');
    const overall = getOverallProgress();

    const unitCards = VOCAB_DATA.units.map(u => {
      const prog = getUnitProgress(u.id);
      return `
        <div class="unit-card" onclick="App.selectUnit(${u.id})">
          <div class="unit-card-top">
            <span class="unit-num">Unit ${u.id}</span>
            <span class="unit-percent">${prog.percent}%</span>
          </div>
          <h3>${u.titleVi}</h3>
          <p class="unit-title-en">${u.title}</p>
          <div class="mini-bar"><div class="mini-bar-fill" style="width:${prog.percent}%"></div></div>
          <p class="muted small">${prog.known}/${prog.total} từ đã thuộc</p>
        </div>`;
    }).join("");

    container.innerHTML = `
      <div class="hero">
        <h1>👋 Xin chào! Cùng luyện tiếng Anh lớp 7 nhé!</h1>
        <p>Chọn một Unit bên dưới để bắt đầu học từ mới, luyện phát âm, đặt câu và làm bài tập.</p>
        <div class="overall-progress">
          <div class="overall-bar"><div class="overall-bar-fill" style="width:${overall.percent}%"></div></div>
          <p>Tổng tiến độ: <b>${overall.known}/${overall.total}</b> từ đã thuộc (${overall.percent}%)</p>
        </div>
      </div>
      <div class="unit-grid">${unitCards}</div>`;
  }

  function selectUnit(unitId) {
    selectedUnitId = unitId;
    const unit = getUnitById(unitId);
    const container = document.getElementById('view-container');
    const prog = getUnitProgress(unitId);

    container.innerHTML = `
      <button class="back-btn" onclick="App.goHome()">⬅ Về trang chủ</button>
      <div class="hero small-hero">
        <h2>Unit ${unit.id}: ${unit.titleVi}</h2>
        <p class="unit-title-en">${unit.title} • ${prog.known}/${prog.total} từ đã thuộc (${prog.percent}%)</p>
      </div>
      <div class="menu-grid">
        <div class="menu-card" onclick="App.openModule('flashcard')">
          <div class="menu-icon">📚</div>
          <h3>Học từ mới</h3>
          <p>Xem nghĩa, nghe phát âm từng từ</p>
        </div>
        <div class="menu-card" onclick="App.openModule('pronunciation')">
          <div class="menu-icon">🎤</div>
          <h3>Luyện phát âm</h3>
          <p>Nghe mẫu rồi nói theo, AI chấm điểm</p>
        </div>
        <div class="menu-card" onclick="App.openModule('sentence')">
          <div class="menu-icon">✍️</div>
          <h3>Luyện đặt câu</h3>
          <p>Sắp xếp từ và điền từ vào câu</p>
        </div>
        <div class="menu-card" onclick="App.openModule('quiz')">
          <div class="menu-icon">🧩</div>
          <h3>Bài tập ôn tập</h3>
          <p>Trắc nghiệm tổng hợp, chấm điểm</p>
        </div>
      </div>`;
  }

  function openModule(moduleName) {
    const container = document.getElementById('view-container');
    container.innerHTML = `<button class="back-btn" onclick="App.selectUnit(${selectedUnitId})">⬅ Quay lại Unit</button><div id="module-root"></div>`;
    const root = document.getElementById('module-root');

    if (moduleName === 'flashcard') FlashcardModule.render(root, selectedUnitId);
    if (moduleName === 'pronunciation') PronunciationModule.render(root, selectedUnitId);
    if (moduleName === 'sentence') SentenceModule.render(root, selectedUnitId);
    if (moduleName === 'quiz') QuizModule.render(root, selectedUnitId);
  }

  return { init, goHome, selectUnit, openModule };
})();

document.addEventListener('DOMContentLoaded', App.init);
