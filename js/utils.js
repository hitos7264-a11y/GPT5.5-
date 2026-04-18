/* ================================================================
 * utils.js — DOM / math / misc helpers
 * ================================================================ */

SPUD.util = (function(){

  function $(sel, root){ return (root||document).querySelector(sel); }
  function $$(sel, root){ return Array.from((root||document).querySelectorAll(sel)); }

  function on(el, ev, fn, opts){
    if(!el) return; ev.split(" ").forEach(function(e){ el.addEventListener(e, fn, opts); });
  }

  function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

  function lerp(a,b,t){ return a + (b - a) * t; }

  function easeOutCubic(t){ return 1 - Math.pow(1 - t, 3); }

  function raf(cb){ return (window.requestAnimationFrame || window.setTimeout)(cb, 16); }

  /* Animate a number from `from` to `to` over `duration` ms, calling cb(value) */
  function animateNumber(from, to, duration, cb, easing){
    easing = easing || easeOutCubic;
    var start = performance.now();
    function step(now){
      var t = clamp((now - start) / duration, 0, 1);
      var eased = easing(t);
      var v = from + (to - from) * eased;
      cb(v, t);
      if(t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* Debounce */
  function debounce(fn, wait){
    var t; return function(){
      var ctx = this, args = arguments;
      clearTimeout(t);
      t = setTimeout(function(){ fn.apply(ctx, args); }, wait);
    };
  }

  /* Throttle */
  function throttle(fn, wait){
    var t = 0;
    return function(){
      var now = Date.now();
      if(now - t >= wait){
        t = now; fn.apply(this, arguments);
      }
    };
  }

  /* Haptic tap (if available) */
  function hapticTap(duration){
    try {
      if(navigator.vibrate) navigator.vibrate(duration || 8);
    } catch(e) {}
  }

  /* Format YYYY.MM.DD */
  function formatDate(d){
    d = d || new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth()+1).padStart(2,'0');
    var dd = String(d.getDate()).padStart(2,'0');
    return y + "." + m + "." + dd;
  }

  /* Format HH:MM */
  function formatTime(d){
    d = d || new Date();
    var h = String(d.getHours()).padStart(2,'0');
    var m = String(d.getMinutes()).padStart(2,'0');
    return h + ":" + m;
  }

  return {
    $: $,
    $$: $$,
    on: on,
    clamp: clamp,
    lerp: lerp,
    easeOutCubic: easeOutCubic,
    animateNumber: animateNumber,
    debounce: debounce,
    throttle: throttle,
    hapticTap: hapticTap,
    formatDate: formatDate,
    formatTime: formatTime
  };
})();
