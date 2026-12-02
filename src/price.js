export const VAT_RATE = 0.08;

export function totalWithVat(amount, rate = VAT_RATE) {
  if (!Number.isFinite(amount) || amount < 0) throw new RangeError("amount must be a non-negative number");
  return Math.round(amount * (1 + rate));
}

export function formatVnd(amount) {
  return `${new Intl.NumberFormat("vi-VN").format(Math.round(amount))} đ`;
}
