const techDetailURL = new URL('tech/note/index.html',document.currentScript.src)
const techLabels = {
  field:['领域','Field','分野'], topic:['专题','Topic','テーマ'], type:['类型','Type','種類'],
  search:['搜索标题、正文或来源','Search titles, notes or sources','タイトル・本文・出典を検索'],
  all:['全部','All','すべて'], latest:['最近更新','Recent updates','最近の更新'],
  empty:['没有匹配的笔记。','No matching notes.','該当するノートはありません。'],
  demo:['示例内容','Sample content','サンプル'],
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

const techNotes = [
  {slug:'pn-junction',field:'micro',topic:'semiconductor',type:'course',date:'2026-12-14',source:['课程整理示例','Course example','講義の例'],
   title:['PN 结的耗尽区宽度','Depletion width of a PN junction','PN接合の空乏層幅'],
   body:['先画空间电荷分布，再用泊松方程得到电场和电势。反向电压增大时，耗尽区变宽。','Sketch the space-charge distribution, then use Poisson’s equation to obtain the electric field and potential. Increasing the reverse bias widens the depletion region.','空間電荷分布を描き、ポアソン方程式から電界と電位を求める。逆バイアスを大きくすると空乏層が広がる。']},
  {slug:'kv-cache',field:'ai',topic:'llm',type:'paper',date:'2026-12-13',source:['arXiv 论文条目示例','Example arXiv entry','arXiv論文の例'],
   title:['KV Cache 阅读提纲','Reading outline for KV Cache','KVキャッシュの読書メモ'],
   body:['阅读时分别记录缓存占用、首 token 延迟和逐 token 延迟。比较结果之前，先确认模型、序列长度和批大小。','Track cache memory, time to first token and time per output token separately. Check the model, sequence length and batch size before comparing results.','キャッシュ容量、初回トークンまでの時間、出力トークンごとの時間を分けて記録する。比較前にモデル、系列長、バッチサイズを確認する。']},
  {slug:'agent-tool-logs',field:'ai',topic:'agent',type:'clipping',date:'2026-12-12',source:['X 经验帖条目示例','Example X post entry','X投稿の例'],
   title:['记录智能体工具调用的三个字段','Three fields for logging agent tool calls','ツール呼び出しで記録する三項目'],
   body:['保存工具名、输入参数和返回结果。点评可以单独写自己会如何复现，之后再关联实践记录。','Save the tool name, input arguments and result. Use the commentary to describe how you would reproduce the finding, then link a practice log.','ツール名、引数、戻り値を保存する。コメントには再現方法を記し、後から実践記録を関連付ける。']},
  {slug:'setup-hold',field:'micro',topic:'digital',type:'course',date:'2026-12-11',source:['课程整理示例','Course example','講義の例'],
   title:['用时序图理解建立时间和保持时间','Setup and hold time on a timing diagram','タイミング図で理解するセットアップ時間とホールド時間'],
   body:['以采样边沿为中心，标出数据必须保持稳定的前后两个区间。','Mark the intervals before and after the sampling edge during which data must remain stable.','サンプリングエッジの前後に、データが安定しているべき区間を示す。']},
  {slug:'common-source',field:'micro',topic:'analog',type:'course',date:'2026-12-10',source:['课程整理示例','Course example','講義の例'],
   title:['共源放大器的小信号增益','Small-signal gain of a common-source amplifier','ソース接地増幅器の小信号利得'],
   body:['画出小信号等效电路，再区分跨导和输出电阻对电压增益的影响。','Draw the small-signal equivalent circuit and separate the effects of transconductance and output resistance on gain.','小信号等価回路を描き、相互コンダクタンスと出力抵抗が電圧利得に与える影響を分けて考える。']},
  {slug:'serial-packet-loss',field:'engineering',topic:'embedded',type:'practice',date:'2026-12-09',source:['实验记录示例','Lab example','実験の例'],
   title:['用帧序号定位串口丢包','Tracing serial packet loss with sequence numbers','連番でシリアル通信の欠落を調べる'],
   body:['给每帧加序号，同时在收发两端记录。通过连续缺号和时间戳缩小排查范围。','Number every frame and log it at both ends. Use gaps and timestamps to narrow down where packets were lost.','フレームに連番を付け、送受信側で記録する。欠番とタイムスタンプで調査範囲を絞る。']}
]

function updateTechLibrary(lang) {
  const root = document.querySelector('[data-tech-library]')
  const index = {zh:0,en:1,ja:2}[lang]
  const label = key => techLabels[key][index]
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
    if (!count) results.append(make('p',label('empty')))
  }

  filters.field.addEventListener('change',() => updateTopics(filters.topic.value))
  form.addEventListener('change',render)
  search.addEventListener('input',render)
  heading.append(status)
  root.replaceChildren(make('p',label('demo')),form,heading,results)
  render()
}

function renderTechNote(lang) {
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
    tag.textContent = techLabels[key][index]
    tags.append(tag)
  }
  const date = article.querySelector('time')
  date.dateTime = note.date
  date.textContent = note.date
  article.querySelector('.tech-source').textContent = note.source[index]
  article.querySelector('.tech-body').textContent = note.body[index]
  const photos = article.querySelector('.tech-photos')
  photos.replaceChildren()
  for (const image of note.images || []) {
    const figure = document.createElement('figure')
    const photo = document.createElement('img')
    photo.src = new URL(image.src,techDetailURL)
    photo.alt = image.alt[index]
    figure.append(photo)
    if (image.caption) {
      const caption = document.createElement('figcaption')
      caption.textContent = image.caption[index]
      figure.append(caption)
    }
    photos.append(figure)
  }
  article.querySelector('figure').hidden = note.slug !== 'pn-junction'
}
