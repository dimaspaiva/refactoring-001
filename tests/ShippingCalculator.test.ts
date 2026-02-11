import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ShippingManager } from '../src/ShippingManager.ts'

describe('ShippingCalculator', () => {
  let shippingManager: ShippingManager

  beforeEach(() => {
    shippingManager = new ShippingManager()
    vi.useFakeTimers({ now: Date.now() })
  })

  describe('Tier express', () => {
    const TIER = 'EXPRESS'
    const REMOTE_TAX = 50
    const NORMAL_TAX = 20
    const WEIGHT_TAX = 10
    const inputWeight = 100
    const inputRemoteZone = 'REMOTE'
    const inputNormalZone = ''
    const inputNormalDistance = 100
    const inputGreaterDistance = 5001

    it('should calculate shipping for small distance', () => {
      const expectedCost = inputWeight * WEIGHT_TAX + NORMAL_TAX
      const expectedDays = 1
      const expectedLabel = `SHP-EXPRESS-${Date.now()}`
      const output = shippingManager.calculate(TIER, inputWeight, inputNormalDistance, inputNormalZone)

      expect(output.estimatedDays).toBe(expectedDays)
      expect(output.totalCost).toBe(expectedCost)
      expect(output.label).toEqual(expectedLabel)
    })

    it('should calculate shipping for small distance and remote zone', () => {
      const expectedCost = inputWeight * WEIGHT_TAX + REMOTE_TAX
      const expectedDays = 1
      const expectedLabel = `SHP-EXPRESS-${Date.now()}`
      const output = shippingManager.calculate(TIER, inputWeight, inputNormalDistance, inputRemoteZone)

      expect(output.estimatedDays).toBe(expectedDays)
      expect(output.totalCost).toBe(expectedCost)
      expect(output.label).toEqual(expectedLabel)
    })

    it('should calculate shipping for great distance', () => {
      const expectedCost = inputWeight * WEIGHT_TAX + NORMAL_TAX
      const expectedDays = 2
      const expectedLabel = `SHP-EXPRESS-${Date.now()}`
      const output = shippingManager.calculate(TIER, inputWeight, inputGreaterDistance, inputNormalZone)

      expect(output.estimatedDays).toBe(expectedDays)
      expect(output.totalCost).toBe(expectedCost)
      expect(output.label).toEqual(expectedLabel)
    })


    it('should calculate shipping for great distance and remote zone', () => {
      const expectedCost = inputWeight * WEIGHT_TAX + REMOTE_TAX
      const expectedDays = 2
      const expectedLabel = `SHP-EXPRESS-${Date.now()}`
      const output = shippingManager.calculate(TIER, inputWeight, inputGreaterDistance, inputRemoteZone)

      expect(output.estimatedDays).toBe(expectedDays)
      expect(output.totalCost).toBe(expectedCost)
      expect(output.label).toEqual(expectedLabel)
    })
  })
})
