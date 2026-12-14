export function formatCurrency(amount: number, _currency: string = 'INR'): string {
  if (isNaN(amount) || amount === 0) return '₹0';
  // Standard INR scaling if base amount is under 100
  const inrAmount = amount < 100 ? Math.round(amount * 85) : Math.round(amount);
  return `₹${inrAmount.toLocaleString('en-IN')}`;
}

/**
 * Book prices and everything computed from them (line totals, subtotals, delivery, discounts) are stored in
 * dollars. This always converts at the site rate, so a total of $144 shows as ₹12,240 and not ₹144.
 */
export function formatUsd(usd: number): string {
  if (!Number.isFinite(usd) || usd === 0) return '₹0';
  return `₹${Math.round(usd * 85).toLocaleString('en-IN')}`;
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

