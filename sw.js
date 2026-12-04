/* أقنعني — يحفظ نسخة من الصفحات عشان تفتح أسرع. الصفحات والملفات المشتركة (js) تتحدث من النت أول (عشان أي تعديل ترفعه يبين على طول، ونفس النسخة للصفحة وملفاتها)، والصور من النسخة المحفوظة
   تسجيل الدخول وقاعدة البيانات (Firebase) ما تمر من هنا أبد */
var C = 'aqnieni-2026-12-04b', X = 'aqnieni-ext';
var PRE = ['aq-pro.js', 'aq-brand.js', 'aq-theme.js', 'aq-plus.js', 'aq-auth.js', 'mazad-art.js', 'aq-stages.js', 'azyaa-art.js', 'aq-compact.js', 'apple-touch-icon.png', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(C).then(function (c) { return Promise.all(PRE.map(function (u) { return fetch(new Request(u, { cache: 'reload' })).then(function (n) { if (n.ok) return c.put(u, n); }).catch(function () { }); })); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== C && x !== X; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); })); });
/* من النت أول، وإذا النت بطيء (٣.٥ ثانية) أو مقطوع نرجع النسخة المحفوظة */
function netFirst(r, wait) {
  return new Promise(function (res) {
    var done = false, give = function (m) { if (!done && m) { done = true; res(m); } };
    var t = setTimeout(function () { caches.match(r, { ignoreSearch: true }).then(give); }, wait);
    fetch(r).then(function (n) {
      clearTimeout(t);
      if (n && n.ok) { var cp = n.clone(); caches.open(C).then(function (c) { c.put(r, cp); }); give(n); }
      else caches.match(r, { ignoreSearch: true }).then(function (m) { give(m || n); });
    }).catch(function () { clearTimeout(t); caches.match(r, { ignoreSearch: true }).then(function (m) { if (!done) { done = true; res(m || Response.error()); } }); });
  });
}
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  /* ملفات تسجيل الدخول من Google: دايماً من النت */
  if (u.pathname.indexOf('/__/') === 0) return;
  /* ملفات مكتبة Firebase والخطوط من قوقل: نسخها ثابتة، فنحفظها بالتلفون (بس ملفات المكتبة، مو طلبات الدخول أو البيانات) */
  if (u.origin !== location.origin) {
    if (/^https:\/\/(www\.gstatic\.com\/firebasejs\/|fonts\.gstatic\.com\/|fonts\.googleapis\.com\/)/.test(r.url)) {
      e.respondWith(caches.open(X).then(function (c) {
        return c.match(r).then(function (m) {
          var f = fetch(r).then(function (n) { if (n && (n.ok || n.type === 'opaque')) c.put(r, n.clone()); return n; }).catch(function () { return m || Response.error(); });
          return m || f;
        });
      }));
    }
    return;
  }
  var page = r.mode === 'navigate' || /\.html$/.test(u.pathname) || u.pathname.slice(-1) === '/';
  if (page || /\.(js|css|webmanifest)$/.test(u.pathname)) { e.respondWith(netFirst(r, 3500)); return; }
  e.respondWith(caches.match(r).then(function (m) {
    var f = fetch(r).then(function (n) { if (n.ok) { var cp = n.clone(); caches.open(C).then(function (c) { c.put(r, cp); }); } return n; }).catch(function () { return m || Response.error(); });
    return m || f;
  }));
});
