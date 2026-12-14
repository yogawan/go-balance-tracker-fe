export function formatCurrency(amount: string): string {
  const num = parseFloat(amount);
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 2,
  }).format(num);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function validateAmount(amount: string): boolean {
  const regex = /^(0|[1-9][0-9]{0,12})(\.[0-9]{1,2})?$/;
  return regex.test(amount);
}
