import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { EcoShipping } from '../src/modules/Shipping/ShippingCalculator.eco.ts'

describe('Standard shipping calculator', () => {
  let ecoShipping: EcoShipping
  let expectedLabel: string
  const inputDistance= 100
  const inputZone = ''

  beforeAll(() => {
    vi.useFakeTimers({ now: Date.now() })
    expectedLabel = `SHP-ECO-${Date.now()}`
  })

  beforeEach(() => {
    ecoShipping = new EcoShipping()
  })

  afterAll(() => {
    vi.useRealTimers()
  })

    it('should calculate shipping', () => {
      const inputWeight = 10
      const expectedDays = 14
      const expectedCost = inputWeight * 2
      const expectedLabel = `SHP-ECO-${Date.now()}`
      const output = ecoShipping.calculate(inputWeight, inputDistance, inputZone)

      expect(output.totalCost).toBe(expectedCost)
      expect(output.estimatedDays).toBe(expectedDays)
      expect(output.label).toEqual(expectedLabel)
    })

    it('should throw when weight is bigger than 20', () => {
      const inputWeight = 21
      expect(() => ecoShipping.calculate(inputWeight, inputDistance, inputZone)).toThrow('Eco tier cannot handle heavy loads')
    })
})
