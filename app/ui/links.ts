// Links used on more than one page, kept in one place so they can't drift apart.

// Stripe's customer portal: customers enter their email and get a one-time login link.
export const manageSubscription = "https://billing.stripe.com/p/login/5kQ8wQ0f64cZeB49Es8ww00";

export const email = "hello@askjack.uk";

// The accountants' own pages, in the app.
export const accountantLogin = "https://app.askjack.uk/firm";
export const accountantTerms = "https://app.askjack.uk/firm/terms";

// The menu. Section links start with "/" so they work from every page, not just the home page.
export const menu = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#questions", label: "FAQs" },
  { href: "/accountants", label: "For accountants" },
];

export const trialLink = "/#pricing";
