// Adds the "Menu" button shown on narrow screens
(function () {
  var nav = document.querySelector('nav');
  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'menu-toggle';

  function set(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? '✕ Close' : '☰ Menu';
  }

  button.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  nav.prepend(button);
  nav.classList.add('collapsible');
  set(false);
})();
