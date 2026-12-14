function setupLanguages(update) {
  const buttons = document.querySelectorAll('button[data-lang]')
  function apply(lang) {
    if (!['en','zh','ja'].includes(lang)) lang = 'en'
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang
    document.querySelector('.lang-toggle')?.setAttribute('aria-label', {en:'Language',zh:'语言',ja:'言語'}[lang])
    for (const button of buttons) {
      const active = button.dataset.lang === lang
      button.classList.toggle('active',active)
      button.setAttribute('aria-pressed',String(active))
    }
    update(lang)
  }
  for (const button of buttons) {
    button.onclick = () => {
      apply(button.dataset.lang)
      try { localStorage.setItem('yc-lang',button.dataset.lang) } catch {}
    }
  }
  function restore() {
    let lang = 'en'
    try { lang = localStorage.getItem('yc-lang') || lang } catch {}
    apply(lang)
  }
  restore()
  window.addEventListener('pageshow',event => { if (event.persisted) restore() })
  window.addEventListener('storage',event => { if (event.key === 'yc-lang') restore() })
}
