    const themeToggle = document.getElementById('themeToggle');
    function applyTheme(theme) {
      document.documentElement.dataset.theme = theme;
      const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.title = label;
    }
    applyTheme(document.documentElement.dataset.theme);
    themeToggle.hidden = false;
    themeToggle.addEventListener('click', () => {
      themePreference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(themePreference);
      try { localStorage.setItem('portfolio-theme', themePreference); } catch {}
    });
    systemTheme.addEventListener('change', event => {
      if (!themePreference) applyTheme('light');
    });

    const menu = document.getElementById('navMenu');
    const menuButton = document.getElementById('hamburger');

    function setMenu(open) {
      menu.classList.toggle('open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    function toggleMenu() {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    }

    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });
    window.matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Content stays visible without JavaScript or when motion is reduced.
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
      document.documentElement.classList.add('motion-ready');
      document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
    }

    function scrollToTop() {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }

    const backTop = document.getElementById('backTop');
    function updateScrollState() {
      backTop.classList.toggle('visible', window.scrollY > 400);
    }
    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
