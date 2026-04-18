/* ================================================================
 * calendar.js — Renders April 2026 calendar with window + today
 * ================================================================ */

(function(){
  var grid = document.getElementById('calendar-grid');
  if(!grid) return;

  var cfg = SPUD.CONFIG.calendar;
  var firstWeekday = cfg.firstWeekday;   // day-of-week for day 1 (0=Sun)
  var days = cfg.daysInMonth;
  var today = cfg.today;
  var windowDays = cfg.windowDays || [];
  var events = cfg.events || {};

  var html = '';
  // Leading empty cells
  for(var i=0; i<firstWeekday; i++){
    html += '<div class="calendar-cell empty" aria-hidden="true"></div>';
  }

  for(var d=1; d<=days; d++){
    var classes = ['calendar-cell'];
    var weekday = (firstWeekday + d - 1) % 7;
    if(weekday === 0) classes.push('sun');
    if(weekday === 6) classes.push('sat');
    if(windowDays.indexOf(d) !== -1) classes.push('window');
    if(d === today) classes.push('today');
    if(events[d]) classes.push('event');

    var title = events[d] ? ' title="' + events[d] + '"' : '';
    html += '<div class="' + classes.join(' ') + '"' + title + '>' + d + '</div>';
  }

  grid.innerHTML = html;
})();
