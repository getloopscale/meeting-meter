import { expect, it } from 'vitest'
import { calculateCost } from './cost'

it('calculates 120 for four participants at 60 for thirty minutes', () => {
  expect(calculateCost(4, 60, 1800)).toBe(120)
})

it('returns zero before the meeting starts', () => {
  expect(calculateCost(4, 60, 0)).toBe(0)
})

it('supports free meetings and fractional seconds without rounding', () => {
  expect(calculateCost(4, 0, 1800)).toBe(0)
  expect(calculateCost(1, 22.5, 0.5)).toBeCloseTo(0.003125, 6)
})
