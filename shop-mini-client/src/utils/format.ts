
export function formatPrice(price: number): string {
  return price.toLocaleString("vi-VN") + " đ";
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("vi-VN");
}
