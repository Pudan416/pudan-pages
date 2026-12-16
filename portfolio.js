const el = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const mode = el('.toggle')
const filters = el('.filters')
const brief = el('#brief')
const text = el('#brief pre')
const human = el('#tiles') || el('#human-view')
let key = 'all', agent = false
function update() {
  mode.hidden = false
  document.body.classList.toggle('agent', agent)
  human.hidden = agent
  brief.hidden = !agent
  for (const audio of all('audio')) if (agent) audio.pause()
  el('#mode-human').setAttribute('aria-pressed',String(!agent))
  el('#mode-agent').setAttribute('aria-pressed',String(agent))
  el('#status').textContent = ''
  all('header a, footer a, .case-intro a:not(.outlink), .hero a, .toolbar a').forEach(a=>{
    if (a.origin === location.origin && !a.pathname.startsWith('/privacy/') && a.pathname.endsWith('/')) a.href=a.href.split('#')[0]+(agent?'#agent':'')
  })
  if (!filters) return
  filters.hidden = false
  all('[data-key]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.key===key)))
  const fits = a => key === 'all' || a.dataset.group.split(' ').includes(key)
  all('[data-group]:not(template)').forEach(a => { a.hidden = !fits(a) })
  const items = all('template[data-group]').filter(fits)
  el('#count').textContent = items.length
  text.textContent = [el('#bio'), ...items].map(t=>t.content.textContent).join('\n\n')+'\n'
}
function restore() {
  const parts=location.hash.slice(1).split('/')
  agent=parts[0]==='agent'
  key=all('[data-key]').some(a=>a.dataset.key===parts[1])?parts[1]:'all'
  update()
}
function choose(view, group) {
  const switched = view !== agent
  agent=view; key=group
  const dest=(agent?'#agent':(key==='all'?'':'#human'))+(key==='all'?'':'/'+key)
  if (location.hash!==dest) history.pushState(null,'',location.href.split('#')[0]+dest)
  update()
  window.scrollTo(0,0)
  if (switched) {
    window.trackPortfolioEvent?.(agent ? 'switch_to_agent' : 'switch_to_human', {
      project_filter: key
    })
  }
}
el('#mode-human').onclick=()=>choose(false,key)
el('#mode-agent').onclick=()=>choose(true,key)
all('[data-key]').forEach(a=>a.onclick=()=>choose(agent,a.dataset.key))
window.addEventListener('hashchange',restore)
all('audio').forEach(el=>el.onplay=()=>all('audio').forEach(a=>{if(a!==el)a.pause()}))
el('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(text.textContent);el('#status').textContent='Copied'}
  catch {
    const range=document.createRange()
    range.selectNodeContents(text)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    el('#status').textContent='Text selected. Press ⌘C or Ctrl+C.'
  }
}
el('#save').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text.textContent],{type:'text/markdown'}))
  a.download=document.body.dataset.file.replace('.md',(key==='all'?'':'-'+key)+'.md')
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  window.trackPortfolioEvent?.('markdown_download', {
    file_name: a.download,
    project_filter: key
  })
}
restore()

// One active preview at a time. Keep every poster in place until video plays.
function setupPreviews() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const visible = new Set()
  let hovered, focused, active
  function sync() {
    const next = !document.hidden && !reduced.matches && !agent &&
      [hovered, focused].find(card => visible.has(card) && !card.closest('[hidden]'))
    if (next === active) return
    if (active) {
      active.classList.remove('preview')
      active.dispatchEvent(new Event('previewend'))
      const video = active.querySelector('video')
      if (video) {
        video.pause()
        video.classList.remove('playing')
      }
    }
    active = next
    if (!active) return
    active.classList.add('preview')
    active.dispatchEvent(new Event('previewstart'))
    const video = active.querySelector('video')
    if (video) {
      if (!video.src) video.src = video.dataset.src
      video.muted = true
      video.play().catch(() => video.classList.remove('playing'))
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target)
      else visible.delete(entry.target)
    }
    sync()
  })
  for (const card of all('#tiles .primary')) {
    observer.observe(card)
    card.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch') { hovered = card; sync() }
    })
    card.addEventListener('pointerleave', () => { hovered = null; sync() })
    card.addEventListener('focus', () => {
      if (card.matches(':focus-visible')) { focused = card; sync() }
    })
    card.addEventListener('blur', () => { focused = null; sync() })
    const video = card.querySelector('video')
    if (video) video.addEventListener('playing', () => {
      if (active === card) video.classList.add('playing')
    })
  }
  reduced.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  window.addEventListener('pagehide', () => { hovered = focused = null; sync() })
}
if (filters) setupPreviews()

// Restore the grid on a return from a case, including the active filter.
try {
  if (filters) {
    sessionStorage.removeItem('portfolio-grid')
    el('#tiles').addEventListener('click', event => {
      const card = event.target.closest('a.primary')
      if (card && card.origin === location.origin && !event.metaKey && !event.ctrlKey)
        sessionStorage.setItem('portfolio-grid', JSON.stringify({hash:location.hash, y:scrollY}))
    })
    const back = sessionStorage.getItem('portfolio-return')
    if (back) {
      sessionStorage.removeItem('portfolio-return')
      const {hash, y} = JSON.parse(back)
      document.fonts.ready.then(() => {
        if (hash === location.hash) window.scrollTo(0, y)
      })
    }
  } else {
    const grid = sessionStorage.getItem('portfolio-grid')
    if (grid) {
      const {hash} = JSON.parse(grid)
      for (const a of all('.brand, footer a:first-child')) {
        a.addEventListener('click', event => {
          if (agent || event.metaKey || event.ctrlKey) return
          a.hash = hash
          sessionStorage.setItem('portfolio-return', grid)
        })
      }
    }
  }
} catch { /* Navigation works without session storage. */ }
