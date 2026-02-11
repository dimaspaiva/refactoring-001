import type { ShippingData } from "./Shipping.types.ts";

export interface ShippingCalculator {
  calculate(weight: number, distance: number, zone: string): ShippingData
}
