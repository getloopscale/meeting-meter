import assert from 'node:assert/strict'
import { it } from 'node:test'
import { parseParticipants, parseRate, readSettings, shareSettings } from './settings.ts'

it('validates participant counts and hourly rates', () => {
  for (const value of ['', ' ', '-1', 'NaN', 'Infinity', '3x', '0x10', '9007199254740992']) {
    assert.equal(parseParticipants(value), null)
    assert.equal(parseRate(value), null)
  }
  assert.equal(parseParticipants('1.5'), null)
  assert.equal(parseParticipants('0'), null)
  assert.equal(parseRate('0'), 0)
  assert.equal(parseRate('15.75'), 15.75)
})

it('defaults missing and invalid parameters independently', () => {
  assert.deepEqual(readSettings(new URLSearchParams()), {
    participants: 4, rate: 60, lang: 'en', theme: 'light',
  })
  assert.deepEqual(readSettings(new URLSearchParams('participants=0&rate=12&lang=fr&theme=dark')),
    { participants: 4, rate: 12, lang: 'en', theme: 'dark' })
  assert.deepEqual(readSettings(new URLSearchParams('participants=9&rate=-2&lang=pt-BR&theme=no')),
    { participants: 9, rate: 60, lang: 'pt-BR', theme: 'light' })
})

it('round-trips only shareable settings', () => {
  const settings = { participants: 7, rate: 52.5, lang: 'pt-BR', theme: 'dark' } as const
  const meeting = { ...settings, running: true, elapsed: 500 }
  const query = shareSettings(meeting)
  assert.deepEqual([...query.keys()], ['participants', 'rate', 'lang', 'theme'])
  assert.deepEqual(readSettings(query), settings)
  assert.equal(readSettings(shareSettings({ ...settings, rate: 1e-7 })).rate, 1e-7)
})
