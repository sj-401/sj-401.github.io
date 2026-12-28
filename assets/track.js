/* 访问埋点：上报 路径/来源/站点；IP 与归属地由服务端记录 */
(function () {
  try {
    var api = 'https://dvflkd8y.qwenwork.host/api/v';
    var k = 'sjv' + location.pathname;
    var last = parseInt(sessionStorage.getItem(k) || '0', 10);
    if (Date.now() - last < 10 * 60 * 1000) return; /* 同一会话同页 10 分钟去重 */
    sessionStorage.setItem(k, String(Date.now()));
    var body = JSON.stringify({ p: location.pathname, r: document.referrer || '', h: location.host });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(api, new Blob([body], { type: 'application/json' }));
    } else {
      fetch(api, { method: 'POST', body: body, headers: { 'Content-Type': 'application/json' } }).catch(function () { });
    }
  } catch (e) { }
})();
