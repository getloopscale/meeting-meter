import assert from 'node:assert/strict'
import { it } from 'node:test'
import { MeetingTimer } from './timer.ts'

it('accounts for delayed callbacks using timestamps', () => {
  const timer = new MeetingTimer()
  timer.start(500)
  assert.equal(timer.elapsed(1500), 1)
  assert.equal(timer.elapsed(1800500), 1800)
})

it('excludes paused time when resuming', () => {
  const timer = new MeetingTimer()
  timer.start(0)
  timer.pause(1250)
  assert.equal(timer.status, 'paused')
  assert.equal(timer.elapsed(5000), 1.25)
  timer.start(6000)
  assert.equal(timer.elapsed(6750), 2)
})

for (const state of ['running', 'paused']) {
  it(`resets a ${state} meeting`, () => {
    const timer = new MeetingTimer()
    timer.start(100)
    if (state === 'paused') timer.pause(500)
    timer.reset()
    assert.equal(timer.status, 'ready')
    assert.equal(timer.elapsed(3000), 0)
  })
}

it('reports paused after a zero-length run', () => {
  const timer = new MeetingTimer()
  timer.start(1000)
  timer.pause(1000)
  assert.equal(timer.status, 'paused')
  assert.equal(timer.elapsed(2000), 0)
})
