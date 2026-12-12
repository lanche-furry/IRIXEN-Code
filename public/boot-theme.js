      // Paint the right canvas before the module bundle runs. The real theme
      // lives in the config file; ui/theme.ts caches the resolved base here so
      // the window never flashes the wrong colour.
      try {
        var t = window.__IRIXEN_THEME || localStorage.getItem('irixen.theme');
        if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t;
      } catch (e) {}
      window.__irixenSplashStart = performance.now();
