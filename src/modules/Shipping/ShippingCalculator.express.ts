import type { ShippingData } from "../../types/Shipping.types.ts";
import type { ShippingCalculator } from "../../types/ShippingCalculator.interface.ts";

export class ExpressShipping implements ShippingCalculator {
  _SMALL_DISTANCE_RANGE = 5000
  _SMALL_DISTANCE_DELIVERY_DAYS = 1
  _BIG_DISTANCE_DELIVERY_DAYS = 2
  _REMOTE_ZONE_TAX = 50
  _DEFAULT_ZONE_TAX = 20
  _WEIGHT_TAX = 10

  calculate(weight: number, distance: number, zone: string): ShippingData {
    const label = `SHP-EXPRESS-${Date.now()}`
    const totalCost = this.calculateCost(weight, zone);
    const estimatedDays = this.estimateDays(distance)

    return {
      estimatedDays,
      label,
      totalCost
    }
  }

  private estimateDays(distance: number): number {
    if (distance > this._SMALL_DISTANCE_RANGE) return this._BIG_DISTANCE_DELIVERY_DAYS
    return this._SMALL_DISTANCE_DELIVERY_DAYS
  }

  private calculateCost(weight: number, zone: string): number {
    const zoneTax = this.calculateZoneTax(zone)
    return weight * this._WEIGHT_TAX + zoneTax
  }

  private calculateZoneTax(zone: string): number {
    if (zone === 'REMOTE') return this._REMOTE_ZONE_TAX
    return this._DEFAULT_ZONE_TAX
  }
}
