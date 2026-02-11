import { EcoShipping } from "./modules/Shipping/ShippingCalculator.eco.ts";
import { ExpressShipping } from "./modules/Shipping/ShippingCalculator.express.ts";
import { StandardShipping } from "./modules/Shipping/ShippingCalculator.standard.ts";
import { ShippingManager } from "./modules/Shipping/ShippingManager.ts";

function selectShippingMethod(method: string) {
  switch (method) {
    case 'EXPRESS':
      return new ExpressShipping()
    case 'STANDARD':
      return new StandardShipping()
    case 'ECO':
      return new EcoShipping()
    default:
      throw new Error('Selected method is not supported')
  }
}

function main() {
  const shippingMethod = selectShippingMethod('EXPRESS')
  const shippingManager = new ShippingManager(shippingMethod)
  const result = shippingManager.calculate(100, 2412, 'south')
  console.log(result)
}

main()
