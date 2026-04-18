/* ================================================================
 * main.js — Init tasks
 * ================================================================ */

(function(){
  // Smooth anchor scroll with offset handled via CSS (scroll-margin-top)
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var href = a.getAttribute('href');
      if(!href || href === '#') return;
      var target = document.querySelector(href);
      if(!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', href);
      SPUD.util.hapticTap(6);
    });
  });

  // Console welcome
  try {
    var style1 = 'font-family:system-ui;font-size:14px;font-weight:800;color:#8c7bff';
    var style2 = 'font-family:monospace;font-size:11px;color:#a8adbf';
    console.log('%c[SPUD DOSSIER]%c\n GPT-5.5 大予想 / 2026.04.19 / Opus 4.7 edition\n '+SPUD.CHAPTERS.length+' chapters, '+SPUD.CONFIG.sourcesCount+'+ sources cross-checked.', style1, style2);
  } catch(e){}

  // Mark ready
  document.documentElement.classList.add('spud-ready');
})();
