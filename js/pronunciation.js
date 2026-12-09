// ============================================================
// Module: Luyện phát âm (nghe & nói theo, dùng Web Speech API)
// ============================================================

const PronunciationModule = (() => {
  let currentUnit = null;
  let queue = [];
  let index = 0;
  let recognizer = null;
  let listening = false;

  function render(container, unitId) {
    currentUnit = getUnitById(unitId);
    queue = shuffle([...currentUnit.words]);
    index = 0;
    renderWord(container);
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function renderWord(container) {
    if (index >= queue.length) {
      container.innerHTML = `
        <div class="card finish-card">
          <div class="finish-emoji">🥳</div>
          <h2>Bé đã luyện phát âm xong Unit ${currentUnit.id}!</h2>
          <button class="btn btn-primary" onclick="PronunciationModule.restart()">Luyện lại</button>
          <button class="btn" onclick="App.goHome()">Về trang chủ</button>
        </div>`;
      return;
    }
    const w = queue[index];
    const supportOk = isRecognitionSupported();

    container.innerHTML = `
      <p class="muted">Từ ${index + 1}/${queue.length} • Unit ${currentUnit.id}: ${currentUnit.titleVi}</p>
      <div class="card pron-card">
        <h1 class="big-word">${w.word}</h1>
        <p class="ipa">${w.ipa}</p>
        <button class="btn btn-primary wide" onclick="speak('${w.word.replace(/'/g, "\\'")}', 0.75)">🔊 Nghe mẫu</button>
        ${supportOk ? `
          <button id="rec-btn" class="btn btn-record wide" onclick="PronunciationModule.toggleListen()">🎤 Nhấn và nói theo</button>
          <div id="pron-result" class="pron-result"></div>
        ` : `
          <p class="warning-box">⚠️ Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Bé hãy mở bằng <b>Google Chrome</b> trên máy tính hoặc điện thoại Android để luyện nói.</p>
        `}
      </div>
      <div class="action-row">
        <button class="btn" onclick="PronunciationModule.next()">Bỏ qua ➜</button>
      </div>`;
  }

  function toggleListen() {
    if (listening) {
      recognizer && recognizer.stop();
      return;
    }
    const w = queue[index];
    recognizer = createRecognizer();
    if (!recognizer) return;
    listening = true;
    const btn = document.getElementById('rec-btn');
    const resultBox = document.getElementById('pron-result');
    btn.textContent = "🎙️ Đang nghe... (nói ngay bây giờ)";
    btn.classList.add('listening');
    resultBox.innerHTML = "";

    recognizer.onresult = (event) => {
      const said = event.results[0][0].transcript;
      const { score, verdict } = comparePronunciation(w.word, said);
      recordPronScore(w.id, score);
      showResult(resultBox, said, score, verdict);
    };
    recognizer.onerror = () => {
      resultBox.innerHTML = `<p class="pron-feedback wrong">Không nghe rõ, bé thử lại nhé!</p>`;
    };
    recognizer.onend = () => {
      listening = false;
      btn.textContent = "🎤 Nhấn và nói theo";
      btn.classList.remove('listening');
    };
    recognizer.start();
  }

  function showResult(box, said, score, verdict) {
    let emoji, text, cls;
    if (verdict === "perfect" || score >= 90) { emoji = "🌟"; text = "Xuất sắc! Phát âm rất chuẩn!"; cls = "perfect"; }
    else if (verdict === "close" || score >= 60) { emoji = "👍"; text = "Khá tốt! Gần đúng rồi, nghe lại và thử thêm lần nữa."; cls = "close"; }
    else { emoji = "💪"; text = "Chưa đúng lắm, bé nghe mẫu rồi thử lại nhé!"; cls = "wrong"; }

    box.innerHTML = `
      <p class="pron-feedback ${cls}">${emoji} ${text}</p>
      <p class="muted">Bé đã nói: <i>"${said}"</i> — Độ chính xác: ${score}%</p>`;
  }

  function next() {
    index++;
    renderWord(document.getElementById('module-root'));
  }

  function restart() {
    index = 0;
    queue = shuffle(queue);
    renderWord(document.getElementById('module-root'));
  }

  return { render, toggleListen, next, restart };
})();
