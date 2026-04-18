/* ================================================================
 * reveal.js — Scroll-reveal animations using IntersectionObserver
 * ================================================================ */

(function(){
  var util = SPUD.util;

  if(!('IntersectionObserver' in window)){
    // No IO — just show everything
    util.$$('.chapter').forEach(function(c){ c.classList.add('in-view'); });
    util.$$('.reveal').forEach(function(r){ r.classList.add('in-view'); });
    return;
  }

  var rootMargin = SPUD.CONFIG.scroll.revealRootMargin || '0px 0px -10% 0px';

  // Chapters
  var chapterIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in-view');

        // Trigger special counters
        var sec = e.target.getAttribute('data-section');
        if(sec === '03') triggerAGIGauge();
        if(sec === '06') triggerMarketBars();
        if(sec === '07') triggerNamingBars();
        if(sec === '05') triggerHorizonBars();
        if(sec === '10') triggerBenchBars();

        chapterIO.unobserve(e.target);
      }
    });
  }, { rootMargin: rootMargin, threshold: 0.08 });

  util.$$('.chapter').forEach(function(c){ chapterIO.observe(c); });

  // Generic reveal elements
  var revealIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in-view');
        revealIO.unobserve(e.target);
      }
    });
  }, { rootMargin: rootMargin, threshold: 0.15 });
  util.$$('.reveal').forEach(function(r){ revealIO.observe(r); });


  // ------------------ Special triggers ------------------
  function triggerAGIGauge(){
    var fill = document.querySelector('.agi-gauge-fill');
    var num  = document.getElementById('agi-percent-num');
    if(!fill) return;
    var pct = parseInt(fill.getAttribute('data-fill'),10) || 75;
    setTimeout(function(){
      fill.style.width = pct + '%';
      if(num){
        util.animateNumber(0, pct, 2000, function(v){
          num.textContent = Math.round(v);
        });
      }
    }, 200);
  }

  function triggerMarketBars(){
    util.$$('.market-row-fill').forEach(function(bar){
      var v = parseInt(bar.getAttribute('data-fill'),10) || 0;
      setTimeout(function(){
        bar.style.width = v + '%';
      }, 200);
    });
  }

  function triggerNamingBars(){
    // They animate via CSS on in-view sufficient.
    // Nothing additional here - width is hard-coded in inline style.
  }

  function triggerHorizonBars(){
    // Same as above - widths are in inline styles.
  }

  function triggerBenchBars(){
    // Inline style widths already set.
  }
})();
