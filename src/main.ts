import { ShippingManager } from "./ShippingManager.ts";

function main() {
  const shippingManager = new ShippingManager()
  const result = shippingManager.calculate('EXPRESS', 100, 2412, 'south')
  console.log(result)
}

main()
