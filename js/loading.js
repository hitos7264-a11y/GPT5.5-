/* ================================================================
 * loading.js — Loading screen + progress
 * ================================================================ */

(function(){
  var util = SPUD.util;
  var screenEl = document.getElementById('loading-screen');
  if(!screenEl) return;

  var barEl = screenEl.querySelector('.loading-bar-fill');
  var pctEl = document.getElementById('loading-percent');

  var duration = 1800;  // total loading animation
  var start = performance.now();

  function tick(now){
    var elapsed = now - start;
    var t = util.clamp(elapsed / duration, 0, 1);
    var e = util.easeOutCubic(t);
    var pct = Math.round(e * 100);
    if(barEl) barEl.style.width = (pct) + "%";
    if(pctEl) pctEl.textContent = String(pct).padStart(2,'0') + "%";

    if(t < 1){
      requestAnimationFrame(tick);
    } else {
      // Finish
      setTimeout(function(){
        screenEl.classList.add('done');
        document.body.classList.add('loaded');
        // Remove from DOM after transition
        setTimeout(function(){
          if(screenEl.parentNode) screenEl.parentNode.removeChild(screenEl);
        }, 800);
      }, 220);
    }
  }

  // Wait for full document load, or start immediately if already loaded
  if(document.readyState === 'complete'){
    requestAnimationFrame(tick);
  } else {
    window.addEventListener('load', function(){
      requestAnimationFrame(tick);
    });
    // Fallback - start anyway after 300ms
    setTimeout(function(){
      if(performance.now() - start < 100){
        requestAnimationFrame(tick);
      }
    }, 300);
  }
})();
