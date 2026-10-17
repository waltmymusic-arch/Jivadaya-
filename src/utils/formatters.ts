export function formatCurrency(amount: number, _currency: string = 'INR'): string {
  if (isNaN(amount) || amount === 0) return '₹0';
  // Standard INR scaling if base amount is under 100
  const inrAmount = amount < 100 ? Math.round(amount * 85) : Math.round(amount);
  return `₹${inrAmount.toLocaleString('en-IN')}`;
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

