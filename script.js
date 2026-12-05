// 日本語 / English 切り替え
(() => {
  'use strict';
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* optional */ } };
  const buttons = document.querySelectorAll('[data-lang]');
  function setLanguage(value) {
    const lang = value === 'en' ? 'en' : 'ja';
    document.body.classList.toggle('lang-en', lang === 'en');
    document.documentElement.lang = lang;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    return lang;
  }
  buttons.forEach(b => b.addEventListener('click', () => save('portfolio-language', setLanguage(b.dataset.lang))));
  setLanguage(read('portfolio-language'));
})();

// ライト / ダーク切り替え（初期値は <head> 内のスクリプトで適用）
(() => {
  'use strict';
  const root = document.documentElement, button = document.querySelector('.theme-toggle');
  if (!button) return;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (system.matches ? 'dark' : 'light');
  const show = () => { const dark = current() === 'dark'; button.textContent = dark ? '☀' : '☾'; button.setAttribute('aria-pressed', String(dark)); button.title = dark ? 'ライトモード / Light mode' : 'ダークモード / Dark mode'; };
  button.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('brutal-theme', next); } catch { /* optional */ }
    show();
  });
  system.addEventListener('change', show);
  show();
})();
