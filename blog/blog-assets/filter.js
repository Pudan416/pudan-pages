const filters = document.querySelectorAll('[data-filter]')
function select() {
  const id = [...filters].find((el) => el.hash === location.hash)?.dataset.filter || 'all'
  filters.forEach((el) => el.setAttribute('aria-current', el.dataset.filter === id ? 'true' : 'false'))
  const cards = [...document.querySelectorAll('[data-project]')]
  let count = 0
  for (const card of cards) {
    card.hidden = id !== 'all' && card.dataset.project !== id
    card.classList.toggle('first', !card.hidden && count === 0)
    if (!card.hidden) count++
  }
  document.querySelector('#count').textContent = count
  document.querySelectorAll('[data-more]').forEach((el) => (el.hidden = el.dataset.more !== id))
}
if (filters.length) {
  select()
  window.addEventListener('hashchange', select)
}
