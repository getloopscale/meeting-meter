import { calculateCost } from './cost'
import { currency, messages } from './i18n'
import { parseParticipants, parseRate, readSettings, shareSettings } from './settings'
import { MeetingTimer } from './timer'

const byId = (id: string) => document.getElementById(id)!
const participants = byId('participants') as HTMLInputElement
const rate = byId('rate') as HTMLInputElement
const lang = byId('lang') as HTMLSelectElement
const toggle = byId('toggle') as HTMLButtonElement
const timer = new MeetingTimer()
const settings = readSettings(new URLSearchParams(location.search))
let money = currency(settings.lang)
let interval: number | undefined
let feedback: number | undefined
let copyRequest = 0

participants.value = String(settings.participants)
rate.value = String(settings.rate)
lang.value = settings.lang

function renderTime() {
  const seconds = timer.elapsed(performance.now())
  const parts = [seconds / 3600, seconds / 60 % 60, seconds % 60]
  byId('elapsed').textContent = parts.map(n => String(Math.floor(n)).padStart(2, '0')).join(':')
  const cost = money.format(calculateCost(settings.participants, settings.rate, seconds))
  byId('cost').textContent = cost
  byId('cost').classList.toggle('long', cost.length > 10)
}

function render() {
  const text = messages[settings.lang]
  const running = timer.status === 'running'
  document.body.dataset.status = timer.status
  byId('status').textContent = text[timer.status]
  byId('toggleText').textContent = running ? text.pause : text.start
  participants.disabled = rate.disabled = running
  byId('locked').hidden = !running

  const count = parseParticipants(participants.value)
  const price = parseRate(rate.value.replace(',', '.'))
  participants.setAttribute('aria-invalid', String(count === null))
  rate.setAttribute('aria-invalid', String(price === null))
  byId('countError').textContent = count === null ? text.countError : ''
  byId('rateError').textContent = price === null ? text.rateError : ''
  toggle.disabled = count === null || price === null
  settings.participants = count ?? settings.participants
  settings.rate = price ?? settings.rate
  byId('minute').textContent = money.format(calculateCost(settings.participants, settings.rate, 60))
  renderTime()

  const url = new URL(location.href)
  url.search = shareSettings(settings).toString()
  if (url.href !== location.href) history.replaceState(null, '', url)
  // A pending clipboard result belongs to the previous view.
  copyRequest++
  clearTimeout(feedback)
  byId('shareText').textContent = text.share
}

function applyPreferences() {
  const text = messages[settings.lang]
  document.documentElement.lang = settings.lang
  document.documentElement.dataset.theme = settings.theme
  lang.setAttribute('aria-label', text.language)
  byId('theme').setAttribute('aria-label', settings.theme === 'dark' ? text.light : text.dark)
  byId('elapsed').setAttribute('aria-label', text.elapsed)
  byId('symbol').textContent = settings.lang === 'en' ? '$' : 'R$'
  rate.value = rate.value.replace(/[.,]/, settings.lang === 'en' ? '.' : ',')
  money = currency(settings.lang)
  document.querySelectorAll<HTMLElement>('[data-text]').forEach(element => {
    element.textContent = text[element.dataset.text as keyof typeof text]
  })
  render()
}

toggle.onclick = () => {
  if (timer.status === 'running') {
    timer.pause(performance.now())
    clearInterval(interval)
  } else {
    timer.start(performance.now())
    interval = window.setInterval(renderTime, 250)
  }
  render()
}
byId('reset').onclick = () => {
  clearInterval(interval)
  timer.reset()
  render()
}
participants.oninput = rate.oninput = render
lang.onchange = () => {
  settings.lang = lang.value === 'pt-BR' ? 'pt-BR' : 'en'
  applyPreferences()
}
byId('theme').onclick = () => {
  settings.theme = settings.theme === 'light' ? 'dark' : 'light'
  applyPreferences()
}
byId('share').onclick = async () => {
  const text = messages[settings.lang]
  const request = ++copyRequest
  clearTimeout(feedback)
  byId('shareText').textContent = text.share
  let message: string
  try {
    await navigator.clipboard.writeText(location.href)
    message = text.copied
  } catch {
    message = text.manual
  }
  if (request !== copyRequest) return
  byId('shareText').textContent = message
  feedback = window.setTimeout(() => {
    byId('shareText').textContent = messages[settings.lang].share
  }, 2500)
}
document.addEventListener('visibilitychange', renderTime)

// Mirror a single waveform along the edges of the display.
for (let i = 0; i < 90; i++) {
  const bar = document.createElement('i')
  const x = Math.min(i, 89 - i)
  bar.style.height = 4 + (1 - x / 45) * (28 + 90 * Math.sin(x / 5) ** 2) *
    (0.5 + 0.5 * Math.cos(x * 1.35) ** 2) + 'px'
  byId('wave').append(bar)
}
applyPreferences()
