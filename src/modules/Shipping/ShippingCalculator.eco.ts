import type { ShippingData } from "../../types/Shipping.types.ts";
import type { ShippingCalculator } from "../../types/ShippingCalculator.interface.ts";

export class EcoShipping implements ShippingCalculator {
  _WEIGHT_TAX = 2
  _DELIVERY_DAYS = 14

  calculate(weight: number, _distance: number, _zone: string): ShippingData {
    if (weight > 20) throw new Error('Eco tier cannot handle heavy loads')
    const totalCost = weight * this._WEIGHT_TAX
    const estimatedDays = this._DELIVERY_DAYS
    const label = `SHP-ECO-${Date.now()}`

    return {
      estimatedDays,
      label,
      totalCost
    }
  }
}
