/* ================================================================
 * counters.js — MoE expert cycling animation
 * ================================================================ */

(function(){
  var experts = Array.from(document.querySelectorAll('.moe-experts .moe-expert'));
  if(!experts.length) return;

  // Activate a random 2-3 experts at a time, cycling
  function cycle(){
    experts.forEach(function(e){ e.classList.remove('active'); });
    var n = 2 + Math.floor(Math.random() * 2); // 2~3
    var idx = new Set();
    while(idx.size < n){ idx.add(Math.floor(Math.random() * experts.length)); }
    idx.forEach(function(i){ experts[i].classList.add('active'); });
  }

  // only run when MoE visual visible
  var visible = false;
  if('IntersectionObserver' in window){
    var target = experts[0].closest('.arch-moe-visual');
    if(target){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(e){ visible = e.isIntersecting; });
      }, { threshold: 0.2 });
      io.observe(target);
    }
  } else {
    visible = true;
  }

  setInterval(function(){
    if(visible) cycle();
  }, 1200);
})();
