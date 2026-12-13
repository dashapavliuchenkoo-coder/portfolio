/* Роутер по хэшу, «Подробнее», навигация по якорям, контакты. */
(function () {
  // ↓↓↓ ЗАМЕНИТЕ на свои ссылки ↓↓↓
  var EMAILS = ['dasha.pavliuchenkoo@gmail.com'];
  var CONTACTS = {
    email: '',     // (почта — см. EMAILS ниже)
    telegram: 'https://t.me/sqwytbb',
    resume: 'resume.pdf'     // например 'assets/resume.pdf'
  };

  var PAGES = ['home', 'sportmaster', 'tutors', 'coffee'];

  function currentPage() {
    var h = (location.hash || '#home').replace('#', '');
    return PAGES.indexOf(h) > -1 ? h : 'home';
  }

  function show(first) {
    var p = currentPage();
    document.documentElement.setAttribute('data-page', p);
    PAGES.forEach(function (id) {
      var el = document.getElementById('page-' + id);
      if (el) el.classList.toggle('on', id === p);
    });
    var titles = {
      home: 'Дарья Швецова — продуктовый дизайнер',
      sportmaster: 'Спортмастер — Дарья Швецова',
      tutors: 'Приложение для репетиторов — Дарья Швецова',
      coffee: 'Предзаказ в приложении кофейни — Дарья Швецова'
    };
    document.title = titles[p];
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  function goTo(kind) {
    var page = document.getElementById('page-' + currentPage());
    var el = page && page.querySelector('[data-sec="' + kind + '"]');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.addEventListener('click', function (e) {
    var go = e.target.closest('[data-go]');
    if (go) { e.preventDefault(); goTo(go.getAttribute('data-go')); return; }

    var more = e.target.closest('.more');
    if (more) {
      var target = document.getElementById(more.getAttribute('aria-controls'));
      var open = more.getAttribute('aria-expanded') === 'true';
      more.setAttribute('aria-expanded', String(!open));
      if (target) target.hidden = open;
    }
  });

  document.querySelectorAll('[data-contact]').forEach(function (a) {
    var key = a.getAttribute('data-contact');
    if (key === 'email' && EMAILS.length === 1) {
      a.setAttribute('href', 'mailto:' + EMAILS[0]);
      return;
    }
    if (key === 'email') {
      var menu = null;
      a.setAttribute('href', '#');
      a.setAttribute('aria-haspopup', 'true');
      a.setAttribute('aria-expanded', 'false');
      a.addEventListener('click', function (e) {
        e.preventDefault();
        if (menu) { menu.remove(); menu = null; a.setAttribute('aria-expanded', 'false'); return; }
        menu = document.createElement('div');
        menu.className = 'mailpick';
        EMAILS.forEach(function (m) {
          var l = document.createElement('a');
          l.href = 'mailto:' + m; l.textContent = m;
          menu.appendChild(l);
        });
        a.insertAdjacentElement('afterend', menu);
        a.setAttribute('aria-expanded', 'true');
      });
      return;
    }
    var v = CONTACTS[key];
    if (v) {
      a.setAttribute('href', v);
      if (/^https?:/.test(v)) { a.target = '_blank'; a.rel = 'noopener'; }
    } else {
      a.setAttribute('href', '#');
      a.addEventListener('click', function (e) { e.preventDefault(); });
    }
  });

  window.addEventListener('hashchange', function () { show(false); });
  show(true);
})();
