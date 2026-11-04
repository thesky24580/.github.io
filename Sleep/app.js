(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.language-toggle');
  const preferred = localStorage.getItem('sleep-snore-tracker-language');
  const initial = preferred === 'zh-CN' ? 'zh-CN' : 'en';

  function applyLanguage(language) {
    const chinese = language === 'zh-CN';
    root.lang = language;
    document.title = chinese ? root.dataset.pageTitleZh : root.dataset.pageTitleEn;
    document.querySelectorAll('[data-en][data-zh]').forEach((element) => {
      element.textContent = chinese ? element.dataset.zh : element.dataset.en;
    });
    document.querySelectorAll('[data-language]').forEach((panel) => {
      panel.hidden = panel.dataset.language !== (chinese ? 'zh' : 'en');
    });
    toggle.setAttribute('aria-pressed', String(chinese));
    toggle.setAttribute('aria-label', chinese ? 'Switch to English' : '切换到中文');
    localStorage.setItem('sleep-snore-tracker-language', language);
  }

  toggle.addEventListener('click', () => applyLanguage(root.lang === 'zh-CN' ? 'en' : 'zh-CN'));
  document.querySelector('#year').textContent = new Date().getFullYear();
  applyLanguage(initial);
})();
