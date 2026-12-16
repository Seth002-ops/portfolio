export type Post = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  tags: string[];
  body: { heading?: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "mpesa-key-off-the-phone",
    title: "How I kept an M-Pesa API key off the phone",
    date: "2026-12-10",
    readTime: "4 min",
    excerpt:
      "The Fortpesa API key unlocks payments for a shop. It must never live inside an Android app. Here is how I moved the payment logic into Firebase Cloud Functions.",
    tags: ["Flutter", "Firebase", "M-Pesa", "Security"],
    body: [
      {
        paragraphs: [
          "DukaHub is a point-of-sale app for small shops. A cashier enters a sale, the customer pays by M-Pesa, and the sale is marked as paid. The payment provider is Fortpesa, which sends an STK Push to the customer's phone.",
          "An Android app can be unpacked. If the API key is inside the app, anyone can read it and send payment requests as the shop. So the key stays on the server.",
        ],
      },
      {
        heading: "The function split",
        paragraphs: [
          "The app calls three Firebase Cloud Functions. stkPush sends the payment prompt to Fortpesa and includes an Idempotency-Key so a double tap does not charge the customer twice. stkStatus asks Fortpesa for the current state of a transaction. fortpesaWebhook receives signed payment callbacks from Fortpesa and re-checks the transaction before it marks a payment as paid.",
          "A fourth function, unsavedPayments, lists M-Pesa payments that are paid but have no saved sale. The owner can then match them.",
        ],
      },
      {
        heading: "States and retries",
        paragraphs: [
          "Payments move through six states: pending, processing, success, failed, cancelled and expired. A late success after a timeout is kept instead of lost. Prompts are counted in one document per user instead of one document per minute, so counting stays exact and cheap.",
          "Idempotency handles the double-tap case. The state machine handles the late-webhook case. Together they cover the two ways payment apps usually break.",
        ],
      },
      {
        heading: "What I would tell another student",
        paragraphs: [
          "Move secrets to the server before you add features. Forcing the API key behind Cloud Functions also made the app simpler, because the client only sees one function call and a payment status.",
          "One honest note: the live Fortpesa account and key are still being set up. The payment code is built, but I will not claim a live payment until I test one on a real phone.",
        ],
      },
    ],
  },
  {
    slug: "nightly-mpesa-reconciliation",
    title: "Why my POS app checks M-Pesa payments at 00:15 every night",
    date: "2026-12-14",
    readTime: "3 min",
    excerpt:
      "Webhooks get lost. Phones go offline. A small Cloudflare Worker runs on a cron trigger and compares paid M-Pesa payments with saved sales, shop by shop.",
    tags: ["Cloudflare Workers", "M-Pesa", "Reliability"],
    body: [
      {
        paragraphs: [
          "In a shop, the customer pays, gets a confirmation SMS, and walks away. If the app crashed, or the webhook arrived late, the sale may not be saved. The owner then has money with no sale record, or a sale marked unpaid.",
          "Waiting for the customer to come back does not work. So the app checks by itself, every night.",
        ],
      },
      {
        heading: "The worker",
        paragraphs: [
          "A Cloudflare Worker on a cron trigger runs at 21:15 UTC, which is 00:15 in Kenya. It checks yesterday and the day before. It reads payments shop by shop, so one large shop cannot starve the others, and compares paid payments with the saved sales.",
          "This was a direct fix from a real bug: when I read payments only in one global batch, some shops got an empty report because earlier shops used up the limit. Reading shop by shop fixed it.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Reconciliation should be a separate process from the payment itself. The app stays fast, and the nightly job catches whatever the real-time path missed.",
          "It also gave me a good habit for every project: write down what happens when the happy path fails halfway. The answer is usually a small scheduled job, not more code in the UI.",
        ],
      },
    ],
  },
  {
    slug: "redis-rate-limiting-fastapi",
    title: "Adding Redis rate limiting and IP blocking to FastAPI behind a proxy",
    date: "2026-10-09",
    readTime: "5 min",
    excerpt:
      "slowapi gives per-route limits. It does not block a persistent abuser. Here is the Redis security layer I added to MentalCare Connect and the proxy trap I hit.",
    tags: ["FastAPI", "Redis", "Security"],
    body: [
      {
        paragraphs: [
          "MentalCare Connect has public login, signup and AI chat routes. On a free backend tier, a script could exhaust the AI key or try passwords all day. I wanted two layers: per-route limits and a temporary IP block for repeat offenders.",
          "The first layer is slowapi with per-route limits: login 5 per minute, register 3 per minute, AI chat 15 per minute. The second layer is a small Redis service.",
        ],
      },
      {
        heading: "The Redis security layer",
        paragraphs: [
          "The service keeps a request counter per IP per route with a time window. When a limit is crossed, the IP is added to a block list with a short expiry. A global limit of 180 requests per minute protects the whole API, and per-route rules protect the sensitive ones.",
          "Every limit hit is also saved as a SecurityEvent. The admin dashboard has a Security Hub where blocked IPs and recent events can be reviewed.",
        ],
      },
      {
        heading: "The proxy trap",
        paragraphs: [
          "Behind Render, the connection IP is the proxy, not the user. Every request looked like it came from the same address. Reading the first IP in x-forwarded-for (with x-real-ip and the socket address as fallbacks) fixed it and gave the right per-user limits.",
          "One more lesson: Redis can be down. Every cache call falls back to the database, and every security check falls back to the slowapi limiter, so a Redis outage slows the app but does not stop it.",
        ],
      },
    ],
  },
];
