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
