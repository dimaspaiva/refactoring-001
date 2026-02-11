import { ShippingData } from "../../types/Shipping.types.ts";
import { ShippingCalculator } from "../../types/ShippingCalculator.interface.ts";

export class StandardShipping implements ShippingCalculator {
  private readonly WEIGHT_TAX = 5
  private readonly WEIGHT_DEFAULT_TAX = 10
  private readonly WEIGHT_INTERNATIONAL_TAX = 30
  private readonly DEFAULT_DELIVERY_DAYS = 3
  private readonly INTERNATIONAL_DELIVERY_DAYS = 7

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
    const initialCost = weight * this.WEIGHT_TAX + this.WEIGHT_DEFAULT_TAX
    if (zone === 'INTERNATIONAL') return initialCost + this.WEIGHT_INTERNATIONAL_TAX
    return initialCost
  }

  private calculateDays(zone: string): number {
    if (zone === 'INTERNATIONAL') return this.INTERNATIONAL_DELIVERY_DAYS
    return this.DEFAULT_DELIVERY_DAYS
  }
}
