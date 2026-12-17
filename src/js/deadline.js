(function () {
  var root = document.querySelector('[data-deadline]');
  if (!root) return;
  var daysEl = root.querySelector('[data-countdown-days]');
  var labelEl = root.querySelector('[data-countdown-label]');
  var noteEl = root.querySelector('[data-countdown-note]');
  if (!daysEl || !labelEl || !noteEl) return;

  var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function parseHolds(value) {
    return String(value || '').split(',').map(function (part) {
      return part.trim();
    }).filter(Boolean).map(function (part) {
      var bits = part.split('-');
      var start = bits[0].split('/');
      var end = bits[1].split('/');
      return { sm: +start[0], sd: +start[1], em: +end[0], ed: +end[1] };
    });
  }

  function dayNumber(y, m, d) {
    return Date.UTC(y, m - 1, d) / 86400000;
  }

  function fromNumber(n) {
    var dt = new Date(n * 86400000);
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
  }

  function format(m, d) {
    return months[m - 1] + ' ' + d;
  }

  function wraps(hold) {
    return hold.sm > hold.em || (hold.sm === hold.em && hold.sd > hold.ed);
  }

  function contains(hold, y, m, d) {
    var cur = dayNumber(y, m, d);
    if (!wraps(hold)) {
      return cur >= dayNumber(y, hold.sm, hold.sd) && cur <= dayNumber(y, hold.em, hold.ed);
    }
    return cur >= dayNumber(y, hold.sm, hold.sd) || cur <= dayNumber(y, hold.em, hold.ed);
  }

  function activeHold(holds, y, m, d) {
    for (var i = 0; i < holds.length; i++) {
      if (contains(holds[i], y, m, d)) return holds[i];
    }
    return null;
  }

  function resumeDate(hold, y, m, d) {
    var endYear = y;
    if (wraps(hold) && (m > hold.sm || (m === hold.sm && d >= hold.sd))) endYear = y + 1;
    return fromNumber(dayNumber(endYear, hold.em, hold.ed) + 1);
  }

  function nextLastLegal(holds, y, m, d) {
    var today = dayNumber(y, m, d);
    var best = null;
    holds.forEach(function (hold) {
      [y, y + 1].forEach(function (year) {
        var start = dayNumber(year, hold.sm, hold.sd);
        if (start > today) {
          var last = start - 1;
          if (best === null || last < best) best = last;
        }
      });
    });
    return fromNumber(best);
  }

  function fill(template, vars) {
    return String(template || '').replace(/\{(\w+)\}/g, function (_, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : '';
    });
  }

  var holds = parseHolds(root.getAttribute('data-holds'));
  if (!holds.length) return;

  var now = new Date();
  var y = now.getFullYear();
  var m = now.getMonth() + 1;
  var d = now.getDate();
  var hold = activeHold(holds, y, m, d);

  if (hold) {
    var resume = resumeDate(hold, y, m, d);
    var end = fromNumber(dayNumber(resume.y, resume.m, resume.d) - 1);
    var days = dayNumber(resume.y, resume.m, resume.d) - dayNumber(y, m, d);
    var vars = {
      date: format(end.m, end.d),
      year: String(end.y),
      resume: format(resume.m, resume.d),
      resumeYear: String(resume.y),
      end: format(end.m, end.d),
      start: format(hold.sm, hold.sd)
    };
    daysEl.textContent = String(days);
    labelEl.textContent = fill(days === 1 ? root.getAttribute('data-hold-label-one') : root.getAttribute('data-hold-label'), vars);
    noteEl.textContent = fill(root.getAttribute('data-hold-note'), vars);
    return;
  }

  var last = nextLastLegal(holds, y, m, d);
  var daysLeft = dayNumber(last.y, last.m, last.d) - dayNumber(y, m, d);
  var openVars = { date: format(last.m, last.d), year: String(last.y) };
  daysEl.textContent = String(daysLeft);
  if (daysLeft === 0) {
    labelEl.textContent = fill(root.getAttribute('data-zero-label'), openVars);
    noteEl.textContent = fill(root.getAttribute('data-zero-note'), openVars);
    return;
  }
  labelEl.textContent = fill(daysLeft === 1 ? root.getAttribute('data-open-label-one') : root.getAttribute('data-open-label'), openVars);
  noteEl.textContent = fill(root.getAttribute('data-open-note'), openVars);
})();
