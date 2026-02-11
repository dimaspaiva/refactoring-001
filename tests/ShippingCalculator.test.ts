import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { ShippingManager } from '../src/modules/Shipping/ShippingManager.ts'

describe('ShippingCalculator', () => {
  let shippingManager: ShippingManager

  beforeAll(() => {
    vi.useFakeTimers({ now: Date.now()})
  })

  beforeEach(() => {
    shippingManager = new ShippingManager()
  })

  afterAll(() => {
    vi.useRealTimers()
  })

  describe('Tier Express', () => {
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

  describe('Tier Standard', () => {
    const TIER = 'STANDARD'
    const WEIGHT_TAX = 5
    const WEIGHT_CONSTANT_TAX = 10
    const WEIGHT_INTERNATIONAL_TAX = 30
    const inputDistance = 0
    const inputWeight = 100

    it('should calculate a normal shipping', () => {
      const inputZone = ''
      const expectedDays = 3
      const expectedCost = inputWeight * WEIGHT_TAX + WEIGHT_CONSTANT_TAX
      const expectedLabel = `SHP-STANDARD-${Date.now()}`
      const output = shippingManager.calculate(TIER, inputWeight, inputDistance, inputZone)

      expect(output.totalCost).toBe(expectedCost)
      expect(output.estimatedDays).toBe(expectedDays)
      expect(output.label).toEqual(expectedLabel)
    })

    it('should calculate an international shipping', () => {
      const inputZone = 'INTERNATIONAL'
      const expectedDays = 7
      const expectedCost = inputWeight * WEIGHT_TAX + WEIGHT_CONSTANT_TAX + WEIGHT_INTERNATIONAL_TAX
      const expectedLabel = `SHP-STANDARD-${Date.now()}`
      const output = shippingManager.calculate(TIER, inputWeight, inputDistance, inputZone)

      expect(output.totalCost).toBe(expectedCost)
      expect(output.estimatedDays).toBe(expectedDays)
      expect(output.label).toEqual(expectedLabel)
    })
  })

  describe('Tier Eco', () => {
    const TIER = 'ECO'
    const inputDistance= 100
    const inputZone = ''

    it('should calculate shipping', () => {
      const inputWeight = 10
      const expectedDays = 14
      const expectedCost = inputWeight * 2
      const expectedLabel = `SHP-ECO-${Date.now()}`
      const output = shippingManager.calculate(TIER, inputWeight, inputDistance, inputZone)

      expect(output.totalCost).toBe(expectedCost)
      expect(output.estimatedDays).toBe(expectedDays)
      expect(output.label).toEqual(expectedLabel)
    })

    it('should throw when weight is bigger than 20', () => {
      const inputWeight = 21
      expect(() => shippingManager.calculate(TIER, inputWeight, inputDistance, inputZone)).toThrow('Eco tier cannot handle heavy loads')
    })
  })

  describe('No tier', () => {
    const inputDistance = 100
    const inputWeight = 100
    const inputZone = 'UNKNOWN'

    it('should throw when a invalid tier is send', () => {
      const inputTier = 'SUPER'
      expect(() => shippingManager.calculate(inputTier, inputWeight, inputDistance, inputZone)).toThrow('Unknown shipping tier')

    })

    it('should throw when no tier is send', () => {
      const emptyInputTier = ''
      expect(() => shippingManager.calculate(emptyInputTier, inputWeight, inputDistance, inputZone)).toThrow('Unknown shipping tier')
    })
  })
})
