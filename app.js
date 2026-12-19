const find = selector => document.querySelector(selector)
const menu = find('#menu')
function toggle(open) {
  menu.setAttribute('aria-expanded', open)
  find('#links').classList.toggle('open', open)
}
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true')
find('nav').onclick = () => toggle(false)
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false) })

const slide = find('#slide')
const slides = [slide, ...document.querySelectorAll('article > img')].map(img => [img.src, img.alt])
let active = 0
function move(step) {
  active = (active + step + slides.length) % slides.length
  ;[slide.src, slide.alt] = slides[active]
  find('#count').textContent = '0' + (active + 1)
}
find('#next').onclick = () => move(1)
find('#prev').onclick = () => move(-1)

const range = find('[type=range]')
const switches = document.querySelectorAll('[data-value]')
function compare() {
  find('.compare').style.setProperty('--pos', range.value + '%')
  range.setAttribute('aria-valuetext', 'До ремонта ' + range.value + '%, после ' + (100-range.value) + '%')
  switches.forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.value === range.value))
}
range.oninput = compare
switches.forEach(btn => btn.onclick = () => {
  range.value = btn.dataset.value === range.value ? 50 : btn.dataset.value
  compare()
})
compare()

const form = find('form')
const result = find('output')
form.oninput = () => result.hidden = true
form.onsubmit = event => {
  event.preventDefault()
  const {kind,area,repair} = form.elements
  result.textContent = kind.value + ' · ' + area.valueAsNumber.toLocaleString('ru') + ' м² · ' + repair.value + '\nДемо. Заявка не отправлена.'
  result.hidden = false
  result.scrollIntoView({block:'nearest'})
}
