/* 全站字型：先載入昭源環方，讓證書、分享圖與島上看板（canvas）也使用同一字型。 */
(function () {
  if (!document.fonts || !document.fonts.load) return;
  var t = '佛光永續島永續冒險學習紀錄從一念善意出發把永續帶回日常本證書為學習紀錄非官方認證走訪四座島點選查看五天預報0123456789Lv.·';
  ['300', '400', '700', '900'].forEach(function (w) { document.fonts.load(w + ' 32px "Chiron GoRound TC"', t).catch(function () {}); });
})();
/* 嵌在佛光永續學院平台（智慧工具箱）內開啟時，顯示［返回智慧工具箱］，按下後請平台切回智慧工具箱。 */
(function () {
  if (window.parent === window) return;
  document.documentElement.classList.add('in-platform');
  var btn = document.getElementById('back-toolbox');
  if (!btn) return;
  btn.hidden = false;
  btn.addEventListener('click', function () {
    window.parent.postMessage({ type: 'sdgs-sustainability-island:back-toolbox' }, '*');
  });
})();
