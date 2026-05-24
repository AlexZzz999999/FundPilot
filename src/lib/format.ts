export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number | null): string {
  if (value === null || Number.isNaN(value)) {
    return "暂无";
  }

  return `${(value * 100).toFixed(2)}%`;
}

export function formatNumber(value: number, digits = 2): string {
  return value.toFixed(digits);
}
