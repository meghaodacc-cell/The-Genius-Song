(function () {
  var hb = document.getElementById('hb');
  var mm = document.getElementById('mm');

  function toggleMenu(forceOpen) {
    if (!hb || !mm) return;
    var isOpen = typeof forceOpen === 'boolean' ? forceOpen : !mm.classList.contains('open');
    mm.classList.toggle('open', isOpen);
    hb.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    hb.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  if (hb && mm) {
    hb.addEventListener('click', function () {
      toggleMenu();
    });

    hb.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleMenu();
      }
    });

    mm.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggleMenu(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mm.classList.contains('open')) {
        toggleMenu(false);
      }
    });
  }

  document.querySelectorAll('.fq').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.fi');
      if (!item) return;
      var willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });
})();
