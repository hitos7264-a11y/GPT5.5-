/* ================================================================
 * navigation.js — Top nav scrolled state
 * ================================================================ */

(function(){
  var nav = document.getElementById('top-nav');
  if(!nav) return;

  var thr = SPUD.CONFIG.scroll.navScrolledThreshold || 20;
  var state = false;

  function onScroll(){
    var scrolled = window.scrollY > thr;
    if(scrolled !== state){
      state = scrolled;
      nav.classList.toggle('scrolled', scrolled);
    }
  }

  window.addEventListener('scroll', SPUD.util.throttle(onScroll, 80), { passive: true });
  onScroll();
})();
