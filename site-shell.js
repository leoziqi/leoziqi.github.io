(function () {
  const items = [
    ['home', 'index.html', 'Home'],
    ['research', 'research.html', 'Research'],
    ['questions', 'questions.html', 'Questions I ask myself'],
    ['projects', 'projects.html', 'Projects'],
    ['experience', 'experience.html', 'Experience &amp; skills'],
    ['education', 'education.html', 'Education']
  ];

  function currentPage() {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    const map = {
      'index.html': 'home',
      'research.html': 'research',
      'questions.html': 'questions',
      'projects.html': 'projects',
      'experience.html': 'experience',
      'education.html': 'education'
    };
    return map[file] || '';
  }

  function header() {
    const current = currentPage();
    const links = items.map(([key, href, label]) =>
      `<a href="${href}"${key === current ? ' aria-current="page"' : ''}>${label}</a>`
    ).join('');
    return `<header class="site-header"><div class="site-shell site-nav"><a class="site-name" href="index.html">Ziqi Li</a><nav class="nav-links" aria-label="Main navigation">${links}<button type="button" class="site-theme-toggle" id="site-theme-toggle" aria-label="Switch to dark mode">Dark mode</button></nav></div></header>`;
  }

  function footer() {
    return `<footer class="site-footer"><div class="site-shell footer-row"><div>© 2026 Ziqi Li</div><div class="footer-links"><a href="photography.html">Photography</a><a href="https://mapmyvisitors.com/web/1c7tf" target="_blank" rel="noopener">Visitor Map</a><a href="mailto:ziqi.li@u.nus.edu">Email</a><a href="https://github.com/leoziqi" target="_blank" rel="noopener">GitHub</a><a href="https://www.linkedin.com/in/ziqi-li-nusee/?locale=en" target="_blank" rel="noopener">LinkedIn</a></div></div></footer>`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('site-nav');
    const foot = document.getElementById('site-footer');
    if (nav) nav.innerHTML = header();
    if (foot) foot.innerHTML = footer();
    const toggle = document.getElementById('site-theme-toggle');
    if (toggle) {
      let saved;
      try { saved = localStorage.getItem('theme'); } catch (_) {}
      const system = window.matchMedia('(prefers-color-scheme: dark)');
      const apply = (theme) => {
        document.documentElement.dataset.theme = theme;
        toggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
        toggle.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
      };
      apply(saved || (system.matches ? 'dark' : 'light'));
      toggle.addEventListener('click', () => {
        saved = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('theme', saved); } catch (_) {}
        apply(saved);
      });
      system.addEventListener('change', (event) => { if (!saved) apply(event.matches ? 'dark' : 'light'); });
    }
  });
})();
