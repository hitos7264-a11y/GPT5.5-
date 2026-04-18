/* ================================================================
 * share.js — Share sheet + URL share
 * ================================================================ */

(function(){
  var util = SPUD.util;
  var sheet   = document.getElementById('share-sheet');
  var btnOpen = document.getElementById('nav-share-btn');
  var btnBg   = document.getElementById('share-sheet-bg');
  var btnCls  = document.getElementById('share-sheet-close');
  if(!sheet || !btnOpen) return;

  function open(){
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden','false');
    util.hapticTap(8);
  }
  function close(){
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden','true');
  }

  util.on(btnOpen, 'click', function(){
    // If native Web Share API exists, offer that first
    if(navigator.share){
      navigator.share({
        title: SPUD.CONFIG.title,
        text: SPUD.CONFIG.share.defaultText,
        url: location.href
      }).catch(function(){
        // User canceled — fall through
      });
      return;
    }
    open();
  });
  util.on(btnBg,  'click', close);
  util.on(btnCls, 'click', close);

  var opts = util.$$('.share-opt', sheet);
  opts.forEach(function(o){
    util.on(o, 'click', function(){
      var type = o.getAttribute('data-share');
      var url  = encodeURIComponent(location.href);
      var txt  = encodeURIComponent(SPUD.CONFIG.share.defaultText);
      var target = null;
      if(type === 'twitter') target = 'https://twitter.com/intent/tweet?text=' + txt + '&url=' + url;
      if(type === 'facebook')target = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
      if(type === 'line')    target = 'https://social-plugins.line.me/lineit/share?url=' + url;
      if(type === 'copy'){
        try {
          navigator.clipboard.writeText(location.href).then(function(){
            showToast('URLをコピーしました');
          });
        } catch(e){
          prompt('URL:', location.href);
        }
        close();
        return;
      }
      if(target){
        window.open(target, '_blank', 'noopener,noreferrer');
        close();
      }
    });
  });

  function showToast(msg){
    var toast = document.getElementById('toast');
    if(!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  // expose
  SPUD.showToast = showToast;
})();
