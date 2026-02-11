import type { ShippingCalculator } from "../../types/ShippingCalculator.interface.ts";

export class ShippingManager {
  _shippingCalculator: ShippingCalculator

  constructor (shippingCalculator: ShippingCalculator) {
    this._shippingCalculator = shippingCalculator
  }

  calculate(weight: number, distance: number, zone: string) {
    return this._shippingCalculator.calculate(weight, distance, zone)
  }
}
