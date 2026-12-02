// File legacy conservato per compatibilità e confronto con il repository.
// La build 0.8 remake gestisce già le notifiche in app.js: non caricare questo
// script insieme ad app.js, altrimenti i gestori verrebbero duplicati.
(() => {
  const KEY = 'dng_notifications';
  function loadNotifications() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
  }
  function saveNotifications(items) { localStorage.setItem(KEY, JSON.stringify(items)); }
  window.addNotification = function(message) {
    const items = loadNotifications();
    items.unshift({ msg: message, time: new Date().toLocaleString('it-IT'), read: false });
    saveNotifications(items.slice(0, 100));
    window.refreshNotifications();
  };
  window.readNotification = function(index) {
    const items = loadNotifications();
    if (!items[index]) return;
    items[index].read = true;
    saveNotifications(items);
    window.refreshNotifications();
  };
  window.refreshNotifications = function() {
    const items = loadNotifications();
    const count = document.getElementById('notificationcount');
    const list = document.getElementById('notificationlist');
    if (!count || !list) return;
    count.textContent = items.length + ' notifiche · ' + items.filter(n => !n.read).length + ' non lette';
    list.innerHTML = items.length ? items.map((n, i) => `<div class="item"><b>${n.read ? '📭' : '🔔'} ${String(n.msg)}</b><div class="muted">${String(n.time)}</div><button class="secondary" onclick="readNotification(${i})">${n.read ? 'Già letta' : 'Segna come letta'}</button></div>`).join('') : '<p class="muted">Nessuna notifica al momento.</p>';
  };
  document.addEventListener('DOMContentLoaded', refreshNotifications);
})();
