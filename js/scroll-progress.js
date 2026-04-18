/* ================================================================
 * scroll-progress.js — Top nav progress bar (reading progress)
 * ================================================================ */

(function(){
  var fill = document.getElementById('nav-progress-fill');
  if(!fill) return;

  function update(){
    var h = document.documentElement;
    var top = h.scrollTop || document.body.scrollTop;
    var height = h.scrollHeight - h.clientHeight;
    var pct = height > 0 ? (top / height) * 100 : 0;
    fill.style.width = SPUD.util.clamp(pct, 0, 100) + "%";
  }

  window.addEventListener('scroll', SPUD.util.throttle(update, 30), { passive: true });
  window.addEventListener('resize', SPUD.util.debounce(update, 180));
  update();
})();
