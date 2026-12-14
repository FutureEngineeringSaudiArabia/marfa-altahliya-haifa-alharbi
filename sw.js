// v2 — يجلب الصفحة دائمًا من الخادم بدون ذاكرة مؤقتة
// عامل خدمة بسيط لتثبيت «مرفأ التحلية» كتطبيق. لا يخزّن الصفحة حتى تصل التحديثات دائمًا.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request.url,{cache:'no-store'}).catch(() => new Response('<!doctype html><meta charset="utf-8"><body dir="rtl" style="font:28px Tahoma;background:#4a46ee;color:#fff;display:flex;align-items:center;justify-content:center;height:100vh;margin:0">لا يوجد اتصال بالإنترنت… ستعود الشاشة تلقائيًا<script>setTimeout(()=>location.reload(),30000)</script>', {headers: {'Content-Type': 'text/html; charset=utf-8'}})));
  }
});
