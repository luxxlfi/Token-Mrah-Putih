export const formatId = (n: number, digits = 0) =>
  new Intl.NumberFormat("id-ID", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);

export const pct = (part: number, total: number) => formatId((part / total) * 100, 1) + "%";
