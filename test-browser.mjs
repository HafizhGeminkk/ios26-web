import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const origin = process.env.TEST_ORIGIN || 'http://127.0.0.1:8000/';
const artifacts = process.env.TEST_ARTIFACTS || '/home/ubuntu/ios26-screenshots';
const tabs = await fetch('http://127.0.0.1:9333/json/list').then(response => response.json());
const ws = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl);
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }));
const pending = new Map();
let id = 0;
const errors = [];
ws.onmessage = event => {
  const reply = JSON.parse(event.data);
  if (reply.method === 'Runtime.exceptionThrown') errors.push(reply.params.exceptionDetails);
  if (!reply.id) return;
  const { resolve, reject } = pending.get(reply.id);
  pending.delete(reply.id);
  if (reply.error) reject(new Error(JSON.stringify(reply.error)));
  else resolve(reply.result);
};
const cdp = (method, params = {}) => new Promise((resolve, reject) => {
  pending.set(++id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});
const run = async expression => {
  const result = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
};
async function waitFor(expression) {
  for (let tries = 0; tries < 40; tries++) {
    try { if (await run(expression)) return; } catch {}
    await delay(100);
  }
  assert.fail(expression);
}
const touch = (type, x, y) => cdp('Input.dispatchTouchEvent', {
  type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }]
});
async function swipe(x, y, endX, endY) {
  await touch('touchStart', x, y);
  await touch('touchMove', (x + endX) / 2, (y + endY) / 2);
  await touch('touchMove', endX, endY);
  await touch('touchEnd');
  await delay(350);
}
async function tap(selector) {
  const [x, y] = await run('(() => { const r = document.querySelector(' + JSON.stringify(selector) + ').getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2]; })()');
  await touch('touchStart', x, y);
  await touch('touchEnd');
  await delay(110);
}
async function screenshot(name) {
  const data = await cdp('Page.captureScreenshot', { format: 'png' });
  await writeFile(join(artifacts, name + '.png'), Buffer.from(data.data, 'base64'));
}
const active = name => 'document.querySelector("#device").dataset.app === ' + JSON.stringify(name);
const overlay = title => '!document.querySelector("#overlay").hidden && document.querySelector("#overlay-title").textContent === ' + JSON.stringify(title);
const home = 'document.querySelector("#device").dataset.view === "home"';

try {
  await mkdir(artifacts, { recursive: true });
  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { mobile: true, width: 414, height: 896, deviceScaleFactor: 2 });
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  await cdp('Storage.clearDataForOrigin', { origin: new URL(origin).origin, storageTypes: 'all' });
  await cdp('Page.navigate', { url: origin });
  await waitFor('document.querySelector("#device")?.dataset.view === "lock" && !!document.querySelector(".lock-clock strong").textContent');
  assert.deepEqual(await run('[innerWidth, innerHeight]'), [414, 896]);
  await screenshot('lock-screen');
  await swipe(207, 760, 207, 560);
  await waitFor(home);
  await delay(300);
  await screenshot('home-screen');
  await swipe(325, 460, 96, 460);
  await waitFor('document.querySelector("[data-page=\\"1\\"]").getAttribute("aria-current") === "page"');
  await swipe(96, 460, 325, 460);
  await waitFor('document.querySelector("[data-page=\\"0\\"]").getAttribute("aria-current") === "page"');
  await tap('#search-trigger');
  await waitFor(overlay('Cari Aplikasi'));
  await cdp('Input.insertText', { text: 'kalk' });
  await waitFor('document.querySelectorAll(".search-results button").length === 1');
  await tap('.search-results [data-app="calculator"]');
  await waitFor(active('calculator'));
  await delay(400);
  for (const key of ['9', '×', '7', '=']) await tap('[data-key="' + key + '"]');
  assert.equal(await run('document.querySelector(".calc-output").value'), '63');
  await screenshot('calculator');
  await swipe(205, 882, 205, 764);
  await waitFor('document.querySelector("#app").hidden');
  await swipe(382, 42, 382, 187);
  await waitFor(overlay('Pusat Kontrol'));
  await delay(300);
  const wifi = 'document.querySelector("[data-toggle=wifi]").getAttribute("aria-pressed")';
  await tap('[data-toggle="wifi"]');
  assert.equal(await run(wifi), 'false');
  await tap('[data-toggle="wifi"]');
  assert.equal(await run(wifi), 'true');
  await tap('[data-level="sun"]');
  assert.ok(Number(await run('document.querySelector("#dimmer").style.opacity')) > .1);
  await tap('[data-level="volume"]');
  assert.notEqual(await run('document.querySelector("[data-level=volume]").value'), '55');
  await run('(() => {const input = document.querySelector("[data-level=sun]"); input.value=90; input.dispatchEvent(new Event("input", {bubbles:true}));})()');
  await screenshot('control-center');
  await tap('#overlay-close');
  await swipe(31, 41, 32, 190);
  await waitFor(overlay('Notifikasi'));
  await tap('#overlay-close');
  console.log('PASS 414×896 Chrome touch: unlock, pages, search, app swipe-close, Control Center and Notification Center.');

  await delay(400);
  await tap('#primary-apps [data-app="notes"]');
  await waitFor(active('notes'));
  await delay(360);
  await tap('.note');
  await cdp('Input.insertText', { text: 'Catatan tersimpan di XR' });
  await tap('#app-back');
  await waitFor('document.querySelector("#app").hidden');
  await tap('#primary-apps [data-app="clock"]');
  await waitFor(active('clock'));
  await delay(360);
  await tap('#display-stopwatch');
  await tap('#stopwatch-start');
  await waitFor('document.querySelector(".timer-time").value !== "00:00.00"');
  await tap('#stopwatch-start');
  await tap('#stopwatch-reset');
  assert.equal(await run('document.querySelector(".timer-time").value'), '00:00.00');
  await tap('#app-back');
  await waitFor('document.querySelector("#app").hidden');
  await tap('.weather-widget');
  await waitFor(active('weather') + ' && document.querySelector(".weather-card strong").textContent === "29°"');
  await delay(360);
  await tap('#app-back');
  await waitFor('document.querySelector("#app").hidden');
  await tap('#primary-apps [data-app="photos"]');
  await waitFor(active('photos'));
  await delay(360);
  await tap('.photo');
  assert.equal(await run('document.querySelector(".photo").getAttribute("aria-pressed")'), 'true');
  await tap('#app-back');
  await waitFor('document.querySelector("#app").hidden');
  await tap('#primary-apps [data-app="settings"]');
  await waitFor(active('settings'));
  await delay(360);
  await tap('.switch');
  await tap('[data-paper="dawn"]');
  assert.deepEqual(await run('[document.querySelector("#device").dataset.dark, document.querySelector("#device").dataset.wallpaper]'), ['true', 'dawn']);
  await tap('#app-back');
  await waitFor('document.querySelector("#app").hidden');
  await tap('#primary-apps [data-app="camera"]');
  await waitFor(active('camera'));
  await delay(360);
  await run('navigator.mediaDevices.getUserMedia = async () => { throw new DOMException("Permission denied", "NotAllowedError"); }');
  await tap('#camera-start');
  await waitFor('document.querySelector("#camera-message").textContent.startsWith("Kamera tidak dapat dibuka")');
  console.log('PASS calculator result 63, stopwatch start/stop/reset, weather mock, photo expansion, settings, and simulated camera-denial fallback.');

  const manifest = await cdp('Page.getAppManifest');
  assert.equal(manifest.errors.length, 0);
  assert.equal(JSON.parse(manifest.data).display, 'standalone');
  await waitFor('navigator.serviceWorker.getRegistration().then(r => Boolean(r?.active))');
  await cdp('Page.reload');
  await waitFor('document.querySelector("#device")?.dataset.view === "lock" && !!navigator.serviceWorker.controller');
  assert.deepEqual(await run('[document.querySelector("#device").dataset.dark, document.querySelector("#device").dataset.wallpaper]'), ['true', 'dawn']);
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: false });
  for (const [type, y] of [['mousePressed', 755], ['mouseMoved', 625], ['mouseReleased', 600]]) {
    await cdp('Input.dispatchMouseEvent', { type, x: 204, y, button: type === 'mouseMoved' ? 'none' : 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
  }
  await waitFor(home);
  await run('document.querySelector("#primary-apps [data-app=notes]").click()');
  assert.equal(await run('document.querySelector(".note").value'), 'Catatan tersimpan di XR');
  await cdp('Network.enable');
  await cdp('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await cdp('Page.reload');
  await waitFor('document.querySelector("#device")?.dataset.view === "lock" && !!document.querySelector(".lock-clock strong").textContent');
  assert.equal(errors.length, 0, JSON.stringify(errors));
  console.log('PASS standalone manifest, service-worker offline reload, mouse unlock, notes/settings reload persistence, and zero uncaught JS errors.');
} finally {
  await cdp('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  ws.close();
}
