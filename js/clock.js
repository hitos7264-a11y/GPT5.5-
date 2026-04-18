/* ================================================================
 * clock.js — Status bar clock
 * ================================================================ */

(function(){
  var el = document.getElementById('status-clock');
  if(!el) return;
  function update(){
    el.textContent = SPUD.util.formatTime(new Date());
  }
  update();
  setInterval(update, 30 * 1000);
})();
