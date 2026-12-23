// 860px로 짠 상세페이지를, 화면이 그보다 좁으면 같은 모양 그대로 줄여서 보여 준다.
(function () {
  var page = document.getElementById('pg');
  if (!page) return;
  function fit() {
    var w = document.documentElement.clientWidth;
    page.style.zoom = w < 860 ? String(w / 860) : '';
    var buy = document.getElementById('buy');
    if (buy) buy.style.zoom = w < 860 ? String(w / 860) : '';
  }
  fit();
  window.addEventListener('resize', fit);
})();
