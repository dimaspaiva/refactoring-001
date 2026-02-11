import type { ShippingData } from "../../types/Shipping.types.ts";
import type { ShippingCalculator } from "../../types/ShippingCalculator.interface.ts";

export class ShippingExpress implements ShippingCalculator {
  private readonly SMALL_DISTANCE_RANGE = 5000
  private readonly SMALL_DISTANCE_DELIVERY_DAYS = 1
  private readonly BIG_DISTANCE_DELIVERY_DAYS = 2
  private readonly REMOTE_ZONE_TAX = 50
  private readonly DEFAULT_ZONE_TAX = 20
  private readonly WEIGHT_TAX = 10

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
    if (distance > this.SMALL_DISTANCE_RANGE) return this.BIG_DISTANCE_DELIVERY_DAYS
    return this.SMALL_DISTANCE_DELIVERY_DAYS
  }

  private calculateCost(weight: number, zone: string): number {
    const zoneTax = this.calculateZoneTax(zone)
    return weight * this.WEIGHT_TAX + zoneTax
  }

  private calculateZoneTax(zone: string): number {
    if (zone === 'REMOTE') return this.REMOTE_ZONE_TAX
    return this.DEFAULT_ZONE_TAX
  }
}
