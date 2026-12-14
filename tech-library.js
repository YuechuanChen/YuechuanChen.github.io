const techDetailURL = new URL('tech/note/index.html',document.currentScript.src)
const techLabels = {
  field:['领域','Field','分野'], topic:['专题','Topic','テーマ'], type:['类型','Type','種類'],
  search:['搜索标题、正文或来源','Search titles, notes or sources','タイトル・本文・出典を検索'],
  all:['全部','All','すべて'], latest:['最近更新','Recent updates','最近の更新'],
  empty:['没有匹配的笔记。','No matching notes.','該当するノートはありません。'],
  unpublished:['暂无公开笔记。','No notes published yet.','まだノートは公開されていません。'],
  micro:['微电子与集成电路','Microelectronics and ICs','マイクロエレクトロニクス・IC'],
  ai:['AI 与计算机','AI and Computing','AI・コンピュータ'],
  engineering:['工程实践','Engineering','エンジニアリング'],
  semiconductor:['半导体物理','Semiconductor Physics','半導体物理'],
  digital:['数字电路设计','Digital Circuit Design','デジタル回路設計'],
  analog:['模拟集成电路设计','Analog IC Design','アナログIC設計'],
  llm:['LLM 推理','LLM Inference','LLM推論'],
  agent:['智能体','Agents','エージェント'],
  embedded:['嵌入式开发','Embedded Development','組み込み開発'],
  course:['课程笔记','Course note','講義ノート'], paper:['论文笔记','Paper note','論文ノート'],
  clipping:['摘录与点评','Clipping and commentary','引用とコメント'],
  practice:['实践记录','Practice log','実践記録']
}

function updateTechLibrary(lang) {
  const root = document.querySelector('[data-tech-library]')
  const index = {zh:0,en:1,ja:2}[lang]
  const label = key => techLabels[key]?.[index] || key
  const make = (tag, text) => {
    const element = document.createElement(tag)
    if (text !== undefined) element.textContent = text
    return element
  }

  const selected = Object.fromEntries([...root.querySelectorAll('select,input')].map(element => [element.name,element.value]))
  const form = make('div')
  form.className = 'tech-filters'
  const search = make('input')
  search.type = 'search'
  search.name = 'search'
  search.value = selected.search || ''
  search.placeholder = label('search')
  search.setAttribute('aria-label',label('search'))
  form.append(search)
  const filters = {}
  for (const key of ['field','topic','type']) {
    const wrapper = make('label',label(key))
    const select = make('select')
    select.name = key
    filters[key] = select
    wrapper.append(select)
    form.append(wrapper)
  }

  function setOptions(select,keys,value) {
    select.replaceChildren(new Option(label('all'),''))
    for (const key of new Set(keys)) select.add(new Option(label(key),key))
    select.value = keys.includes(value) ? value : ''
  }
  setOptions(filters.field,techNotes.map(note => note.field),selected.field)
  setOptions(filters.type,techNotes.map(note => note.type),selected.type)
  function updateTopics(value) {
    const eligible = techNotes.filter(note => !filters.field.value || note.field === filters.field.value)
    setOptions(filters.topic,eligible.map(note => note.topic),value)
  }
  updateTopics(selected.topic)

  const heading = make('h3',label('latest'))
  const status = make('span')
  status.setAttribute('aria-live','polite')
  const results = make('div')
  const ordered = [...techNotes].sort((a,b) => b.date.localeCompare(a.date))
  const dateFormat = new Intl.DateTimeFormat({zh:'zh-CN',en:'en',ja:'ja'}[lang], {
    dateStyle:'long',
    timeZone:'UTC'
  })
  function render() {
    const query = search.value.trim().toLowerCase()
    results.replaceChildren()
    let count = 0
    let currentDay, dayGroup
    for (const note of ordered) {
      if (Object.entries(filters).some(([key,select]) => select.value && note[key] !== select.value)) continue
      const meta = [label(note.field),label(note.topic),label(note.type),note.source[index]]
      if (![...meta,note.title[index],note.body[index]].join(' ').toLowerCase().includes(query)) continue
      count++
      if (note.date !== currentDay) {
        currentDay = note.date
        dayGroup = make('div')
        dayGroup.className = 'tech-day'
        const heading = make('h4')
        const date = make('time',dateFormat.format(new Date(currentDay)))
        date.dateTime = currentDay
        heading.append(date)
        dayGroup.append(heading)
        results.append(dayGroup)
      }
      const card = make('a')
      card.className = 'tech-note'
      const detail = new URL(techDetailURL)
      if (detail.protocol !== 'file:') detail.pathname = detail.pathname.replace(/index\.html$/,'')
      detail.searchParams.set('id',note.slug)
      card.href = detail.href
      const tags = make('div')
      tags.className = 'tech-tags'
      for (const item of meta.slice(0,3)) tags.append(make('span',item))
      card.append(make('h5',note.title[index]),tags)
      dayGroup.append(card)
    }
    status.textContent = String(count)
    if (!count) results.append(make('p',label(techNotes.length ? 'empty' : 'unpublished')))
  }

  filters.field.addEventListener('change',() => updateTopics(filters.topic.value))
  form.addEventListener('change',render)
  search.addEventListener('input',render)
  heading.append(status)
  root.replaceChildren(form,heading,results)
  render()
}

let noteContentRequest
let noteLanguage

async function renderTechNote(lang) {
  noteLanguage = lang
  const root = document.querySelector('[data-tech-note]')
  const id = new URLSearchParams(location.search).get('id')
  const note = techNotes.find(item => item.slug === id)
  const index = {zh:0,en:1,ja:2}[lang]
  const title = root.querySelector('h1')
  const article = root.querySelector('.tech-article')
  title.textContent = note?.title[index] || ['找不到笔记','Note not found','ノートが見つかりません'][index]
  document.title = title.textContent + ' · Tech Notes'
  article.hidden = !note
  if (!note) return

  const tags = article.querySelector('.tech-tags')
  tags.replaceChildren()
  for (const key of [note.field,note.topic,note.type]) {
    const tag = document.createElement('span')
    tag.textContent = techLabels[key]?.[index] || key
    tags.append(tag)
  }
  const date = article.querySelector('time')
  date.dateTime = note.date
  date.textContent = note.date
  const source = article.querySelector('.tech-source')
  source.textContent = note.source[index] ? ' · '+note.source[index] : ''
  const body = article.querySelector('.tech-body')
  const photos = article.querySelector('.tech-photos')
  photos.replaceChildren()
  if (note.cover) {
    const figure = document.createElement('figure')
    const photo = document.createElement('img')
    photo.src = new URL(note.cover,techDetailURL)
    photo.alt = note.coverAlt || ''
    figure.append(photo)
    photos.append(figure)
  }
  const status = article.querySelector('.tech-load-status')
  try {
    noteContentRequest ||= fetch(note.url).then(response => {
      if (!response.ok) throw new Error('Unable to load note')
      return response.json()
    }).catch(error => {
      noteContentRequest = undefined
      throw error
    })
    const content = await noteContentRequest
    if (lang !== noteLanguage) return
    // Jekyll renders Markdown from the site's own public content collection.
    body.innerHTML = content[lang]?.trim() || content.en
    status.textContent = ''
  } catch {
    if (lang === noteLanguage) {
      status.textContent = ['加载笔记失败，请刷新重试。','Could not load the note. Refresh to try again.','ノートを読み込めませんでした。再読み込みしてください。'][index]
    }
  }
}
