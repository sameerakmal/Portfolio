// Runs before the page is painted. The toggle also works before React hydrates
// or when a client bundle fails to load.
export const themeScript = `(() => {
  const root = document.documentElement;
  let preference;
  try { preference = localStorage.getItem('sameer-theme'); } catch {}
  const apply = () => {
    root.dataset.theme = preference === 'dark' ? 'dark' : 'light';
    const dark = root.dataset.theme === 'dark';
    document.querySelectorAll('.theme-toggle').forEach(button => {
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    });
    window.dispatchEvent(new Event('theme-change'));
  };
  apply();
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element) || !event.target.closest('.theme-toggle')) return;
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('sameer-theme', preference); } catch {}
    apply();
  });
  window.addEventListener('storage', event => {
    if (event.key !== 'sameer-theme' && event.key !== null) return;
    try { preference = localStorage.getItem('sameer-theme'); } catch {}
    apply();
  });
})();`;
