// ==================== موتور اصلی برنامه ====================

const app = document.getElementById('app');
let state = {
  screen: 'home',          // home | lesson1 | reading | conversation | flashcards | game
  gameCategory: 'reading',
  gameRound: 0,
  gameMatched: [],
  gameWrong: [],
  gameSelectedWord: null,
  flashcardIndex: 0,
  flashcardLearned: JSON.parse(localStorage.getItem('flashcardLearned') || '[]'),
  flashcardKnownCount: 0
};

// ---------- ابزار تلفظ ----------
function speak(text) {
  if (!('speechSynthesis' in window)) {
    alert('مرورگر شما از تلفظ پشتیبانی نمی‌کند.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.85;
  utterance.pitch = 1;
  utterance.volume = 1;
  // انتخاب بهترین صدای انگلیسی موجود
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) ||
                    voices.find(v => v.lang === 'en-US') ||
                    voices.find(v => v.lang.startsWith('en'));
  if (preferred) utterance.voice = preferred;
  window.speechSynthesis.speak(utterance);
}

// ---------- رندر ----------
function render() {
  switch (state.screen) {
    case 'home': renderHome(); break;
    case 'lesson1': renderLesson1(); break;
    case 'reading': renderReading(); break;
    case 'conversation': renderConversation(); break;
    case 'flashcards': renderFlashcards(); break;
    case 'game': renderGame(); break;
  }
}

// ---------- صفحه اصلی ----------
function renderHome() {
  app.innerHTML = `
    <div class="header">
      <h1>📘 کتاب زبان دوازدهم</h1>
      <p>یک درس را انتخاب کن</p>
    </div>
    <div class="home-grid">
      <div class="lesson-card" onclick="openLesson1()">
        <span class="icon">📖</span>
        <h2>درس ۱</h2>
        <p>Respect your Parents</p>
      </div>
      <div class="lesson-card" style="opacity:.5; cursor:not-allowed;">
        <span class="icon">🔒</span>
        <h2>درس ۲</h2>
        <p>به زودی...</p>
      </div>
      <div class="lesson-card" style="opacity:.5; cursor:not-allowed;">
        <span class="icon">🔒</span>
        <h2>درس ۳</h2>
        <p>به زودی...</p>
      </div>
    </div>
  `;
}

function openLesson1() { state.screen = 'lesson1'; render(); }

// ---------- منوی درس ۱ ----------
function renderLesson1() {
  app.innerHTML = `
    <button class="back-btn" onclick="goHome()">⬅ بازگشت</button>
    <div class="header">
      <h1>📖 درس ۱</h1>
      <p>Respect your Parents</p>
    </div>
    <div class="home-grid">
      <div class="menu-card" onclick="goReading()">
        <span class="icon">📖</span>
        <h2>ریدینگ</h2>
        <p>متن + ترجمه + تلفظ</p>
      </div>
      <div class="menu-card" onclick="goConversation()">
        <span class="icon">💬</span>
        <h2>مکالمه</h2>
        <p>گفتگو + ترجمه + تلفظ</p>
      </div>
      <div class="menu-card" onclick="goFlashcards()">
        <span class="icon">🃏</span>
        <h2>فلش کارت</h2>
        <p>مرور واژگان مهم</p>
      </div>
      <div class="menu-card" onclick="goGame()">
        <span class="icon">🎮</span>
        <h2>بازی</h2>
        <p>تطبیق واژه و معنی</p>
      </div>
    </div>
  `;
}

function goHome() { state.screen = 'home'; render(); }
function goLesson1() { state.screen = 'lesson1'; render(); }
function goReading() { state.screen = 'reading'; render(); }
function goConversation() { state.screen = 'conversation'; render(); }
function goFlashcards() { state.screen = 'flashcards'; state.flashcardIndex = 0; render(); }
function goGame() { state.screen = 'game'; resetGame('reading'); render(); }

// ---------- بخش ریدینگ ----------
function renderReading() {
  app.innerHTML = `
    <button class="back-btn" onclick="goLesson1()">⬅ بازگشت</button>
    <div class="header">
      <h1>📖 ریدینگ</h1>
      <p>Respect your Parents</p>
    </div>
    <div class="content-box">${READING_TEXT}</div>
    <div id="sentence-list"></div>
  `;
  const container = document.getElementById('sentence-list');
  READING_SENTENCES.forEach((s, i) => {
    const div = document.createElement('div');
    div.className = 'sentence-item';
    div.id = `sentence-r-${i}`;
    div.innerHTML = `
      <div class="sentence-text">
        <span>${s.en}</span>
        <button class="speaker-btn" onclick="event.stopPropagation(); speak(${JSON.stringify(s.en)})">🔊</button>
      </div>
      <div class="sentence-details">
        <div class="translation">${s.fa}</div>
        <div class="key-words-title">📌 کلمات مهم:</div>
        <div>${Object.entries(s.words).map(([w, m]) => `<span class="key-word"><b>${w}</b>: ${m}</span>`).join('')}</div>
      </div>
    `;
    div.onclick = () => div.classList.toggle('open');
    container.appendChild(div);
  });
}

// ---------- بخش مکالمه ----------
function renderConversation() {
  app.innerHTML = `
    <button class="back-btn" onclick="goLesson1()">⬅ بازگشت</button>
    <div class="header">
      <h1>💬 مکالمه</h1>
      <p>Dr. Mohammad Gharib</p>
    </div>
    <div class="content-box">${CONVERSATION_TEXT}</div>
    <div id="sentence-list"></div>
  `;
  const container = document.getElementById('sentence-list');
  CONVERSATION_SENTENCES.forEach((s, i) => {
    const div = document.createElement('div');
    div.className = 'sentence-item';
    div.id = `sentence-c-${i}`;
    div.innerHTML = `
      <div class="sentence-text">
        <span>${s.en}</span>
        <button class="speaker-btn" onclick="event.stopPropagation(); speak(${JSON.stringify(s.en)})">🔊</button>
      </div>
      <div class="sentence-details">
        <div class="translation">${s.fa}</div>
        <div class="key-words-title">📌 کلمات مهم:</div>
        <div>${Object.entries(s.words).map(([w, m]) => `<span class="key-word"><b>${w}</b>: ${m}</span>`).join('')}</div>
      </div>
    `;
    div.onclick = () => div.classList.toggle('open');
    container.appendChild(div);
  });
}

// ---------- بخش فلش‌کارت ----------
function renderFlashcards() {
  const total = FLASHCARDS.length;
  const learned = state.flashcardLearned;
  const knownCount = learned.length;
  const progress = total > 0 ? Math.round((knownCount / total) * 100) : 0;

  // اگر به انتهای کارت‌ها رسیدیم
  if (state.flashcardIndex >= total) {
    app.innerHTML = `
      <button class="back-btn" onclick="goLesson1()">⬅ بازگشت</button>
      <div class="header">
        <h1>🃏 فلش کارت</h1>
        <p>مرور واژگان مهم</p>
      </div>
      <div class="content-box" style="text-align:center;">
        <h2>🎉 آفرین!</h2>
        <p style="margin:15px 0;">شما ${knownCount} از ${total} کلمه را یاد گرفته‌اید (${progress}%).</p>
        <button class="fc-btn fc-btn-next" onclick="resetFlashcards()">🔄 مرور مجدد</button>
      </div>
    `;
    return;
  }

  const card = FLASHCARDS[state.flashcardIndex];
  const isLearned = learned.includes(card.word);

  app.innerHTML = `
    <button class="back-btn" onclick="goLesson1()">⬅ بازگشت</button>
    <div class="header">
      <h1>🃏 فلش کارت</h1>
      <p>کلمه ${state.flashcardIndex + 1} از ${total}</p>
    </div>
    <div class="flashcard-container">
      <div class="progress-bar">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
      <div class="progress-text">یاد گرفته: ${knownCount} / ${total} (${progress}%)</div>

      <div class="flashcard" id="flashcard" onclick="flipCard()">
        <div class="flashcard-inner">
          <div class="flashcard-face flashcard-front">
            <div class="word">${card.word}</div>
            <div class="hint">برای دیدن معنی کلیک کن</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <div class="meaning">${card.meaning}</div>
            <div class="hint">${card.word}</div>
          </div>
        </div>
      </div>

      <div class="fc-controls">
        <button class="fc-btn fc-btn-known" onclick="markKnown()">✅ یاد گرفتم</button>
        <button class="fc-btn fc-btn-again" onclick="markAgain()">🔁 نمی‌دانم</button>
        <button class="fc-btn fc-btn-next" onclick="nextCard()">➡ بعدی</button>
      </div>
      <p style="color:#fff; margin-top:15px; font-size:.85rem;">
        ${isLearned ? '✅ این کلمه قبلاً یاد گرفته شده' : ''}
      </p>
    </div>
  `;
}

let flipped = false;
function flipCard() {
  const fc = document.getElementById('flashcard');
  if (fc) { fc.classList.toggle('flipped'); flipped = !flipped; }
}

function markKnown() {
  const card = FLASHCARDS[state.flashcardIndex];
  if (!state.flashcardLearned.includes(card.word)) {
    state.flashcardLearned.push(card.word);
    localStorage.setItem('flashcardLearned', JSON.stringify(state.flashcardLearned));
  }
  nextCard();
}

function markAgain() {
  nextCard();
}

function nextCard() {
  state.flashcardIndex++;
  flipped = false;
  render();
}

function resetFlashcards() {
  state.flashcardIndex = 0;
  flipped = false;
  render();
}

// ---------- بخش بازی ----------
function resetGame(category) {
  state.gameCategory = category;
  state.gameMatched = [];
  state.gameWrong = [];
  state.gameSelectedWord = null;
  state.gameRound++;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderGame() {
  const data = GAME_DATA[state.gameCategory];
  const pairs = data.pairs.slice(0, 8); // ۸ جفت در هر دور
  const words = shuffle(pairs);
  const defs = shuffle(pairs);

  app.innerHTML = `
    <button class="back-btn" onclick="goLesson1()">⬅ بازگشت</button>
    <div class="header">
      <h1>🎮 بازی تطبیق</h1>
      <p>${data.title}</p>
    </div>

    <div class="game-tabs">
      ${Object.entries(GAME_DATA).map(([key, val]) => `
        <button class="game-tab ${state.gameCategory === key ? 'active' : ''}"
                onclick="switchGameCategory('${key}')">${val.title}</button>
      `).join('')}
    </div>

    <div class="game-stats" id="game-stats">
      ✅ ${state.gameMatched.length} تطبیق درست | ❌ ${state.gameWrong.length} اشتباه
    </div>

    <div class="game-board">
      <div>
        <div class="game-col-title">📘 کلمه</div>
        <div class="game-col" id="word-col"></div>
      </div>
      <div>
        <div class="game-col-title">📝 تعریف / مترادف</div>
        <div class="game-col" id="def-col"></div>
      </div>
    </div>

    <div class="game-actions">
      <button class="game-action-btn" onclick="refreshGame()">🔄 چیدمان جدید</button>
    </div>
  `;

  const wordCol = document.getElementById('word-col');
  const defCol = document.getElementById('def-col');

  words.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'game-item';
    el.dataset.word = p.word;
    el.dataset.index = i;
    el.textContent = p.word;
    if (state.gameMatched.includes(p.word)) el.classList.add('matched');
    el.onclick = () => selectWord(p.word, el);
    wordCol.appendChild(el);
  });

  defs.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'game-item';
    el.dataset.defFor = p.word;
    el.dataset.index = i;
    el.textContent = p.def;
    if (state.gameMatched.includes(p.word)) el.classList.add('matched');
    el.onclick = () => selectDef(p.word, el);
    defCol.appendChild(el);
  });
}

function switchGameCategory(cat) {
  resetGame(cat);
  render();
}

function selectWord(word, el) {
  // پاک کردن انتخاب قبلی
  document.querySelectorAll('#word-col .game-item.selected').forEach(e => e.classList.remove('selected'));
  state.gameSelectedWord = word;
  el.classList.add('selected');
}

function selectDef(word, el) {
  if (!state.gameSelectedWord) {
    // اگر کلمه‌ای انتخاب نشده، فقط همان چیزی که کلیک شده را بررسی می‌کنیم
    return;
  }

  const selectedWordEl = document.querySelector('#word-col .game-item.selected');
  if (!selectedWordEl) return;

  if (state.gameSelectedWord === word) {
    // درست!
    selectedWordEl.classList.remove('selected');
    selectedWordEl.classList.add('correct');
    el.classList.add('correct');
    state.gameMatched.push(word);
    setTimeout(() => {
      selectedWordEl.classList.remove('correct');
      selectedWordEl.classList.add('matched');
      el.classList.add('matched');
      el.classList.remove('correct');
    }, 700);
    state.gameSelectedWord = null;
    updateGameStats();
    checkGameComplete();
  } else {
    // غلط!
    el.classList.add('wrong');
    state.gameWrong.push(word);
    setTimeout(() => {
      el.classList.remove('wrong');
    }, 1000);
    updateGameStats();
  }
}

function updateGameStats() {
  const el = document.getElementById('game-stats');
  if (el) {
    el.textContent = `✅ ${state.gameMatched.length} تطبیق درست | ❌ ${state.gameWrong.length} اشتباه`;
  }
}

function checkGameComplete() {
  const total = Math.min(8, GAME_DATA[state.gameCategory].pairs.length);
  if (state.gameMatched.length >= total) {
    setTimeout(() => {
      const stats = document.getElementById('game-stats');
      if (stats) {
        stats.innerHTML = `🎉 تبریک! همه ${total} مورد را درست تطبیق دادی!`;
        stats.style.fontSize = '1.2rem';
        stats.style.fontWeight = 'bold';
      }
    }, 800);
  }
}

function refreshGame() {
  state.gameMatched = [];
  state.gameWrong = [];
  state.gameSelectedWord = null;
  state.gameRound++;
  render();
}

// ---------- راه‌اندازی ----------
window.speechSynthesis && window.speechSynthesis.getVoices();
render();
