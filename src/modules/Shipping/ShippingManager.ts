import { ShippingCalculator } from "../../types/ShippingCalculator.interface.ts";

export class ShippingManager {
  constructor (
    private readonly _shippingCalculator: ShippingCalculator
  ) {}

  calculate(weight: number, distance: number, zone: string) {
    return this._shippingCalculator.calculate(weight, distance, zone)
  }
}
