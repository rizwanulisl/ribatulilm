// Ribatul Ilm: language switch (English / Bangla), mobile menu, footer year
(function () {
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem('ri-lang'); } catch (e) { return null; } }
  function save(l) { try { localStorage.setItem('ri-lang', l); } catch (e) {} }
  function apply(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    var btn = document.querySelector('.lang-toggle');
    if (btn) {
      btn.textContent = l === 'en' ? 'বাংলা' : 'English';
      btn.setAttribute('lang', l === 'en' ? 'bn' : 'en');
      btn.setAttribute('aria-label', l === 'en' ? 'বাংলায় দেখুন' : 'View in English');
    }
  }
  var start = saved() || ((navigator.language || '').toLowerCase().indexOf('bn') === 0 ? 'bn' : 'en');
  apply(start);
  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-lang'));
    var btn = document.querySelector('.lang-toggle');
    if (btn) btn.addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'en' ? 'bn' : 'en';
      apply(next); save(next);
    });
    var menu = document.querySelector('.menu-toggle'), nav = document.getElementById('site-nav');
    if (menu && nav) menu.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var y = document.querySelectorAll('.year');
    for (var i = 0; i < y.length; i++) y[i].textContent = new Date().getFullYear();
  });
})();
