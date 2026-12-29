// The founding offer: the first 10 customers get 40% off for as long as they stay on their plan.
// Stripe stops the code by itself once it's used up, but it can't change this page.
// After the tenth customer, set `open` to false: every mention of the offer comes off the site.
// Leave the founding sentence in the terms (4. Changes), because those ten rely on it.
export const founding = { open: true, code: "FOUNDING40", percentOff: 40 };

// A monthly price with the founding discount off, like 29.40, or 39 when it's whole pounds.
export function foundingPrice(price: number) {
  const pounds = (price * (100 - founding.percentOff)) / 100;
  return Number.isInteger(pounds) ? String(pounds) : pounds.toFixed(2);
}

// Stripe fills the discount code in by itself when it's on the end of the payment link.
export function withFoundingCode(paymentLink: string) {
  return founding.open ? `${paymentLink}?prefilled_promo_code=${founding.code}` : paymentLink;
}
