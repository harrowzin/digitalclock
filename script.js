const time = document.getElementById("time");
const weekdayEl = document.getElementById("weekday");
const dateEl = document.getElementById("date");
const settingsBtn = document.getElementById("settings-btn");
const settingsModal = document.getElementById("settings-modal");
const closeBtn = document.querySelector(".close-btn");
const saveBtn = document.getElementById("save-btn");
const backgroundColorSelect = document.getElementById("background-color");
const fontColorSelect = document.getElementById("font-color");
const fontFamilySelect = document.getElementById("font-family");

// Carrega configurações salvas
function loadSettings() {
  const backgroundColor = localStorage.getItem('background-color') || 'transparent';
  const fontColor = localStorage.getItem('font-color') || '#9A6DD7';
  const fontFamily = localStorage.getItem('font-family') || "'Karla', sans-serif";

  document.body.style.backgroundColor = backgroundColor;

  [time, weekdayEl, dateEl].forEach(el => {
    el.style.color = fontColor;
    el.style.fontFamily = fontFamily;
  });

  settingsBtn.style.color = fontColor;
  settingsBtn.querySelector('i').style.color = fontColor;

  backgroundColorSelect.value = backgroundColor;
  fontColorSelect.value = fontColor;
  fontFamilySelect.value = fontFamily;
}

function saveSettings() {
  localStorage.setItem('background-color', backgroundColorSelect.value);
  localStorage.setItem('font-color', fontColorSelect.value);
  localStorage.setItem('font-family', fontFamilySelect.value);

  loadSettings();
  settingsModal.style.display = 'none';
}

settingsBtn.addEventListener('click', () => {
  settingsModal.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
  settingsModal.style.display = 'none';
});

saveBtn.addEventListener('click', saveSettings);

function doisDigitos(n) {
  return String(n).padStart(2, '0');
}

function capitalizeFirst(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatWeekdayBR(date) {
  // 'terça-feira' -> 'Terça-Feira'
  const raw = date.toLocaleDateString('pt-BR', { weekday: 'long' });
  if (raw.includes('-feira')) {
    const [prefix] = raw.split('-');
    return `${capitalizeFirst(prefix)}-Feira`;
  }
  return capitalizeFirst(raw); // sábado, domingo
}

function formatDateBR(date) {
  const day = date.toLocaleDateString('pt-BR', { day: '2-digit' });
  const month = date.toLocaleDateString('pt-BR', { month: 'long' }).toLowerCase();
  const year = date.getFullYear();
  return `${day} de ${month} de ${year}`;
}

function updateClock() {
  const now = new Date();

  const h = doisDigitos(now.getHours());
  const m = doisDigitos(now.getMinutes());
  const s = doisDigitos(now.getSeconds());
  time.textContent = `${h}:${m}:${s}`;

  weekdayEl.textContent = formatWeekdayBR(now);
  dateEl.textContent = formatDateBR(now);
}

setInterval(updateClock, 1000);
updateClock();

loadSettings();
