/* БезВышки — light/dark theme toggle. Loaded in <head> to avoid FOUC. */
(function () {
  try {
    if (localStorage.getItem('bvTheme') === 'light') document.documentElement.classList.add('light');
  } catch (e) {}

  var ICONS =
    '<svg class="moon h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
    '<svg class="sun h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function inject() {
    if (document.getElementById('themeToggle')) return;
    var b = document.createElement('button');
    b.id = 'themeToggle';
    b.type = 'button';
    b.className = 'theme-toggle';
    b.setAttribute('aria-label', 'Переключить светлую или тёмную тему');
    b.setAttribute('title', 'Светлая / тёмная тема');
    b.innerHTML = ICONS;
    b.addEventListener('click', function () {
      var light = document.documentElement.classList.toggle('light');
      try { localStorage.setItem('bvTheme', light ? 'light' : 'dark'); } catch (e) {}
    });
    document.body.appendChild(b);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
