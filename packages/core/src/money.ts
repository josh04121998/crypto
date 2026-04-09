export type SupportedCurrency = 'USD' | 'EUR' | 'GBP' | 'USDC' | 'EURC';

export function formatMoney(amount: number, currency: SupportedCurrency) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: currency === 'USDC' || currency === 'EURC' ? currency.slice(0, 3) : currency,
    maximumFractionDigits: 2,
  }).format(amount);
}
