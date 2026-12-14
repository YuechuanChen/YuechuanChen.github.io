function createMomentCalendar(control) {
  const input = control.querySelector('input')
  const trigger = control.querySelector('button')
  const popup = control.querySelector('.date-popup')
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date())
  let month
  let language
  const words = {
    en:['YYYY-MM-DD','Previous month','Next month','Today','Clear'],
    zh:['年-月-日','上个月','下个月','今天','清除'],
    ja:['年-月-日','前月','翌月','今日','クリア']
  }
  function close(restoreFocus = false) {
    popup.hidden = true
    trigger.setAttribute('aria-expanded','false')
    if (restoreFocus) trigger.focus()
  }
  function choose(value) {
    input.value = value
    close(true)
    render()
  }
  function render() {
    const [placeholder,previous,next,now,clear] = words[language]
    const locale = {en:'en-US',zh:'zh-CN',ja:'ja-JP'}[language]
    const format = options => new Intl.DateTimeFormat(locale,{timeZone:'UTC',...options})
    trigger.textContent = input.value
      ? format({dateStyle:'medium'}).format(new Date(input.value))
      : placeholder
    if (popup.hidden) return
    function button(text, action, label) {
      const element = document.createElement('button')
      element.type = 'button'
      element.textContent = text
      if (label) element.setAttribute('aria-label',label)
      element.onclick = action
      return element
    }
    function move(offset) {
      month.setUTCMonth(month.getUTCMonth()+offset)
      render()
      const arrow = popup.querySelector(offset < 0 ? 'button' : '.date-next')
      arrow.focus()
    }
    const header = document.createElement('div')
    header.className = 'date-month'
    const right = button('›',() => move(1),next)
    right.className = 'date-next'
    header.append(button('‹',() => move(-1),previous),format({year:'numeric',month:'long'}).format(month),right)
    const grid = document.createElement('div')
    grid.className = 'date-grid'
    for (let day = 1; day <= 7; day++) {
      const heading = document.createElement('span')
      heading.textContent = format({weekday:'short'}).format(new Date(Date.UTC(2024,0,day)))
      grid.append(heading)
    }
    for (let i = 0; i < (month.getUTCDay()+6)%7; i++) grid.append(document.createElement('span'))
    const year = month.getUTCFullYear()
    const number = month.getUTCMonth()
    const last = new Date(Date.UTC(year,number+1,0)).getUTCDate()
    for (let day = 1; day <= last; day++) {
      const date = new Date(Date.UTC(year,number,day))
      const value = date.toISOString().slice(0,10)
      const item = button(String(day),() => choose(value),format({dateStyle:'full'}).format(date))
      item.setAttribute('aria-pressed',String(value === input.value))
      grid.append(item)
    }
    const actions = document.createElement('div')
    actions.className = 'date-actions'
    actions.append(button(now,() => choose(today)),button(clear,() => choose('')))
    popup.replaceChildren(header,grid,actions)
  }
  trigger.onclick = () => {
    if (!popup.hidden) return close(true)
    month = new Date((input.value || today).slice(0,7)+'-01')
    popup.hidden = false
    trigger.setAttribute('aria-expanded','true')
    render()
    const activeDay = popup.querySelector('[aria-pressed="true"]') || popup.querySelector('.date-grid button')
    activeDay.focus()
  }
  control.addEventListener('keydown',event => {
    if (event.key === 'Escape' && !popup.hidden) {
      event.preventDefault()
      close(true)
    }
  })
  control.addEventListener('focusout',event => {
    if (event.relatedTarget && !control.contains(event.relatedTarget)) close()
  })
  document.addEventListener('click',event => {
    if (!event.composedPath().includes(control)) close()
  })
  return {
    setLanguage(lang) {
      language = lang
      render()
    },
    reset() {
      input.value = ''
      close()
      render()
    }
  }
}
