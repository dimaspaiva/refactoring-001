import { ShippingData } from "./types/Shipping.types.ts";
import { ShippingCalculator } from "./types/ShippingCalculator.interface.ts";

export class StandardShipping implements ShippingCalculator {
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
    const initialCost = weight * 5 + 10
    if (zone === 'INTERNATIONAL') return initialCost + 30
    return initialCost
  }

  private calculateDays(zone: string): number {
    if (zone === 'INTERNATIONAL') return 7
    return 3
  }
}
