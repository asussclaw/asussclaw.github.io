(function () {
  var button = document.getElementById('siteMobileMenuButton');
  var menu = document.getElementById('siteMobileMenu');
  if (!button || !menu) return;
  button.setAttribute('aria-expanded', 'false');
  function closeMenu() {
    menu.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = '&#9776;';
  }
  button.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    button.innerHTML = open ? '&#10005;' : '&#9776;';
  });
  Array.prototype.forEach.call(menu.querySelectorAll('a'), function (link) {
    link.addEventListener('click', closeMenu);
  });
}());
