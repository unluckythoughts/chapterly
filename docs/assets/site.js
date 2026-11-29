(function () {
  var root = document.documentElement;

  // Site theme toggle (remembers the viewer's choice)
  var btn = document.getElementById('themeBtn');
  function isDark() {
    var t = root.dataset.theme;
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncIcon() {
    btn.querySelector('use').setAttribute('href', isDark() ? '#i-sun' : '#i-moon');
    btn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
  }
  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('chapterly-theme', next); } catch (e) {}
    syncIcon();
  });
  syncIcon();

  // Nav border once scrolled
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('scrolled', scrollY > 8); }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reader demo: theme + typeface
  var reader = document.getElementById('demoReader');
  var text = document.getElementById('demoText');
  function press(group, el) {
    group.forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); });
  }
  var themeBtns = [].slice.call(document.querySelectorAll('[data-rtheme]'));
  themeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      reader.classList.remove('r-light', 'r-sepia', 'r-dark');
      reader.classList.add(b.dataset.rtheme);
      press(themeBtns, b);
      document.querySelectorAll('#demoThemes span').forEach(function (s) {
        s.classList.toggle('on', s.dataset.t === b.dataset.rtheme);
      });
    });
  });
  var fontBtns = [].slice.call(document.querySelectorAll('[data-rfont]'));
  fontBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.rfont;
      var serif = f === 'Literata' || f === 'Lora';
      text.style.setProperty('--rf', "'" + f + "', " + (serif ? 'Georgia, serif' : 'system-ui, sans-serif'));
      press(fontBtns, b);
      document.querySelectorAll('#demoFonts span').forEach(function (s) {
        s.classList.toggle('on', s.dataset.f === f);
      });
    });
  });

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
