// Formats a number in Indian Rupees (e.g. ₹1,49,999)
export function formatINR(amount: number): string {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}
