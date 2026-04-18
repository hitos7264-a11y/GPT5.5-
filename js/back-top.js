/* ================================================================
 * back-top.js — Back to top button
 * ================================================================ */

(function(){
  var btn = document.getElementById('back-top');
  if(!btn) return;
  var thr = SPUD.CONFIG.scroll.backTopThreshold || 400;

  function onScroll(){
    btn.classList.toggle('visible', window.scrollY > thr);
  }

  window.addEventListener('scroll', SPUD.util.throttle(onScroll, 100), { passive: true });

  btn.addEventListener('click', function(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
    SPUD.util.hapticTap(8);
  });

  onScroll();
})();
