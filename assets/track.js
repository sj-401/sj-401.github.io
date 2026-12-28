/* sj-401 analytics: report path/referrer/host + an anonymous visitor id.
   The real client IP is recorded server-side. NOTE: sendBeacon must use a
   CORS-safelisted simple content type (text/plain). Using application/json
   triggers a preflight that sendBeacon cannot perform, which silently drops
   the beacon -- that was why earlier visits were never collected. */
(function () {
  try {
    var api = 'https://dvflkd8y.qwenwork.host/api/v';

    var k = 'sjv' + location.pathname;
    var last = parseInt(sessionStorage.getItem(k) || '0', 10);
    if (Date.now() - last < 10 * 60 * 1000) return; /* dedupe same page within one session (10 min) */
    sessionStorage.setItem(k, String(Date.now()));

    /* anonymous visitor id (stable per browser, survives the masked edge IP) */
    var VK = 'sj_vid', v = '';
    try { v = localStorage.getItem(VK) || ''; } catch (e) {}
    if (!v) {
      v = (self.crypto && crypto.randomUUID) ? crypto.randomUUID()
        : ('u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
      try { localStorage.setItem(VK, v); } catch (e) {}
    }

    var body = JSON.stringify({ p: location.pathname, r: document.referrer || '', h: location.host, v: v });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(api, new Blob([body], { type: 'text/plain;charset=UTF-8' }));
    } else {
      fetch(api, { method: 'POST', body: body, headers: { 'Content-Type': 'application/json' } }).catch(function () {});
    }
  } catch (e) { }
})();
