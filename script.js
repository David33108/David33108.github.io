(function () {
  var root = document.documentElement, KEY = 'theme', saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved !== 'dark' && saved !== 'light') {
    saved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.setAttribute('data-theme', saved);

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme');
    function label() {
      var dark = root.getAttribute('data-theme') === 'dark';
      btn.textContent = dark ? 'Light' : 'Dark';
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
    label();
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      label();
    });

    // Cursor spotlight on cards
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var card = e.target.closest ? e.target.closest('.card') : null;
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });

    // Typewriter line on Home
    var typed = document.getElementById('typed');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typed && !still) {
      var words = ['a Unity roguelike', 'weapon, enemy and map systems', 'Java desktop apps', 'web basics and databases'];
      var w = 0, c = words[0].length, del = true;
      function tick() {
        var word = words[w], wait = del ? 35 : 70;
        if (del) {
          c--;
          if (c <= 0) { del = false; w = (w + 1) % words.length; wait = 300; }
        } else {
          c++;
          if (c >= words[w].length) { del = true; wait = 1700; }
        }
        typed.textContent = words[w].slice(0, Math.max(c, 0));
        setTimeout(tick, wait);
      }
      setTimeout(tick, 1700);
    }

    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add('in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.style.transitionDelay = (n++ * 90) + 'ms';
        el.classList.add('in');
        io.unobserve(el);
        setTimeout(function () { el.style.transitionDelay = ''; }, 1200);
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  });
})();
