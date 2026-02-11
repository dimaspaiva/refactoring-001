import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { ShippingExpress } from "../src/modules/Shipping/ShippingCalculator.express.ts";

describe('Express shipping calculator', () => {
  let shippingExpress: ShippingExpress
  let expectedLabel: string
  const REMOTE_TAX = 50
  const NORMAL_TAX = 20
  const WEIGHT_TAX = 10
  const inputWeight = 100
  const inputRemoteZone = 'REMOTE'
  const inputNormalZone = ''
  const inputNormalDistance = 100
  const inputGreaterDistance = 5001

  beforeAll(() => {
    vi.useFakeTimers({ now: Date.now() })
    expectedLabel = `SHP-EXPRESS-${Date.now()}`
  })

  beforeEach(() => {
    shippingExpress = new ShippingExpress()
  })

  afterAll(() => {
    vi.useRealTimers()
  })

  it('should calculate shipping for a small distance', () => {
    const expectedCost = inputWeight * WEIGHT_TAX + NORMAL_TAX
    const expectedDays = 1
    const output = shippingExpress.calculate(inputWeight, inputNormalDistance, inputNormalZone)

    expect(output.totalCost).toBe(expectedCost)
    expect(output.estimatedDays).toBe(expectedDays)
    expect(output.label).toEqual(expectedLabel)
  })

  it('should calculate shipping for a great distance', () => {
    const expectedCost = inputWeight * WEIGHT_TAX + NORMAL_TAX
    const expectedDays = 2
    const output = shippingExpress.calculate(inputWeight, inputGreaterDistance, inputNormalZone)

    expect(output.totalCost).toBe(expectedCost)
    expect(output.estimatedDays).toBe(expectedDays)
    expect(output.label).toEqual(expectedLabel)
  })

  it('should calculate shipping for small distance and remote zone', () => {
    const expectedCost = inputWeight * WEIGHT_TAX + REMOTE_TAX
    const expectedDays = 1
    const output = shippingExpress.calculate(inputWeight, inputNormalDistance, inputRemoteZone)

    expect(output.totalCost).toBe(expectedCost)
    expect(output.estimatedDays).toBe(expectedDays)
    expect(output.label).toEqual(expectedLabel)
  })

  it('should calculate shipping for great distance and remote zone', () => {
    const expectedCost = inputWeight * WEIGHT_TAX + REMOTE_TAX
    const expectedDays = 2
    const output = shippingExpress.calculate(inputWeight, inputGreaterDistance, inputRemoteZone)

    expect(output.totalCost).toBe(expectedCost)
    expect(output.estimatedDays).toBe(expectedDays)
    expect(output.label).toEqual(expectedLabel)
  })
})
