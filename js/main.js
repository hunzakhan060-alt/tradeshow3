document.addEventListener('DOMContentLoaded', function () {
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // FAQ accordion (progressive enhancement — content is fully visible without JS)
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('h3');
    var a = item.querySelector('p');
    if (!q || !a) return;
    q.style.cursor = 'pointer';
  });
});
