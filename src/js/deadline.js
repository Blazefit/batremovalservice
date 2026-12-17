(function () {
  var root = document.querySelector('[data-deadline]');
  if (!root) return;
  var daysEl = root.querySelector('[data-countdown-days]');
  var labelEl = root.querySelector('[data-countdown-label]');
  var noteEl = root.querySelector('[data-countdown-note]');
  if (!daysEl || !labelEl || !noteEl) return;

  var now = new Date();
  var year = now.getFullYear();
  var month = now.getMonth();
  var day = now.getDate();

  function dayNumber(y, m, d) {
    return Date.UTC(y, m, d) / 86400000;
  }

  var today = dayNumber(year, month, day);
  var inSeason = (month === 3 && day >= 16) || (month > 3 && month < 7) || (month === 7 && day <= 14);
  var dayWord = function (n, singular, plural) {
    return n === 1 ? singular : plural;
  };

  if (inSeason) {
    var untilResume = dayNumber(year, 7, 15) - today;
    daysEl.textContent = String(untilResume);
    labelEl.textContent = dayWord(untilResume, 'day until exclusions resume.', 'days until exclusions resume.');
    noteEl.textContent = 'Exclusions are on hold until August 15. Exclusion devices cannot be used from April 16 through August 14.';
    return;
  }

  var targetYear = (month > 3 || (month === 3 && day > 15)) ? year + 1 : year;
  var daysLeft = dayNumber(targetYear, 3, 15) - today;
  daysEl.textContent = String(daysLeft);
  if (daysLeft === 0) {
    labelEl.textContent = 'days left. April 15 is today.';
    noteEl.textContent = 'This is the last day to use exclusion devices before maternity season. They cannot be used again until August 15.';
    return;
  }
  labelEl.textContent = dayWord(daysLeft, 'day until April 15.', 'days until April 15.');
  noteEl.textContent = 'April 15, ' + targetYear + ' is the last day exclusion devices can be used before maternity season. From April 16 through August 14, exclusions are on hold until August 15.';
})();
