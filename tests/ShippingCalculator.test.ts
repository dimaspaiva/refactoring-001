import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { ShippingManager } from '../src/modules/Shipping/ShippingManager.ts'
import { StandardShipping } from '../src/modules/Shipping/ShippingCalculator.standard.ts'
import { ExpressShipping } from '../src/modules/Shipping/ShippingCalculator.express.ts'
import { EcoShipping } from '../src/modules/Shipping/ShippingCalculator.eco.ts'

describe('ShippingCalculator', () => {
  const inputWeight = 20
  const inputDistance = 100
  const inputZone = 'random'

  beforeAll(() => {
    vi.useFakeTimers({ now: Date.now()})
  })

  afterAll(() => {
    vi.useRealTimers()
  })

  it('should calculate with standard', () => {
    const standardShipping = new StandardShipping()
    const spyStandardShipping = vi.spyOn(standardShipping, 'calculate')
    const shippingManager = new ShippingManager(standardShipping)
    shippingManager.calculate(inputWeight, inputDistance, inputZone)
    expect(spyStandardShipping).toHaveBeenCalledWith(inputWeight, inputDistance, inputZone)
  })

  it('should calculate with express', () => {
    const expressShipping = new ExpressShipping()
    const spyExpressShipping = vi.spyOn(expressShipping, 'calculate')
    const shippingManager = new ShippingManager(expressShipping)
    shippingManager.calculate(inputWeight, inputDistance, inputZone)
    expect(spyExpressShipping).toHaveBeenCalledWith(inputWeight, inputDistance, inputZone)
  })

  it('should calculate with eco', () => {
    const ecoShipping = new EcoShipping()
    const spyEcoShipping = vi.spyOn(ecoShipping, 'calculate')
    const shippingManager = new ShippingManager(ecoShipping)
    shippingManager.calculate(inputWeight, inputDistance, inputZone)
    expect(spyEcoShipping).toHaveBeenCalledWith(inputWeight, inputDistance, inputZone)
  })
})
