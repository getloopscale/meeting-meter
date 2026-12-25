import type { Settings } from './settings'

const en = {
  language: 'Language', light: 'Switch to light theme', dark: 'Switch to dark theme',
  ready: 'Ready', running: 'Running', paused: 'Paused',
  cost: 'Meeting cost', elapsed: 'Elapsed time', start: 'Start', pause: 'Pause', reset: 'Reset',
  participants: 'Participants', rate: 'Average hourly rate', hourly: '/ person',
  countError: 'Enter a positive whole number up to 9,007,199,254,740,991.',
  rateError: 'Enter a rate from 0 to 9,007,199,254,740,991.',
  perMinute: 'per minute', locked: 'Pause to edit. Changes apply to the entire meeting.',
  share: 'Copy settings link', copied: 'Link copied', manual: 'Copy the URL from your browser.',
}

const pt: typeof en = {
  language: 'Idioma', light: 'Usar tema claro', dark: 'Usar tema escuro',
  ready: 'Pronto', running: 'Em andamento', paused: 'Em pausa',
  cost: 'Custo da reunião', elapsed: 'Tempo decorrido', start: 'Iniciar', pause: 'Pausar', reset: 'Zerar',
  participants: 'Participantes', rate: 'Valor médio por hora', hourly: '/ pessoa',
  countError: 'Digite um número inteiro de 1 a 9.007.199.254.740.991.',
  rateError: 'Digite um valor de 0 a 9.007.199.254.740.991.',
  perMinute: 'por minuto', locked: 'Pause para editar. As alterações valem para toda a reunião.',
  share: 'Copiar configurações', copied: 'Link copiado', manual: 'Copie a URL do navegador.',
}

export const messages = { en, 'pt-BR': pt }

export function currency(lang: Settings['lang']) {
  return new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'pt-BR', {
    style: 'currency', currency: lang === 'en' ? 'USD' : 'BRL',
  })
}
