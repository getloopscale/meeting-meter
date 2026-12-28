export interface Settings {
  participants: number
  rate: number
  lang: 'en' | 'pt-BR'
  theme: 'light' | 'dark'
}

export function parseParticipants(value: string) {
  const count = Number(value)
  return /^\d+$/.test(value) && Number.isSafeInteger(count) && count > 0 ? count : null
}

export function parseRate(value: string) {
  const rate = Number(value)
  return /^(?:\d+\.?\d*|\.\d+)(?:e-\d+)?$/.test(value) && rate <= Number.MAX_SAFE_INTEGER ? rate : null
}

export function readSettings(query: URLSearchParams): Settings {
  return {
    participants: parseParticipants(query.get('participants') ?? '') ?? 4,
    rate: parseRate(query.get('rate') ?? '') ?? 60,
    lang: query.get('lang') === 'pt-BR' ? 'pt-BR' : 'en',
    theme: query.get('theme') === 'dark' ? 'dark' : 'light',
  }
}

export function shareSettings({ participants, rate, lang, theme }: Settings) {
  return new URLSearchParams({
    participants: String(participants), rate: String(rate), lang, theme,
  })
}
