import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { StandardShipping } from '../src/modules/Shipping/ShippingCalculator.standard.ts'

describe('Standard shipping calculator', () => {
  let standardShipping: StandardShipping
  let expectedLabel: string
  const WEIGHT_TAX = 5
  const WEIGHT_CONSTANT_TAX = 10
  const WEIGHT_INTERNATIONAL_TAX = 30
  const inputDistance = 0
  const inputWeight = 100

  beforeAll(() => {
    vi.useFakeTimers({ now: Date.now() })
    expectedLabel = `SHP-EXPRESS-${Date.now()}`
  })

  beforeEach(() => {
    standardShipping = new StandardShipping()
  })

  afterAll(() => {
    vi.useRealTimers()
  })

  it('should calculate a normal shipping', () => {
      const inputZone = ''
      const expectedDays = 3
      const expectedCost = inputWeight * WEIGHT_TAX + WEIGHT_CONSTANT_TAX
      const expectedLabel = `SHP-STANDARD-${Date.now()}`
      const output = standardShipping.calculate(inputWeight, inputDistance, inputZone)

      expect(output.totalCost).toBe(expectedCost)
      expect(output.estimatedDays).toBe(expectedDays)
      expect(output.label).toEqual(expectedLabel)
  })


  it('should calculate an international shipping', () => {
    const inputZone = 'INTERNATIONAL'
    const expectedDays = 7
    const expectedCost = inputWeight * WEIGHT_TAX + WEIGHT_CONSTANT_TAX + WEIGHT_INTERNATIONAL_TAX
    const expectedLabel = `SHP-STANDARD-${Date.now()}`
    const output = standardShipping.calculate(inputWeight, inputDistance, inputZone)

    expect(output.totalCost).toBe(expectedCost)
    expect(output.estimatedDays).toBe(expectedDays)
    expect(output.label).toEqual(expectedLabel)
  })
})
