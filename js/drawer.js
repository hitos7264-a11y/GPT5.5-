/* ================================================================
 * drawer.js — Side drawer + menu toggle + section highlight
 * ================================================================ */

(function(){
  var util = SPUD.util;
  var drawer    = document.getElementById('drawer');
  var backdrop  = document.getElementById('drawer-backdrop');
  var menuBtn   = document.getElementById('nav-menu-btn');
  var closeBtn  = document.getElementById('drawer-close');
  if(!drawer || !menuBtn) return;

  function open(){
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden','false');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden','false');
    menuBtn.classList.add('open');
    menuBtn.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
    util.hapticTap(8);
  }
  function close(){
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden','true');
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden','true');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
  }
  function toggle(){
    if(drawer.classList.contains('open')) close(); else open();
  }

  util.on(menuBtn, 'click', toggle);
  util.on(closeBtn, 'click', close);
  util.on(backdrop, 'click', close);

  // Clicking a link closes drawer
  util.$$('.drawer-link', drawer).forEach(function(link){
    util.on(link, 'click', function(){
      setTimeout(close, 120);
    });
  });

  // ESC closes
  util.on(document, 'keydown', function(e){
    if(e.key === 'Escape') close();
  });

  // ============ Active section highlighting ============
  var links = util.$$('.drawer-link[href^="#"]', drawer);
  var targets = links.map(function(l){
    var id = l.getAttribute('href').slice(1);
    return { link: l, id: id, el: document.getElementById(id) };
  }).filter(function(t){ return t.el; });

  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          var id = e.target.id;
          targets.forEach(function(t){
            t.link.classList.toggle('active', t.id === id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

    targets.forEach(function(t){ io.observe(t.el); });
  }
})();
