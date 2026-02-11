import { ShippingData } from "./types/Shipping.types.ts";
import { ShippingCalculator } from "./types/ShippingCalculator.interface.ts";

export class EcoShipping implements ShippingCalculator {
  calculate(weight: number, _distance: number, _zone: string): ShippingData {
    if (weight > 20) throw new Error('Eco tier cannot handle heavy loads')
    const totalCost = weight * 2
    const estimatedDays = 14
    const label = `SHP-ECO-${Date.now()}`

    return {
      estimatedDays,
      label,
      totalCost
    }
  }
}
