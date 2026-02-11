import type { ShippingData } from "./types/Shipping.types.ts";
import type { ShippingCalculator } from "./types/ShippingCalculator.interface.ts";

export class ShippingExpress implements ShippingCalculator {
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
    if (distance > 5000) return 2
    return 1
  }

  private calculateCost(weight: number, zone: string): number {
    const zoneTax = this.calculateZoneTax(zone)
    return weight * 10 + zoneTax
  }

  private calculateZoneTax(zone: string): number {
    if (zone === 'REMOTE') return 50
    return 20
  }
}
