// Theme toggle
document.getElementById('theme-toggle').addEventListener('click', function () {
  var root = document.documentElement;
  var dark = root.dataset.theme === 'dark';
  if (dark) delete root.dataset.theme; else root.dataset.theme = 'dark';
  localStorage.setItem('theme', dark ? 'light' : 'dark');
});

document.getElementById('year').textContent = new Date().getFullYear();

// Highlight the section currently in view in the sidebar index
var links = document.querySelectorAll('.index a');
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (!e.isIntersecting) return;
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
  });
}, { rootMargin: '-30% 0px -60% 0px' });
document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
