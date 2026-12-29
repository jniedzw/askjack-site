// The founding offer: the first 10 customers get about 40% off for as long as they stay on their plan.
// Each plan has its own Stripe code, so the prices are whole pounds. Stripe can't count to 10 across
// three codes, so after the tenth customer (Andy's first, on his own code) set `open` to false:
// every mention of the offer comes off the site. Archive the three codes in Stripe too.
// Leave the founding sentence in the terms (4. Changes), because those ten rely on it.
export const founding = { open: true, percentOff: 40 };
