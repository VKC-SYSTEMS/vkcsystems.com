// Expands and collapses the Previous Projects list on /projects.
// Kept as a static file because the site's CSP blocks inline scripts.
(function () {
  var toggle = document.getElementById('previous-projects-toggle');
  if (!toggle) return;
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    document.querySelectorAll('.previous-extra').forEach(function (el) {
      el.classList.toggle('hidden', !open);
    });
    toggle.querySelector('span').textContent = open ? toggle.dataset.less : toggle.dataset.more;
    toggle.querySelector('svg').classList.toggle('rotate-180', open);
  });
})();
