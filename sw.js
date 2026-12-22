// BodyFlow Service Worker — offline + rappels locaux
// IMPORTANT : bumper CACHE_VERSION à chaque publication, même si
// seul index.html change, sinon les anciens caches ne sont pas purgés.
const CACHE_VERSION = 'bodyflow-v7-2026-12-22-positionnement';
const CORE_ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => Promise.allSettled(CORE_ASSETS.map(u => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/BODYFLOW/');
  if (isPage) {
    // Network-first : jamais de vieille version quand il y a du
    // réseau, repli cache hors-ligne.
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true }))
    );
    return;
  }
  const cacheable = url.origin === self.location.origin ||
    url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!cacheable) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      const network = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});

self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (_) {}
  e.waitUntil(
    self.registration.showNotification(data.title || 'BodyFlow 💪', {
      body: data.body || "C'est l'heure de ta séance !",
      icon: '/BODYFLOW/icon-192.png',
      badge: '/BODYFLOW/icon-192.png',
      tag: 'bodyflow-workout',
      renotify: true,
      data: { url: '/BODYFLOW/' }
    })
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if (client.url.includes('/BODYFLOW/') && 'focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('/BODYFLOW/');
    })
  );
});

// Alarmes locales : une seule liste à la fois, remplaçable et
// annulable. Limite honnête : un setTimeout de service worker ne
// survit pas à une fermeture prolongée de l'app ; le rappel fiable
// reste l'événement d'agenda (.ics) exporté depuis les Réglages.
let alarmTimers = [];
function clearAlarmTimers() {
  alarmTimers.forEach(t => clearTimeout(t));
  alarmTimers = [];
}
function showAlarm(a) {
  self.registration.showNotification(a.title || 'BodyFlow 💪', {
    body: a.body || "C'est l'heure de ta séance !",
    icon: '/BODYFLOW/icon-192.png',
    badge: '/BODYFLOW/icon-192.png',
    tag: 'bodyflow-workout',
    renotify: true,
    data: { url: '/BODYFLOW/' }
  });
}
self.addEventListener('message', e => {
  if (!e.data) return;
  if (e.data.type === 'CANCEL_NOTIFICATIONS') { clearAlarmTimers(); return; }
  if (e.data.type === 'SCHEDULE_NOTIFICATIONS' && Array.isArray(e.data.list)) {
    clearAlarmTimers();
    e.data.list.forEach(a => {
      if (!(a.delay > 0) || a.delay >= 7 * 24 * 3600 * 1000) return;
      alarmTimers.push(setTimeout(() => showAlarm(a), a.delay));
    });
    return;
  }
  if (e.data.type === 'SCHEDULE_NOTIFICATION') {
    clearAlarmTimers();
    if (e.data.delay > 0) alarmTimers.push(setTimeout(() => showAlarm(e.data), e.data.delay));
  }
});
