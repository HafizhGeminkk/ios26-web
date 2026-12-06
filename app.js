const $ = selector => document.querySelector(selector);
const device = $('#device');
const app = $('#app');
const content = $('#app-content');
const overlay = $('#overlay');
const overlayContent = $('#overlay-content');

const glyphs = {
  lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  weather: '<path d="M9 4v2M4.8 5.8l1.4 1.4M3 10h2m8-2 1.4-1.4M7 12a3.2 3.2 0 0 1 5-3m-3 11a3.25 3.25 0 0 1-.3-6.49 4.6 4.6 0 0 1 8.7-1.5A4 4 0 1 1 18 20Z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m-12 4h2m4 0h2m-8 3h2"/>',
  photos: '<g stroke="none"><ellipse cx="12" cy="6.4" rx="3.3" ry="5.1" fill="#ff9e39"/><ellipse cx="12" cy="6.4" rx="3.3" ry="5.1" fill="#ffcf36" transform="rotate(45 12 12)"/><ellipse cx="12" cy="6.4" rx="3.3" ry="5.1" fill="#7dc347" transform="rotate(90 12 12)"/><ellipse cx="12" cy="6.4" rx="3.3" ry="5.1" fill="#2cbda9" transform="rotate(135 12 12)"/><ellipse cx="12" cy="6.4" rx="3.3" ry="5.1" fill="#4ea0f2" transform="rotate(180 12 12)"/><ellipse cx="12" cy="6.4" rx="3.3" ry="5.1" fill="#8569e9" transform="rotate(225 12 12)"/><ellipse cx="12" cy="6.4" rx="3.3" ry="5.1" fill="#ef6ab9" transform="rotate(270 12 12)"/><ellipse cx="12" cy="6.4" rx="3.3" ry="5.1" fill="#ee5969" transform="rotate(315 12 12)"/></g><circle cx="12" cy="12" r="2.2" fill="white" stroke="none"/>',
  camera: '<path d="M4 6.5h4l1.5-2h5l1.5 2h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  notes: '<path d="M5 3.5h14a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Z" fill="#fffaf0" stroke="none"/><path d="M3.5 8.3V5A1.5 1.5 0 0 1 5 3.5h14A1.5 1.5 0 0 1 20.5 5v3.3Z" fill="#f9b723" stroke="none"/><path d="M7 12h10M7 15h10M7 18h7" stroke="#8b8277" stroke-width="1"/>',
  clock: '<circle cx="12" cy="12" r="9" fill="white" stroke="none"/><path d="M12 6.5v5.8l3.5 2" stroke="#202231"/><path d="M12 12.2 8.5 16" stroke="#f78f3b" stroke-width="1.3"/>',
  calculator: '<rect x="4.5" y="2.5" width="15" height="19" rx="3"/><path d="M8 7h8m-8 5h1m6 0h1m-8 4h1m6 0h1m-8 3h1m6 0h1" stroke="#ffbb70"/>',
  settings: '<path d="M9.4 3h5.2l.5 2.1 1.2.7 2.1-.6 2.6 4.5-1.5 1.5v1.6l1.5 1.5-2.6 4.5-2.1-.6-1.2.7-.5 2.1H9.4l-.5-2.1-1.2-.7-2.1.6L3 14.3l1.5-1.5v-1.6L3 9.7l2.6-4.5 2.1.6 1.2-.7Z"/><circle cx="12" cy="12" r="3"/>',
  phone: '<path d="M6 3.7c.7-.6 1.6-.4 2.1.3l2 3.2c.4.6.3 1.4-.3 1.9l-1.6 1.3a14.8 14.8 0 0 0 5.5 5.5l1.3-1.6c.5-.6 1.3-.7 1.9-.3l3.2 2c.7.5.9 1.4.3 2.1-1.4 2.2-3.9 2.9-6.1 2.1A17.5 17.5 0 0 1 3.9 9.8c-.8-2.2-.1-4.7 2.1-6.1Z" fill="currentColor" stroke="none"/>',
  safari: '<circle cx="12" cy="12" r="9.8" stroke="white"/><path d="m15.8 8.2-2.3 5.3-5.3 2.3 2.3-5.3Z" fill="white" stroke="white"/><path d="m15.8 8.2-2.3 5.3-3-3Z" fill="#ff5262" stroke="#ff5262"/>',
  messages: '<path d="M12 4c5.1 0 9 3.25 9 7.3s-3.9 7.3-9 7.3c-1 0-2-.12-2.8-.33L5 21l.5-4.1C3.9 15.6 3 13.6 3 11.3 3 7.25 6.9 4 12 4Z" fill="currentColor" stroke="none"/>',
  music: '<path d="M9 17V5l11-2v12M9 8l11-2"/><ellipse cx="6.5" cy="17.7" rx="2.6" ry="1.9" fill="currentColor"/><ellipse cx="17.5" cy="15.7" rx="2.6" ry="1.9" fill="currentColor"/>',
  stopwatch: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 6V3m-2 0h4m3.7 4.6L19 6.3m-7 4v3.8l2.1 1.2"/>',
  airplane: '<path d="M2.8 13.4 10 10V5.2c0-2.9 4-2.9 4 0V10l7.2 3.4v2.2l-7.2-1.2v3.2l2 1.7v1.2l-4-1-4 1v-1.2l2-1.7v-3.2l-7.2 1.2Z" fill="currentColor" stroke="none"/>',
  wifi: '<path d="M3 8.8a14 14 0 0 1 18 0M6.1 12a9 9 0 0 1 11.8 0m-8.8 3.1a4.4 4.4 0 0 1 5.8 0"/><circle cx="12" cy="18.1" r="1" fill="currentColor" stroke="none"/>',
  bluetooth: '<path d="m6 7 11 10-5 4V3l5 4L6 17"/>',
  signal: '<path d="M5 19v-3m4.6 3v-6m4.7 6V9m4.7 10V5" stroke-width="2.6"/>',
  moon: '<path d="M20.5 14.3a8.8 8.8 0 0 1-10.8-10.8 8.8 8.8 0 1 0 10.8 10.8Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m16.2-6.7-1.4 1.4M6.7 17.3l-1.4 1.4m13.4 0-1.4-1.4M6.7 6.7 5.3 5.3"/>',
  volume: '<path d="M3.5 9h4l4.5-4v14l-4.5-4h-4zM15 9a4.3 4.3 0 0 1 0 6m2.5-8.5a7.8 7.8 0 0 1 0 11"/>',
  play: '<path d="m8 4 12 8-12 8Z" fill="currentColor" stroke="none"/>',
  mail: '<rect x="2.5" y="5" width="19" height="14" rx="3" fill="currentColor" stroke="none"/><path d="m3.5 7.5 8.5 6 8.5-6" stroke="#2f8cf0" stroke-width="1.5"/>',
  maps: '<path d="M12 21s6.5-6.2 6.5-11A6.5 6.5 0 0 0 5.5 10c0 4.8 6.5 11 6.5 11Z" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r="2.4" fill="#3fbf6a" stroke="none"/>',
  facetime: '<rect x="2.5" y="6.5" width="13" height="11" rx="3" fill="currentColor" stroke="none"/><path d="m16.5 10.5 5-3v9l-5-3Z" fill="currentColor" stroke="none"/>',
  reminders: '<circle cx="6" cy="6.5" r="1.8" fill="#ff5a4f" stroke="none"/><circle cx="6" cy="12" r="1.8" fill="#ff9f0a" stroke="none"/><circle cx="6" cy="17.5" r="1.8" fill="#2f8cf0" stroke="none"/><path d="M10.5 6.5h9m-9 5.5h9m-9 5.5h9" stroke="#9aa0ad"/>',
  appstore: '<path d="M12 4 6 15m6-11 6 11M4 15h16M8.5 18.5l-1 2m8-2 1 2" stroke-width="2.2"/>',
  tv: '<rect x="2.5" y="5" width="19" height="12.5" rx="2.5"/><path d="M8 21h8"/>',
  health: '<path d="M12 20.500S3.5 15 3.5 9.2a4.4 4.4 0 0 1 8.500-1.7 4.4 4.4 0 0 1 8.5 1.700c0 5.800-8.5 11.300-8.5 11.3Z" fill="#ff3b5c" stroke="none"/>',
  wallet: '<rect x="3" y="5" width="18" height="15" rx="3" fill="#1c1c22" stroke="none"/><path d="M3 9h18" stroke="#ff9f0a" stroke-width="2"/><path d="M3 12h18" stroke="#34c759" stroke-width="2"/><path d="M3 15h18" stroke="#2f8cf0" stroke-width="2"/>',
  files: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h4l2 2.5h7A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" fill="currentColor" stroke="none"/>',
  podcasts: '<circle cx="12" cy="10" r="2.2" fill="currentColor" stroke="none"/><path d="M12 14v6M7.5 14.5a6 6 0 1 1 9 0M5 17a9.5 9.5 0 1 1 14 0"/>',
  news: '<path d="M5 4h6l8 16h-6Z" fill="currentColor" stroke="none"/><path d="M5 4v16h3V10Zm14 16V4h-3v10Z" fill="currentColor" stroke="none"/>',
  books: '<path d="M12 6.500C10 5 7 4.5 3.5 5v13c3.500-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.500-1.500V5C17 4.5 14 5 12 6.5Zm0 0v13" fill="none"/>',
  torch: '<path d="M8 3h8v3.5l-2 3V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V9.5l-2-3Z" fill="currentColor" stroke="none"/>',
  bell: '<path d="M5 16h14l-1.8-2.4V10a5.2 5.2 0 1 0-10.4 0v3.6ZM10 19a2 2 0 0 0 4 0"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + glyphs[name] + '</svg>';
const apps = {
  weather: ['Cuaca', '#66beff', '#356ddd'],
  calendar: ['Kalender', '#fcfdff', '#dbe3f5', '#c52f55'],
  photos: ['Foto', '#fff', '#e0e4f3'],
  camera: ['Kamera', '#eef0f7', '#8e9ab1', '#202a3d'],
  notes: ['Catatan', '#fff5bd', '#efc660'],
  clock: ['Jam', '#3c4354', '#191b23'],
  calculator: ['Kalkulator', '#555366', '#212331'],
  settings: ['Pengaturan', '#aebbd4', '#64738c'],
  stopwatch: ['Stopwatch', '#8a7aff', '#4d4ac9'],
  phone: ['Telepon', '#59df81', '#16a95a'],
  safari: ['Safari', '#8dddf8', '#208bd6'],
  messages: ['Pesan', '#64e48e', '#1ab45a'],
  music: ['Musik', '#ff829c', '#e83263'],
  mail: ['Mail', '#5fc0ff', '#1f7af0'],
  maps: ['Peta', '#f4f7ee', '#cfe6c8', '#ff4d5a'],
  facetime: ['FaceTime', '#6ee58a', '#1fb455'],
  reminders: ['Pengingat', '#ffffff', '#e6e8f2'],
  appstore: ['App Store', '#57b8ff', '#1a6cf2'],
  tv: ['TV', '#3b3d49', '#111218'],
  health: ['Kesehatan', '#ffffff', '#f0e9ef'],
  wallet: ['Dompet', '#4b4e5c', '#16171d'],
  files: ['File', '#ffffff', '#e4ecfb', '#2f8cf0'],
  podcasts: ['Podcast', '#c77bff', '#8a35e0'],
  news: ['Berita', '#ffffff', '#f1e6ea', '#ff3052'],
  books: ['Buku', '#ffb340', '#f17a12']
};
const appButton = (name, label = true) => {
  const [title, top, bottom, ink = 'white'] = apps[name];
  return '<button class="app-button" data-app="' + name + '" aria-label="' + title + '"><span class="app-icon" style="--tile:linear-gradient(155deg,' + top + ',' + bottom + ');--ink:' + ink + '">' + icon(name) + '</span>' + (label ? '<span>' + title + '</span>' : '') + '</button>';
};

$('#primary-apps').innerHTML = ['facetime', 'calendar', 'photos', 'camera', 'mail', 'notes', 'reminders', 'clock', 'news', 'tv', 'podcasts', 'appstore', 'maps', 'health', 'wallet', 'settings'].map(name => appButton(name)).join('');
$('#secondary-apps').innerHTML = ['weather', 'calculator', 'stopwatch', 'files', 'books', 'music', 'notes', 'settings'].map(name => appButton(name)).join('');
$('#dock').innerHTML = ['phone', 'safari', 'messages', 'music'].map(name => appButton(name, false)).join('');
$('#search-trigger').insertAdjacentHTML('afterbegin', icon('search'));
$('#unlock').insertAdjacentHTML('afterbegin', icon('up'));
$('#app-back').innerHTML = icon('back');
$('#lock-torch').innerHTML = icon('torch');
$('#lock-cam').innerHTML = icon('camera');
$('#note-icon-1').innerHTML = icon('messages');
$('#note-icon-2').innerHTML = icon('calendar');
$('#weather-glyph').innerHTML = icon('weather');
$('#status-icons').innerHTML = '<svg viewBox="0 0 67 17" fill="none" aria-hidden="true"><path d="M1 14V12m4 2V9m4 5V6m4 8V3" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M20 6a10 10 0 0 1 14 0m-11.5 3a6.4 6.4 0 0 1 9 0m-6.5 2.7a2.9 2.9 0 0 1 4 0" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/><circle cx="27" cy="14" r="1" fill="currentColor"/><rect x="41" y="3.5" width="22" height="10" rx="2.7" stroke="currentColor" opacity=".7"/><rect x="43" y="5.5" width="17.5" height="6" rx="1.4" fill="currentColor"/><path d="M65 7v3" stroke="currentColor" stroke-linecap="round" opacity=".65"/></svg>';

const load = key => {
  try { return localStorage.getItem('ios26-web-' + key); } catch { return null; }
};
const save = (key, value) => {
  try { localStorage.setItem('ios26-web-' + key, value); return true; } catch { return false; }
};
device.dataset.wallpaper = load('wallpaper') || 'aurora';
device.dataset.dark = load('dark') || 'false';
device.dataset.view = 'lock';

let page = 0;
let activeApp = '';
let activeOverlay = '';
let closeTimer;
let cleanupApp = () => {};
const toggles = { airplane: false, wifi: true, bluetooth: true, signal: true, moon: false };
const levels = { sun: 90, volume: 55 };
const dateText = date => date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
const timeText = date => String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');

function updateTime() {
  const date = new Date();
  document.querySelectorAll('[data-time]').forEach(el => { el.textContent = timeText(date); });
  document.querySelectorAll('[data-date]').forEach(el => { el.textContent = dateText(date); });
  $('#lock-time').textContent = date.getHours() + ':' + String(date.getMinutes()).padStart(2, '0');
  $('#lock-date').textContent = date.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
  $('#weekday').textContent = date.toLocaleDateString('id-ID', { weekday: 'long' }).toUpperCase();
  $('#day').textContent = date.getDate();
  $('#month').textContent = date.toLocaleDateString('id-ID', { month: 'long' });
}
updateTime();
setInterval(updateTime, 1000);

function unlock() {
  if (device.dataset.view !== 'lock') return;
  $('#lock').hidden = true;
  $('#home').hidden = false;
  device.dataset.view = 'home';
}

function setPage(next) {
  if (next === page || next < 0 || next > 1) return;
  device.style.setProperty('--page-shift', next > page ? '28px' : '-28px');
  page = next;
  document.querySelectorAll('.page').forEach((el, index) => { el.hidden = index !== page; });
  document.querySelectorAll('[data-page]').forEach((el, index) => {
    el.classList.toggle('active', index === page);
    if (index === page) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
}

function hideOverlay() {
  activeOverlay = '';
  overlay.hidden = true;
  device.dataset.overlay = 'false';
}

function showOverlay(name) {
  if (activeOverlay === name) { hideOverlay(); return; }
  activeOverlay = name;
  overlay.hidden = false;
  device.dataset.overlay = 'true';
  const titles = { control: 'Pusat Kontrol', notifications: 'Notifikasi', search: 'Cari Aplikasi' };
  $('#overlay-title').textContent = titles[name];
  overlay.setAttribute('aria-label', titles[name]);
  if (name === 'control') {
    const toggle = (id, label) => '<button class="toggle" data-toggle="' + id + '" aria-pressed="' + toggles[id] + '">' + icon(id) + label + '</button>';
    const slider = (id, label) => '<label class="level glass"><span>' + icon(id) + label + '</span><input type="range" min="0" max="100" value="' + levels[id] + '" data-level="' + id + '"></label>';
    overlayContent.innerHTML = '<div class="control-grid"><div class="control-group glass">' +
      toggle('airplane', 'Pesawat') + toggle('wifi', 'Wi-Fi') + toggle('bluetooth', 'Bluetooth') + toggle('signal', 'Seluler') +
      '</div><div class="media glass">' + icon('music') + '<strong>Tidak diputar</strong><button data-app="music" aria-label="Buka Musik">' + icon('play') + '</button></div>' +
      slider('sun', 'Kecerahan') + slider('volume', 'Volume') +
      '<button class="focus glass" data-toggle="moon" aria-pressed="' + toggles.moon + '">' + icon('moon') + 'Fokus</button>' +
      '<button class="utility glass" data-app="calculator" aria-label="Kalkulator">' + icon('calculator') + '</button>' +
      '<button class="utility glass" data-app="camera" aria-label="Kamera">' + icon('camera') + '</button></div>';
  } else if (name === 'notifications') {
    overlayContent.innerHTML = '<div class="overlay-note glass">' + icon('bell') + '<p><strong>Tidak ada notifikasi baru</strong></p><p>Notifikasi perangkat asli tidak ditampilkan di simulator web ini.</p></div>';
  } else {
    overlayContent.innerHTML = '<div class="search"><input id="search-input" type="search" autocomplete="off" placeholder="Cari aplikasi…" aria-label="Cari aplikasi"><div class="search-results"></div></div>';
    const input = $('#search-input');
    const results = $('.search-results');
    const filter = () => {
      const found = Object.keys(apps).filter(id => apps[id][0].toLowerCase().includes(input.value.trim().toLowerCase()));
      results.innerHTML = found.length ? found.map(id => appButton(id)).join('') : '<p>Tidak ditemukan.</p>';
    };
    input.addEventListener('input', filter);
    filter();
    input.focus();
  }
}

function openApp(name, source) {
  if (!apps[name]) return;
  const origin = source.getBoundingClientRect();
  const frame = device.getBoundingClientRect();
  hideOverlay();
  unlock();
  cleanupApp();
  clearTimeout(closeTimer);
  app.classList.remove('closing');
  app.style.setProperty('--app-origin', (origin.left - frame.left + origin.width / 2) + 'px ' + (origin.top - frame.top + origin.height / 2) + 'px');
  activeApp = name;
  device.dataset.view = 'app';
  device.dataset.app = name;
  app.classList.toggle('calc', name === 'calculator');
  $('#app-label').textContent = apps[name][0];
  app.setAttribute('aria-label', apps[name][0]);
  app.hidden = false;
  content.scrollTop = 0;
  cleanupApp = (renderApp(name) || (() => {}));
}

function closeApp() {
  if (!activeApp) return;
  activeApp = '';
  cleanupApp();
  cleanupApp = () => {};
  app.classList.add('closing');
  device.dataset.view = 'home';
  delete device.dataset.app;
  closeTimer = setTimeout(() => { app.hidden = true; }, 200);
}

function homeAction() {
  if (activeOverlay) hideOverlay();
  else if (activeApp) closeApp();
  else unlock();
}

function renderApp(name) {
  switch (name) {
    case 'calculator': return calculator();
    case 'clock':
    case 'stopwatch': return clock(name === 'stopwatch');
    case 'notes': {
      content.innerHTML = '<h1>Catatan</h1><p id="note-status">Catatan disimpan di perangkat ini.</p><textarea class="note" aria-label="Isi catatan" placeholder="Tulis sesuatu…"></textarea>';
      const note = $('.note');
      note.value = load('note') || '';
      note.addEventListener('input', () => {
        $('#note-status').textContent = save('note', note.value) ? 'Catatan disimpan di perangkat ini.' : 'Catatan tidak dapat disimpan di browser ini.';
      });
      break;
    }
    case 'weather':
      content.innerHTML = '<h1>Cuaca</h1><div class="card weather-card"><h2>Jakarta</h2><strong>29°</strong><p>Cerah berawan · T:31° R:24°</p></div><div class="card"><h2>Prakiraan per jam</h2><div class="forecast">' +
        ['Kini', '14.00', '15.00', '16.00', '17.00'].map((hour, i) => '<div>' + hour + icon(i === 1 ? 'sun' : 'weather') + (i === 4 ? 28 : i === 1 ? 31 : 29) + '°</div>').join('') +
        '</div></div><p>Data contoh, bukan cuaca langsung.</p>';
      break;
    case 'calendar': {
      const now = new Date();
      content.innerHTML = '<h1>Kalender</h1><div class="card"><h2>Hari ini</h2><p>' + dateText(now) + ' ' + now.getFullYear() + '</p></div><div class="card"><p>Tidak ada acara.</p></div>';
      break;
    }
    case 'photos': return photos();
    case 'settings': return settings();
    case 'camera': return camera();
    default: {
      const messages = {
        phone: 'Panggilan perangkat tidak tersedia di simulator web.',
        messages: 'Tidak ada pesan. Simulator web ini tidak mengirim SMS.',
        safari: 'Kamu sudah membuka simulator ini di browser.',
        music: 'Tidak ada media yang diputar.'
      };
      content.innerHTML = '<h1>' + apps[name][0] + '</h1><div class="card"><p>' + messages[name] + '</p></div>';
    }
  }
}

function calculator() {
  const keys = ['AC', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '='];
  const operators = ['÷', '×', '−', '+'];
  content.innerHTML = '<div class="calculator"><output class="calc-output" aria-live="polite">0</output><div class="calc-grid">' +
    keys.map(key => '<button data-key="' + key + '" class="' + (operators.includes(key) || key === '=' ? 'operator' : keys.indexOf(key) < 3 ? 'function' : key === '0' ? 'wide' : '') + '">' + key + '</button>').join('') + '</div></div>';
  const box = $('.calculator');
  const output = $('.calc-output');
  let current = '0';
  let previous = null;
  let operation = null;
  let waiting = false;
  const tidy = number => Number.isFinite(number) ? String(Number(number.toPrecision(12))) : 'Galat';
  function solve() {
    const right = Number(current);
    current = tidy(operation === '+' ? previous + right : operation === '−' ? previous - right : operation === '×' ? previous * right : previous / right);
  }
  box.addEventListener('click', event => {
    const key = event.target.dataset.key;
    if (!key) return;
    if (key === 'AC' || current === 'Galat') {
      current = '0';
      previous = operation = null;
      waiting = false;
    }
    if (key === '±' || key === '%') {
      if (waiting) current = '0';
      waiting = false;
      current = tidy(Number(current) * (key === '±' ? -1 : .01));
    } else if (operators.includes(key)) {
      if (operation && !waiting) solve();
      if (current !== 'Galat') {
        previous = Number(current);
        operation = key;
        waiting = true;
      }
    } else if (key === '=') {
      if (operation) solve();
      previous = operation = null;
      waiting = true;
    } else if (/^[.\d]$/.test(key)) {
      if (waiting) current = '0';
      waiting = false;
      if (key === '.' && !current.includes('.') && !current.includes('e')) current += '.';
      if (key !== '.' && current.length < 13) current = current === '0' || current.includes('e') ? key : current + key;
    }
    output.value = current;
    box.querySelectorAll('.operator').forEach(button => button.classList.toggle('selected', operation === button.dataset.key));
  });
}

let stopwatchStart = null;
let stopwatchTotal = 0;

function clock(startOnStopwatch) {
  content.innerHTML = '<h1>' + (startOnStopwatch ? 'Stopwatch' : 'Jam') + '</h1><div class="app-actions"><button class="chip" id="display-clock">Jam</button><button class="chip" id="display-stopwatch">Stopwatch</button></div><output class="timer-time"></output><p class="timer-date"></p><div class="app-actions" id="stopwatch-actions"><button class="chip" id="stopwatch-reset">Atur ulang</button><button class="chip primary" id="stopwatch-start">Mulai</button></div>';
  let mode = startOnStopwatch;
  const update = () => {
    const now = new Date();
    if (mode) {
      const elapsed = stopwatchTotal + (stopwatchStart === null ? 0 : performance.now() - stopwatchStart);
      const two = value => String(Math.floor(value)).padStart(2, '0');
      $('.timer-time').value = two(elapsed / 60000) + ':' + two(elapsed / 1000 % 60) + '.' + two(elapsed / 10 % 100);
    } else {
      $('.timer-time').value = timeText(now);
      $('.timer-date').textContent = dateText(now);
    }
  };
  const switchMode = next => {
    mode = next;
    $('#display-clock').classList.toggle('primary', !mode);
    $('#display-stopwatch').classList.toggle('primary', mode);
    $('#display-clock').setAttribute('aria-pressed', String(!mode));
    $('#display-stopwatch').setAttribute('aria-pressed', String(mode));
    $('.timer-date').hidden = mode;
    $('#stopwatch-actions').hidden = !mode;
    $('#stopwatch-start').textContent = stopwatchStart === null ? 'Mulai' : 'Berhenti';
    update();
  };
  $('#display-clock').onclick = () => switchMode(false);
  $('#display-stopwatch').onclick = () => switchMode(true);
  $('#stopwatch-reset').onclick = () => {
    stopwatchTotal = 0;
    stopwatchStart = null;
    switchMode(true);
  };
  $('#stopwatch-start').onclick = () => {
    if (stopwatchStart === null) stopwatchStart = performance.now();
    else {
      stopwatchTotal += performance.now() - stopwatchStart;
      stopwatchStart = null;
    }
    switchMode(true);
  };
  switchMode(mode);
  const timer = setInterval(update, 31);
  return () => clearInterval(timer);
}

function photos() {
  const gradients = [
    'radial-gradient(circle at 72% 26%,#fbe8cc 0 8%,transparent 8.5%),linear-gradient(143deg,#243361,#986eb3 57%,#e3a28c)',
    'radial-gradient(ellipse at 80% 20%,#d7fff2,transparent 54%),linear-gradient(145deg,#1b4563,#64aea7)',
    'linear-gradient(25deg,#6f426c 15%,#cc8094 41%,#fccba4)',
    'radial-gradient(ellipse at 64% 17%,#f7b1c5 0 17%,transparent 17.5%),linear-gradient(35deg,#25304e,#808cca)',
    'radial-gradient(circle at 26% 32%,#ffe0aa,transparent 40%),linear-gradient(126deg,#c77870,#674a89)'
  ];
  content.innerHTML = '<h1>Foto</h1><p>Album demo · 5 gambar</p><div class="photos">' + gradients.map((gradient, index) => '<button class="photo" style="--photo:' + gradient + '" aria-label="Perbesar foto ' + (index + 1) + '" aria-pressed="false"></button>').join('') + '</div>';
  content.querySelectorAll('.photo').forEach(photo => {
    photo.onclick = () => photo.setAttribute('aria-pressed', String(photo.classList.toggle('large')));
  });
}

function settings() {
  const wallpapers = {
    aurora: ['Aurora', 'url(./wallpaper.svg)'],
    dawn: ['Fajar', 'linear-gradient(155deg,#2b214a,#94618b,#ffd2a8)'],
    lagoon: ['Laguna', 'linear-gradient(155deg,#101b35,#268391,#9cdcc2)']
  };
  content.innerHTML = '<h1>Pengaturan</h1><div class="card setting"><span>Mode gelap</span><button class="switch" aria-label="Mode gelap" aria-pressed="' + device.dataset.dark + '"></button></div><div class="card"><h2>Wallpaper</h2><div class="swatches">' +
    Object.entries(wallpapers).map(([id, [title, preview]]) => '<button class="swatch" data-paper="' + id + '" style="--swatch:' + preview + '" aria-pressed="' + (device.dataset.wallpaper === id) + '">' + title + '</button>').join('') +
    '</div></div><div class="card"><h2>Tentang</h2><p>iOS 26 Web adalah simulasi tampilan, bukan pembaruan sistem iPhone.</p></div>';
  $('.switch').onclick = event => {
    device.dataset.dark = String(device.dataset.dark !== 'true');
    event.currentTarget.setAttribute('aria-pressed', device.dataset.dark);
    save('dark', device.dataset.dark);
  };
  content.querySelectorAll('.swatch').forEach(button => {
    button.onclick = () => {
      device.dataset.wallpaper = button.dataset.paper;
      save('wallpaper', button.dataset.paper);
      content.querySelectorAll('.swatch').forEach(swatch => swatch.setAttribute('aria-pressed', String(swatch === button)));
    };
  });
}

function camera() {
  content.innerHTML = '<h1>Kamera</h1><div class="camera-preview"><p id="camera-message" role="status">Izinkan akses untuk melihat pratinjau kamera.</p><video playsinline muted autoplay hidden></video></div><div class="app-actions"><button class="chip primary" id="camera-start">Aktifkan kamera</button></div>';
  const button = $('#camera-start');
  const message = $('#camera-message');
  const video = $('.camera-preview video');
  let stream;
  let closed = false;
  const stop = media => media.getTracks().forEach(track => track.stop());
  button.onclick = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      message.textContent = 'Kamera tidak tersedia. Buka lewat HTTPS di browser yang mendukung kamera.';
      return;
    }
    button.disabled = true;
    message.textContent = 'Menunggu izin kamera…';
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
      if (closed) { stop(stream); return; }
      video.srcObject = stream;
      await video.play();
      if (closed) return;
      video.hidden = false;
      message.hidden = true;
      button.hidden = true;
    } catch {
      if (stream) { stop(stream); stream = null; }
      video.srcObject = null;
      if (closed) return;
      message.textContent = 'Kamera tidak dapat dibuka. Periksa perangkat dan izin kamera di browser.';
      button.disabled = false;
    }
  };
  return () => {
    closed = true;
    if (stream) stop(stream);
    video.srcObject = null;
  };
}

let gesture;
let ignoreClickUntil = 0;
device.addEventListener('pointerdown', event => {
  if (event.isPrimary) ignoreClickUntil = 0;
  if (!event.isPrimary || event.button !== 0 || event.target.closest('input, textarea, video')) return;
  const rect = device.getBoundingClientRect();
  const top = event.clientY - rect.top;
  const fromIndicator = event.target.closest('#home-indicator') || (rect.bottom - event.clientY < 34 && !event.target.closest('button'));
  gesture = {
    pointer: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    fromIndicator,
    edge: top < $('.status').offsetHeight ? (event.clientX - rect.left > rect.width / 2 ? 'control' : 'notifications') : null
  };
});
window.addEventListener('pointercancel', event => {
  if (gesture?.pointer === event.pointerId) gesture = null;
});
window.addEventListener('pointerup', event => {
  if (gesture?.pointer !== event.pointerId) return;
  const { x, y, edge, fromIndicator } = gesture;
  gesture = null;
  const dx = event.clientX - x;
  const dy = event.clientY - y;
  const vertical = Math.abs(dy) > Math.abs(dx) * 1.2;
  let action;
  if (edge && vertical && dy > 46) action = () => showOverlay(edge);
  else if (vertical && dy < -45 && (fromIndicator || (!activeOverlay && device.dataset.view === 'lock'))) action = homeAction;
  else if (device.dataset.view === 'home' && !activeOverlay && Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.2)) action = () => setPage(page + (dx < 0 ? 1 : -1));
  if (action) {
    ignoreClickUntil = performance.now() + 350;
    action();
  }
});
device.addEventListener('click', event => {
  if (event.detail && performance.now() < ignoreClickUntil) {
    event.preventDefault();
    event.stopImmediatePropagation();
    return;
  }
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.app) openApp(button.dataset.app, button);
  else if (button.dataset.page) setPage(Number(button.dataset.page));
  else if (button.dataset.toggle) {
    const id = button.dataset.toggle;
    toggles[id] = !toggles[id];
    button.setAttribute('aria-pressed', String(toggles[id]));
  } else if (button.id === 'unlock') unlock();
  else if (button.id === 'home-indicator') homeAction();
  else if (button.id === 'app-back') closeApp();
  else if (button.id === 'overlay-close') hideOverlay();
  else if (button.id === 'search-trigger') showOverlay('search');
  else if (button.id === 'control-trigger') showOverlay('control');
  else if (button.id === 'notification-trigger') showOverlay('notifications');
}, true);
overlayContent.addEventListener('input', event => {
  const id = event.target.dataset.level;
  if (!id) return;
  levels[id] = Number(event.target.value);
  if (id === 'sun') $('#dimmer').style.opacity = (100 - levels.sun) * .006;
});
window.addEventListener('keydown', event => {
  if (event.key === 'Escape') homeAction();
  if (device.dataset.view === 'home' && !activeOverlay) {
    if (event.key === 'ArrowLeft') setPage(page - 1);
    if (event.key === 'ArrowRight') setPage(page + 1);
  }
});
window.addEventListener('pagehide', () => {
  if (activeApp === 'camera') closeApp();
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});

{
  const island = $('#island');
  let islandTimer;
  island.addEventListener('click', event => {
    event.stopPropagation();
    const open = island.getAttribute('aria-expanded') !== 'true';
    island.setAttribute('aria-expanded', String(open));
    clearTimeout(islandTimer);
    if (open) islandTimer = setTimeout(() => island.setAttribute('aria-expanded', 'false'), 5000);
  });
  island.addEventListener('pointerdown', event => event.stopPropagation());
}
