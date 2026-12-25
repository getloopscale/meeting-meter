import { expect, it } from 'vitest'
import { parseParticipants, parseRate, readSettings, shareSettings } from './settings'

it('validates participant counts and hourly rates', () => {
  for (const value of ['', ' ', '-1', 'NaN', 'Infinity', '3x', '0x10', '9007199254740992']) {
    expect(parseParticipants(value)).toBeNull()
    expect(parseRate(value)).toBeNull()
  }
  expect(parseParticipants('1.5')).toBeNull()
  expect(parseParticipants('0')).toBeNull()
  expect(parseRate('0')).toBe(0)
  expect(parseRate('15.75')).toBe(15.75)
})

it('defaults missing and invalid parameters independently', () => {
  expect(readSettings(new URLSearchParams())).toEqual({
    participants: 4, rate: 60, lang: 'en', theme: 'light',
  })
  expect(readSettings(new URLSearchParams('participants=0&rate=12&lang=fr&theme=dark')))
    .toEqual({ participants: 4, rate: 12, lang: 'en', theme: 'dark' })
  expect(readSettings(new URLSearchParams('participants=9&rate=-2&lang=pt-BR&theme=no')))
    .toEqual({ participants: 9, rate: 60, lang: 'pt-BR', theme: 'light' })
})

it('round-trips only shareable settings', () => {
  const settings = { participants: 7, rate: 52.5, lang: 'pt-BR', theme: 'dark' } as const
  const meeting = { ...settings, running: true, elapsed: 500 }
  const query = shareSettings(meeting)
  expect([...query.keys()]).toEqual(['participants', 'rate', 'lang', 'theme'])
  expect(readSettings(query)).toEqual(settings)
  expect(readSettings(shareSettings({ ...settings, rate: 1e-7 })).rate).toBe(1e-7)
})
