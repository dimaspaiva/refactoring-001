import type { ShippingData } from "../../types/Shipping.types.ts";
import type { ShippingCalculator } from "../../types/ShippingCalculator.interface.ts";

export class StandardShipping implements ShippingCalculator {
  _WEIGHT_TAX = 5
  _WEIGHT_DEFAULT_TAX = 10
  _WEIGHT_INTERNATIONAL_TAX = 30
  _DEFAULT_DELIVERY_DAYS = 3
  _INTERNATIONAL_DELIVERY_DAYS = 7

  calculate(weight: number, _distance: number, zone: string): ShippingData {
    const totalCost = this.calculateCost(weight, zone)
    const estimatedDays = this.calculateDays(zone)
    const label = `SHP-STANDARD-${Date.now()}`

    return {
      estimatedDays,
      label,
      totalCost
    }
  }

  private calculateCost(weight: number, zone: string): number {
    const initialCost = weight * this._WEIGHT_TAX + this._WEIGHT_DEFAULT_TAX
    if (zone === 'INTERNATIONAL') return initialCost + this._WEIGHT_INTERNATIONAL_TAX
    return initialCost
  }

  private calculateDays(zone: string): number {
    if (zone === 'INTERNATIONAL') return this._INTERNATIONAL_DELIVERY_DAYS
    return this._DEFAULT_DELIVERY_DAYS
  }
}
