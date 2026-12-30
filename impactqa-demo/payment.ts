export function calculatePayment(
  amount: number,
  discount: number
): number {
  return amount + (amount * discount / 100);
}
