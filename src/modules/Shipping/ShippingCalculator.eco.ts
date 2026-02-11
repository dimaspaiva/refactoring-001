import { ShippingData } from "../../types/Shipping.types.ts";
import { ShippingCalculator } from "../../types/ShippingCalculator.interface.ts";

export class EcoShipping implements ShippingCalculator {
  private readonly WEIGHT_TAX = 2
  private readonly DELIVERY_DAYS = 14

  calculate(weight: number, _distance: number, _zone: string): ShippingData {
    if (weight > 20) throw new Error('Eco tier cannot handle heavy loads')
    const totalCost = weight * this.WEIGHT_TAX
    const estimatedDays = this.DELIVERY_DAYS
    const label = `SHP-ECO-${Date.now()}`

    return {
      estimatedDays,
      label,
      totalCost
    }
  }
}
