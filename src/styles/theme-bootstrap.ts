// Run before the first paint and before Docusaurus reads the local preference.
export const themeBootstrap = `(() => {
  const value = document.cookie.split('; ').find(entry => entry.startsWith('niko-theme='))?.slice(11);
  const shared = value === 'light' || value === 'dark' || value === 'system';
  let theme = shared ? value : 'system';
  try {
    if (shared) {
      if (theme === 'system') localStorage.removeItem('theme');
      else localStorage.setItem('theme', theme);
    } else {
      const stored = localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark') theme = stored;
    }
  } catch {}
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.themeChoice = theme;
  document.documentElement.dataset.theme = theme === 'system' ? (dark ? 'dark' : 'light') : theme;
})();`;
