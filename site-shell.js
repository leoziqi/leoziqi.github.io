(function () {
  const items = [
    ['home', 'index.html', 'Home'],
    ['research', 'research.html', 'Research'],
    ['projects', 'projects.html', 'Projects'],
    ['experience', 'experience.html', 'Experience'],
    ['education', 'education.html', 'Education']
  ];

  function currentPage() {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    const map = {
      'index.html': 'home',
      'research.html': 'research',
      'projects.html': 'projects',
      'experience.html': 'experience',
      'education.html': 'education'
    };
    return map[file] || 'home';
  }

  function header() {
    const current = currentPage();
    const links = items.map(([key, href, label]) =>
      `<a href="${href}"${key === current ? ' aria-current="page"' : ''}>${label}</a>`
    ).join('');
    return `<header class="site-header"><div class="site-shell site-nav"><a class="site-name" href="index.html">Ziqi Li</a><nav class="nav-links" aria-label="Main navigation">${links}</nav></div></header>`;
  }

  function footer() {
    return `<footer class="site-footer"><div class="site-shell footer-row"><div>© 2026 Ziqi Li</div><div class="footer-links"><a href="mailto:ziqi.li@u.nus.edu">Email</a><a href="https://github.com/leoziqi" target="_blank" rel="noopener">GitHub</a><a href="https://www.linkedin.com/in/ziqi-li-nusee/?locale=en" target="_blank" rel="noopener">LinkedIn</a></div></div></footer>`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('site-nav');
    const foot = document.getElementById('site-footer');
    if (nav) nav.innerHTML = header();
    if (foot) foot.innerHTML = footer();
  });
})();
