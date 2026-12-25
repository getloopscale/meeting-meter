import assert from 'node:assert/strict'
import { it } from 'node:test'
import { calculateCost } from './cost.ts'

it('calculates 120 for four participants at 60 for thirty minutes', () => {
  assert.equal(calculateCost(4, 60, 1800), 120)
})

it('returns zero before the meeting starts', () => {
  assert.equal(calculateCost(4, 60, 0), 0)
})

it('supports free meetings and fractional seconds without rounding', () => {
  assert.equal(calculateCost(4, 0, 1800), 0)
  assert.equal(calculateCost(1, 22.5, 0.5), 0.003125)
})
