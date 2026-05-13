const ADMIN_USER = "Theodor";
const ADMIN_PASS = "Theodor0321";
const CUSTOM_KEY = "theodorsBildstod_customCards_v1";
const SETTINGS_KEY = "theodorsBildstod_settings_v1";

const categories = [
  { id: "food", name: "Mat & dryck", icon: "🧃" },
  { id: "hygiene", name: "Toalett & hygien", icon: "🧼" },
  { id: "feelings", name: "Känslor", icon: "😊" },
  { id: "help", name: "Hjälp", icon: "🙋" },
  { id: "play", name: "Lek", icon: "🧸" },
  { id: "rest", name: "Vila", icon: "🛏️" },
  { id: "pain", name: "Ont", icon: "🤕" },
  { id: "yesno", name: "Ja / Nej", icon: "✅" },
  { id: "family", name: "Familj", icon: "🏠" },
];

const defaultCards = [
  ["food", "Vatten", "Jag vill ha vatten", "💧"],
  ["food", "Juice", "Jag vill ha juice", "🧃"],
  ["food", "Mjölk", "Jag vill ha mjölk", "🥛"],
  ["food", "Macka", "Jag vill ha macka", "🥪"],
  ["food", "Banan", "Jag vill ha banan", "🍌"],
  ["food", "Yoghurt", "Jag vill ha yoghurt", "🥣"],
  ["food", "Mer", "Jag vill ha mer", "➕"],
  ["food", "Klar", "Jag är klar", "✅"],

  ["hygiene", "Toalett", "Jag behöver gå på toaletten", "🚽"],
  ["hygiene", "Blöja", "Jag behöver byta blöja", "🧷"],
  ["hygiene", "Tvätta händer", "Tvätta händerna", "🧼"],
  ["hygiene", "Torka händer", "Torka händerna", "🧻"],
  ["hygiene", "Borsta tänder", "Borsta tänderna", "🪥"],

  ["feelings", "Glad", "Jag är glad", "😊"],
  ["feelings", "Ledsen", "Jag är ledsen", "😢"],
  ["feelings", "Arg", "Jag är arg", "😠"],
  ["feelings", "Trött", "Jag är trött", "😴"],
  ["feelings", "Rädd", "Jag är rädd", "😟"],
  ["feelings", "Ifred", "Jag vill vara ifred", "🛑"],

  ["help", "Hjälp", "Jag behöver hjälp", "🙋"],
  ["help", "Kom hit", "Kom hit", "👋"],
  ["help", "Stopp", "Stopp", "✋"],
  ["help", "Vänta", "Vänta", "⏳"],
  ["help", "Förstår inte", "Jag förstår inte", "❓"],

  ["play", "Leka", "Jag vill leka", "🧸"],
  ["play", "iPad", "Jag vill ha iPad", "📱"],
  ["play", "Film", "Jag vill se film", "📺"],
  ["play", "Boll", "Jag vill ha boll", "⚽"],
  ["play", "Bil", "Jag vill leka med bil", "🚗"],
  ["play", "Gå ut", "Jag vill gå ut", "🌳"],

  ["rest", "Vila", "Jag vill vila", "🛋️"],
  ["rest", "Sova", "Jag vill sova", "🛏️"],
  ["rest", "Täcke", "Jag vill ha täcke", "🧺"],
  ["rest", "Lugn", "Jag vill ha lugn och ro", "🤫"],

  ["pain", "Ont", "Jag har ont", "🤕"],
  ["pain", "Mage", "Jag har ont i magen", "🧍"],
  ["pain", "Huvud", "Jag har ont i huvudet", "🤯"],
  ["pain", "Öra", "Jag har ont i örat", "👂"],
  ["pain", "Tand", "Jag har ont i tanden", "🦷"],
  ["pain", "Mår illa", "Jag mår illa", "🤢"],

  ["yesno", "Ja", "Ja", "✅"],
  ["yesno", "Nej", "Nej", "❌"],
  ["yesno", "Mer", "Mer", "➕"],
  ["yesno", "Slut", "Slut", "🛑"],
  ["yesno", "Igen", "Igen", "🔁"],
  ["yesno", "Inte nu", "Inte nu", "⏱️"],

  ["family", "Pappa", "Pappa", "👨"],
  ["family", "Mamma", "Mamma", "👩"],
  ["family", "Hem", "Jag vill hem", "🏠"],
  ["family", "Kram", "Jag vill ha kram", "🤗"],
].map(([category, text, phrase, emoji], i) => ({
  id: "default-" + i,
  category,
  text,
  phrase,
  emoji,
  image: ""
}));

let currentView = "home";
let currentCategory = null;
let sentence = [];
let editingId = null;

const main = document.getElementById("main");
const subtitle = document.getElementById("subtitle");
const sentenceWords = document.getElementById("sentenceWords");

let settings = loadSettings();

function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {
      directSpeak: true,
      extraLarge: false,
      animations: true
    };
  } catch {
    return { directSpeak: true, extraLarge: false, animations: true };
  }
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function loadCustomCards() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCustomCards(cards) {
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(cards));
}

function allCards() {
  return [...defaultCards, ...loadCustomCards()];
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("Den här webbläsaren stödjer inte talsyntes.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "sv-SE";
  utterance.rate = 0.8;
  utterance.pitch = 1;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const swedishVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("sv"));
  if (swedishVoice) utterance.voice = swedishVoice;

  window.speechSynthesis.speak(utterance);
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function updateSentence() {
  sentenceWords.textContent = sentence.length ? sentence.map(c => c.text).join(" + ") : "Välj bilder...";
}

function renderHome() {
  currentView = "home";
  currentCategory = null;
  subtitle.textContent = "Välj kategori";
  main.innerHTML = `<div class="grid"></div>`;
  const grid = main.querySelector(".grid");

  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "card category-card";
    btn.innerHTML = `<div class="emoji">${cat.icon}</div><div class="label">${cat.name}</div>`;
    btn.onclick = () => renderCategory(cat.id);
    grid.appendChild(btn);
  });
}

function renderCategory(categoryId) {
  currentView = "category";
  currentCategory = categoryId;
  const cat = categories.find(c => c.id === categoryId);
  subtitle.textContent = cat ? cat.name : "Kategori";

  main.innerHTML = `
    <button class="back-button" id="backBtn">⬅️ Tillbaka</button>
    <div class="grid"></div>
  `;

  document.getElementById("backBtn").onclick = renderHome;
  const grid = main.querySelector(".grid");
  const cards = allCards().filter(c => c.category === categoryId);

  cards.forEach(card => {
    const btn = document.createElement("button");
    btn.className = "card";
    btn.innerHTML = `
      ${card.image ? `<img src="${card.image}" alt="">` : `<div class="emoji">${card.emoji || "🔹"}</div>`}
      <div class="label">${escapeHtml(card.text)}</div>
    `;

    btn.onclick = () => {
      if (settings.animations) {
        btn.classList.add("tapped");
        setTimeout(() => btn.classList.remove("tapped"), 160);
      }

      if (settings.directSpeak) {
        speak(card.phrase);
      } else {
        sentence.push(card);
        updateSentence();
      }
    };
    grid.appendChild(btn);
  });
}

function renderSettingsLogin() {
  currentView = "settings";
  subtitle.textContent = "Inställningar";
  main.innerHTML = `
    <button class="back-button" id="backBtn">⬅️ Tillbaka</button>
    <section class="login-box">
      <h2>Inställningar</h2>
      <p class="notice">Barnlås: logga in för att ändra bilder och knappar.</p>
      <div class="form">
        <div class="form-grid">
          <label>Användare
            <input id="userInput" autocomplete="username" value="">
          </label>
          <label>Lösenord
            <input id="passInput" type="password" autocomplete="current-password">
          </label>
          <button id="loginBtn">Logga in</button>
        </div>
      </div>
    </section>
  `;

  document.getElementById("backBtn").onclick = () => {
    if (currentCategory) renderCategory(currentCategory);
    else renderHome();
  };

  document.getElementById("loginBtn").onclick = () => {
    const u = document.getElementById("userInput").value.trim();
    const p = document.getElementById("passInput").value;
    if (u === ADMIN_USER && p === ADMIN_PASS) renderAdmin();
    else alert("Fel användare eller lösenord.");
  };
}

function renderAdmin() {
  subtitle.textContent = "Admin";
  const options = categories.map(c => `<option value="${c.id}">${c.name}</option>`).join("");

  main.innerHTML = `
    <button class="back-button" id="backBtn">⬅️ Tillbaka</button>

    <section class="admin-panel">
      <h2>Inställningar</h2>
      <div class="admin-actions">
        <button id="testSoundBtn">🔊 Testa ljud</button>
        <button id="exportBtn">💾 Exportera backup</button>
      </div>
      <div class="form" style="margin-top:12px">
        <label>
          <input id="directSpeakInput" type="checkbox"> Tryck och prata direkt
        </label>
        <label>
          <input id="animationsInput" type="checkbox"> Enkel tryck-animation
        </label>
      </div>
    </section>

    <section class="form">
      <h2 id="formTitle">Lägg till egen bild</h2>
      <div class="form-grid">
        <label>Kategori
          <select id="categoryInput">${options}</select>
        </label>
        <label>Text på kortet
          <input id="textInput" placeholder="Ex: Juice">
        </label>
        <label>Vad appen ska säga
          <textarea id="phraseInput" placeholder="Ex: Jag vill ha juice"></textarea>
        </label>
        <label>Emoji om ingen bild används
          <input id="emojiInput" placeholder="Ex: 🧃">
        </label>
        <label>Ladda upp bild
          <input id="imageInput" type="file" accept="image/*">
        </label>
        <div id="preview" class="preview hidden"></div>
        <button id="saveCardBtn">Spara kort</button>
        <button id="cancelEditBtn" class="danger hidden">Avbryt ändring</button>
      </div>
    </section>

    <section class="custom-list">
      <h2>Egna kort</h2>
      <div id="customList"></div>
    </section>
  `;

  document.getElementById("backBtn").onclick = renderHome;
  document.getElementById("testSoundBtn").onclick = () => speak("Hej Theodor");

  const directSpeakInput = document.getElementById("directSpeakInput");
  const animationsInput = document.getElementById("animationsInput");
  directSpeakInput.checked = !!settings.directSpeak;
  animationsInput.checked = !!settings.animations;

  directSpeakInput.onchange = () => {
    settings.directSpeak = directSpeakInput.checked;
    saveSettings();
  };
  animationsInput.onchange = () => {
    settings.animations = animationsInput.checked;
    saveSettings();
  };

  document.getElementById("saveCardBtn").onclick = saveCardFromForm;
  document.getElementById("cancelEditBtn").onclick = resetForm;
  document.getElementById("exportBtn").onclick = exportBackup;
  document.getElementById("imageInput").onchange = previewImage;

  renderCustomList();
}

function getFormData(callback) {
  const file = document.getElementById("imageInput").files[0];
  const currentImage = document.getElementById("preview").dataset.image || "";

  const finish = image => callback({
    id: editingId || "custom-" + Date.now(),
    category: document.getElementById("categoryInput").value,
    text: document.getElementById("textInput").value.trim(),
    phrase: document.getElementById("phraseInput").value.trim(),
    emoji: document.getElementById("emojiInput").value.trim() || "🔹",
    image: image || currentImage || ""
  });

  if (!file) return finish(currentImage);

  const reader = new FileReader();
  reader.onload = e => finish(e.target.result);
  reader.readAsDataURL(file);
}

function saveCardFromForm() {
  getFormData(card => {
    if (!card.text || !card.phrase) {
      alert("Fyll i text och vad appen ska säga.");
      return;
    }

    const cards = loadCustomCards();
    const index = cards.findIndex(c => c.id === card.id);
    if (index >= 0) cards[index] = card;
    else cards.push(card);

    saveCustomCards(cards);
    resetForm();
    renderCustomList();
    alert("Kortet är sparat.");
  });
}

function renderCustomList() {
  const list = document.getElementById("customList");
  const cards = loadCustomCards();

  if (!cards.length) {
    list.innerHTML = `<p class="notice">Inga egna kort än. Lägg till juice, favoritmat, leksaker eller bilder hemifrån.</p>`;
    return;
  }

  list.innerHTML = "";
  cards.forEach(card => {
    const cat = categories.find(c => c.id === card.category)?.name || card.category;
    const row = document.createElement("div");
    row.className = "item-row";
    row.innerHTML = `
      <div class="item-thumb">${card.image ? `<img src="${card.image}" alt="">` : escapeHtml(card.emoji || "🔹")}</div>
      <div>
        <div class="item-title">${escapeHtml(card.text)}</div>
        <div class="item-meta">${escapeHtml(cat)} • Säger: ${escapeHtml(card.phrase)}</div>
        <div class="row-buttons">
          <button data-action="speak">🔊 Testa</button>
          <button data-action="edit">✏️ Ändra</button>
          <button data-action="delete" class="danger">🗑️ Ta bort</button>
        </div>
      </div>
    `;
    row.querySelector('[data-action="speak"]').onclick = () => speak(card.phrase);
    row.querySelector('[data-action="edit"]').onclick = () => editCard(card.id);
    row.querySelector('[data-action="delete"]').onclick = () => deleteCard(card.id);
    list.appendChild(row);
  });
}

function editCard(id) {
  const card = loadCustomCards().find(c => c.id === id);
  if (!card) return;

  editingId = id;
  document.getElementById("formTitle").textContent = "Ändra kort";
  document.getElementById("categoryInput").value = card.category;
  document.getElementById("textInput").value = card.text;
  document.getElementById("phraseInput").value = card.phrase;
  document.getElementById("emojiInput").value = card.emoji || "";
  document.getElementById("cancelEditBtn").classList.remove("hidden");
  document.getElementById("saveCardBtn").textContent = "Spara ändring";

  const preview = document.getElementById("preview");
  preview.dataset.image = card.image || "";
  if (card.image) {
    preview.classList.remove("hidden");
    preview.innerHTML = `<img src="${card.image}" alt=""><div>Nuvarande bild</div>`;
  } else {
    preview.classList.add("hidden");
    preview.innerHTML = "";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteCard(id) {
  if (!confirm("Ta bort detta kort?")) return;
  const cards = loadCustomCards().filter(c => c.id !== id);
  saveCustomCards(cards);
  renderCustomList();
}

function resetForm() {
  editingId = null;
  document.getElementById("formTitle").textContent = "Lägg till egen bild";
  document.getElementById("categoryInput").value = categories[0].id;
  document.getElementById("textInput").value = "";
  document.getElementById("phraseInput").value = "";
  document.getElementById("emojiInput").value = "";
  document.getElementById("imageInput").value = "";
  document.getElementById("preview").classList.add("hidden");
  document.getElementById("preview").innerHTML = "";
  document.getElementById("preview").dataset.image = "";
  document.getElementById("cancelEditBtn").classList.add("hidden");
  document.getElementById("saveCardBtn").textContent = "Spara kort";
}

function previewImage() {
  const file = document.getElementById("imageInput").files[0];
  const preview = document.getElementById("preview");
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    preview.dataset.image = e.target.result;
    preview.classList.remove("hidden");
    preview.innerHTML = `<img src="${e.target.result}" alt=""><div>Bild vald</div>`;
  };
  reader.readAsDataURL(file);
}

function exportBackup() {
  const data = {
    customCards: loadCustomCards(),
    settings
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "theodors-bildstod-backup.json";
  a.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, s => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[s]));
}

document.getElementById("homeBtn").onclick = renderHome;
document.getElementById("settingsBtn").onclick = renderSettingsLogin;
document.getElementById("clearSentenceBtn").onclick = () => {
  sentence = [];
  updateSentence();
};
document.getElementById("speakSentenceBtn").onclick = () => {
  if (!sentence.length) return speak("Välj bilder");
  speak(sentence.map(c => c.phrase).join(". "));
};

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(console.error);
  });
}

renderHome();
updateSentence();
