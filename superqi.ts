/**
 * SuperQi integration boundary.
 * Do not guess endpoints, signatures, or payment statuses. Implement this adapter
 * against the official merchant API contract supplied by SuperQi.
 */
export async function createSuperQiCheckout(input: { paymentId: string; amount: number; currency: "IQD"; description: string }) {
  if (!process.env.SUPERQI_API_URL || !process.env.SUPERQI_MERCHANT_ID || !process.env.SUPERQI_API_KEY) {
    return { configured: false as const, message: "SuperQi merchant credentials are not configured." };
  }
  // TODO: replace with official SuperQi checkout request + signature verification.
  // Never mark a payment PAID based on a browser redirect. Verify server-to-server webhook.
  return { configured: false as const, message: "SuperQi API adapter awaits official API documentation." };
}