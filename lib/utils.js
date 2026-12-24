export { cn } from "cn"

const menuCurrency = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
  currencyDisplay: "narrowSymbol",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatMenuPrice(price) {
  return menuCurrency.format(price)
}
