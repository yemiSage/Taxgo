const cents = (amount: number) => Math.round((amount + Number.EPSILON) * 100) / 100;

/** Splits a sale into the price and the tax. The amount either leaves the tax out or has it inside. */
export function taxOnSale(amount: number, rate: number, included = false) {
  const price = included ? cents(amount / (1 + rate / 100)) : amount;
  const tax = included ? cents(amount - price) : cents(amount * (rate / 100));
  return { price, tax, total: cents(price + tax) };
}

export const money = (amount: number, decimals = 2) =>
  amount.toLocaleString("en", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
