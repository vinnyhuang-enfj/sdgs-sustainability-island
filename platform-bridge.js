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
