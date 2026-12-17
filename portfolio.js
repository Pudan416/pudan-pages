const el = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const mode = el('.toggle')
const filters = el('.filters')
const brief = el('#brief')
const text = el('#brief pre')
const human = el('#tiles') || el('#human-view')
const players = all('audio, .film>video')
let refreshPreviews = () => {}
let key = 'all', agent = false
function update() {
  mode.hidden = false
  document.body.classList.toggle('agent', agent)
  human.hidden = agent
  brief.hidden = !agent
  if (agent) players.forEach(player => player.pause())
  el('#mode-human').setAttribute('aria-pressed',String(!agent))
  el('#mode-agent').setAttribute('aria-pressed',String(agent))
  el('#status').textContent = ''
  all('header a, footer a, .case-intro a:not(.outlink), .hero a, .toolbar a').forEach(a=>{
    if (a.origin === location.origin && !a.pathname.startsWith('/privacy/') && a.pathname.endsWith('/')) a.href=a.href.split('#')[0]+(agent?'#agent':'')
  })
  if (!filters) { refreshPreviews(); return }
  filters.hidden = false
  all('[data-key]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.key===key)))
  const fits = a => key === 'all' || a.dataset.group.split(' ').includes(key)
  all('[data-group]:not(template)').forEach(a => { a.hidden = !fits(a) })
  refreshPreviews()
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
  agent=view; key=group
  const dest=(agent?'#agent':(key==='all'?'':'#human'))+(key==='all'?'':'/'+key)
  if (location.hash!==dest) history.pushState(null,'',location.href.split('#')[0]+dest)
  update()
  window.scrollTo(0,0)
}
el('#mode-human').onclick=()=>choose(false,key)
el('#mode-agent').onclick=()=>choose(true,key)
all('[data-key]').forEach(a=>a.onclick=()=>choose(agent,a.dataset.key))
window.addEventListener('hashchange',restore)
for (const player of players) {
  player.addEventListener('play', () => {
    for (const other of players) if (other !== player) other.pause()
  })
}
for (const video of all('.film>video')) {
  const play = video.nextElementSibling
  // Native controls remain available when scripting is disabled.
  video.controls = false
  play.hidden = false
  play.onclick = () => {
    play.hidden = true
    play.querySelector('video').pause()
    video.controls = true
    video.focus({preventScroll:true})
    video.play().catch(() => { /* Leave native controls available for retry. */ })
  }
}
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
}
restore()

// Play one silent cover at a time, independently of full-length playback.
function setupPreviews() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const touch = matchMedia('(hover: none)')
  const connection = navigator.connection
  const visible = new Set(), seen = new Set()
  let hovered, focused, active, automatic, timer
  function stop() {
    clearTimeout(timer)
    if (!active) return
    const video = active.querySelector('video')
    if (video) {
      video.pause()
      video.classList.remove('playing')
    }
    active.classList.remove('preview')
    active.dispatchEvent(new Event('previewend'))
    active = null
  }
  function eligible(card) {
    return card && visible.has(card) && !card.closest('[hidden]')
  }
  function sync() {
    if (document.hidden || reduced.matches || agent || players.some(p => !p.paused)) {
      stop()
      return
    }
    const save = connection?.saveData || ['slow-2g','2g','3g'].includes(connection?.effectiveType)
    const aimed = [hovered, focused].find(eligible)
    // Show the lead film once. Touch screens get the same glance without a first tap.
    const candidate = !aimed && !save && [...visible].find(card => eligible(card) &&
      (!seen.has(card) || (automatic && card === active)) &&
      (touch.matches ? card.querySelector('video[data-src]') : card.matches('.story>.film:first-child button')))
    const next = (save && aimed?.querySelector('video')) ? null : aimed || candidate
    if (active === next && automatic === !aimed) return
    stop()
    if (!next) return
    active = next
    automatic = !aimed
    const video = active.querySelector('video')
    active.classList.add('preview')
    active.dispatchEvent(new Event('previewstart'))
    if (!video) return
    const start = () => {
      seen.add(next)
      if (!video.src) video.src = video.dataset.src
      video.muted = true
      video.loop = !automatic
      video.currentTime = 0
      video.play().catch(() => {
        if (active === next && video.paused) {
          video.classList.remove('playing')
          if (automatic) { stop(); sync() }
        }
      })
    }
    if (automatic) timer = setTimeout(start, 350)
    else start()
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .45) visible.add(entry.target)
      else visible.delete(entry.target)
    }
    sync()
  }, {threshold:.45})
  for (const card of all('#tiles .primary, .film button')) {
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
    if (!video) continue
    video.addEventListener('playing', () => {
      if (active !== card) return
      clearTimeout(timer)
      video.classList.add('playing')
      if (automatic) timer = setTimeout(() => { stop(); sync() }, 3250)
    })
    video.addEventListener('ended', () => {
      if (active === card) { stop(); sync() }
    })
  }
  for (const player of players) {
    player.addEventListener('play', sync)
    player.addEventListener('pause', sync)
  }
  reduced.addEventListener('change', sync)
  touch.addEventListener('change', sync)
  connection?.addEventListener?.('change', sync)
  document.addEventListener('visibilitychange', sync)
  refreshPreviews = sync
  window.addEventListener('pagehide', () => { hovered = focused = null; stop() })
  window.addEventListener('pageshow', sync)
}
if (filters || el('.film')) setupPreviews()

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
