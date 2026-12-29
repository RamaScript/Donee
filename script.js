// Progressive enhancements for Donee website (zero dependencies)
(function () {
  // Sticky header shadow on scroll
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile navigation toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive habit preview inside hero phone frame
  var habitButtons = document.querySelectorAll('.habit-item[data-habit]');
  var habitsRing = document.getElementById('ring-habits');
  var habitsLabel = document.getElementById('val-habits');
  var centerPct = document.getElementById('rings-center-pct');
  if (habitButtons.length && habitsRing && habitsLabel && centerPct) {
    var CIRC = 2 * Math.PI * 52; // r=52 -> ~326.73
    var TASKS_PCT = 0.75;
    var GOALS_PCT = 0.68;
    var updatePreview = function () {
      var done = document.querySelectorAll('.habit-item.is-done').length;
      var total = habitButtons.length;
      var habitPct = total ? done / total : 0;
      habitsRing.style.strokeDashoffset = String(CIRC * (1 - habitPct));
      habitsLabel.textContent = Math.round(habitPct * 100) + '% · ' + done + '/' + total;
      var avg = Math.round(((habitPct + TASKS_PCT + GOALS_PCT) / 3) * 100);
      centerPct.textContent = avg + '%';
    };
    habitButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.classList.toggle('is-done');
        btn.setAttribute('aria-pressed', String(next));
        updatePreview();
      });
    });
    updatePreview();
  }

  // Light / Dark widget preview switcher
  var themeBtns = document.querySelectorAll('.theme-btn[data-widget-theme]');
  var widgetPreview = document.getElementById('android-widget-preview');
  if (themeBtns.length && widgetPreview) {
    themeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-widget-theme');
        widgetPreview.classList.toggle('dark', mode === 'dark');
        themeBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      });
    });
  }
})();
