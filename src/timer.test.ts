import { expect, it } from 'vitest'
import { MeetingTimer } from './timer'

it('accounts for delayed callbacks using timestamps', () => {
  const timer = new MeetingTimer()
  timer.start(500)
  expect(timer.elapsed(1500)).toBe(1)
  expect(timer.elapsed(1800500)).toBe(1800)
})

it('excludes paused time when resuming', () => {
  const timer = new MeetingTimer()
  timer.start(0)
  timer.pause(1250)
  expect(timer.status).toBe('paused')
  expect(timer.elapsed(5000)).toBe(1.25)
  timer.start(6000)
  expect(timer.elapsed(6750)).toBe(2)
})

it.each(['running', 'paused'])('resets a %s meeting', state => {
  const timer = new MeetingTimer()
  timer.start(100)
  if (state === 'paused') timer.pause(500)
  timer.reset()
  expect(timer.status).toBe('ready')
  expect(timer.elapsed(3000)).toBe(0)
})
