# Innovista Solution — Website Architecture

## Application architecture

```mermaid
flowchart TB
    visitor[User: browser / mobile] --> edge[Vercel CDN / Edge]
    edge --> web[Next.js App Router]

    subgraph next[Next.js: frontend + server]
      pages[Pages: SSG / ISR / Server Components\nHome · Services · Blog · Case Studies · About · Contact · Payment]
      apis[Route Handlers / Server Actions\ncontact · quote · newsletter · SEO audit · payment order · payment verification · payment webhook]
      seo[SEO routes\nsitemap · robots · metadata · schema]
    end

    web --> next
    next --> cms[Headless CMS\nSanity or Strapi\nBlog · Services · Case Studies]
    next --> db[(PostgreSQL\nLeads · Orders · Payments)]
    apis --> mail[Email provider\nResend]
    apis --> gateway[Payment provider\nRazorpay candidate · provider TBD]
    gateway -->|signed webhook| apis
    apis -->|verified payment receipt / team alert| mail
```

## Payment journey

```mermaid
sequenceDiagram
    actor Customer
    participant Page as Next.js /payment
    participant API as Next.js payment API
    participant DB as PostgreSQL
    participant PG as Payment gateway
    participant Email as Resend

    Customer->>Page: Select approved service/package or enter invoice reference
    Page->>API: POST /api/payments/orders (product/reference, customer details)
    API->>DB: Create pending internal order with server-calculated amount
    API->>PG: Create provider order using secret credentials
    PG-->>API: Provider order ID + checkout details
    API-->>Page: Public checkout details (never the secret key)
    Page->>PG: Open hosted checkout
    PG-->>Page: Checkout result / payment signature
    Page->>API: POST /api/payments/verify
    API->>PG: Verify signature and fetch/check provider order/payment status
    PG-->>API: Verified status
    API->>DB: Idempotently update order/payment status
    PG->>API: Signed webhook: payment captured / failed / order paid
    API->>DB: Verify webhook, reconcile status, ignore duplicate event
    API->>Email: Send receipt / team alert after verified success
    Page->>API: GET /api/payments/orders/{orderId}
    API-->>Page: Current server-side payment status
```

The browser return URL is for displaying the latest status only. It does not prove that payment succeeded. The server verifies the provider response and reconciles signed webhooks before marking an order paid or sending fulfilment/receipt messages. Razorpay's docs describe creating the order on the server, verifying the payment signature, and listening for events such as `payment.captured`, `payment.failed`, and `order.paid`. [Standard integration](https://github.com/razorpay/markdown-docs/blob/master/payments/payment-gateway/quick-integration/integration-steps.md) · [Payment webhook events](https://github.com/razorpay/markdown-docs/blob/master/webhooks/payments.md)

## Routes to build

| Route | Responsibility |
| --- | --- |
| `/about` | Company story, mission, vision, and values. |
| `/services` | Services overview with links to all service details. |
| `/services/[slug]` | Search engine optimization, pay-per-click, email, social media, analytics and tracking, content writing, website design, web development, and online branding. |
| `/services/website-design/ecommerce-website-design` | E-commerce website design detail page. |
| `/services/website-design/dynamic-website-design` | Dynamic website design detail page. |
| `/support` | Support contact options and FAQs; uses verified company contact details and links to email/phone. |
| `/payment` | Checkout entry page. Final fields depend on whether customers pay an invoice, buy a service/package, or book a consultation. |
| `/payment/success` | Show the order's current server-confirmed status; don't trust a `success` query parameter. |
| `/payment/cancelled` | Explain that checkout was cancelled and let the customer retry or contact the team. |
| `POST /api/payments/orders` | Validate the request, calculate amount from trusted server data, save a pending order, then create the provider order. |
| `POST /api/payments/verify` | Verify the checkout signature and reconcile the provider payment/order. |
| `POST /api/webhooks/razorpay` | Verify webhook signature against the raw request body; process relevant events idempotently. |
| `GET /api/payments/orders/[orderId]` | Return only the current status for the owning customer/order reference. |

## Payment data and security

- Store `orders` and `payments` separately from marketing `leads`.
- Store amount as integer minor units (for INR, paise), currency, internal order ID, provider order/payment IDs, status, timestamps, and webhook event IDs.
- Calculate prices on the server from approved service/package records. Never accept the final amount from the browser as authoritative.
- Keep provider secret keys and webhook secrets in deployment environment variables. Only the provider's public checkout key may reach the browser.
- Verify signatures on the server. Validate webhook signatures and make event processing idempotent so provider retries cannot issue duplicate receipts or fulfilment.
- Mark an order paid only after verified provider status says the payment is captured/paid. Handle pending, failed, cancelled, refunded, and disputed states.
- Use the provider's hosted checkout; do not collect or store card numbers, CVV, UPI PINs, or banking credentials in this app.
- Test successful, failed, cancelled, duplicate-webhook, and refund flows in the provider's test mode before enabling live payments.

## Open decisions before implementation

1. What is being paid for: invoice, fixed service/package, or consultation booking?
2. Which gateway account is approved by the company? Razorpay is a candidate for an India-focused flow; confirm business eligibility, settlement account, and supported customer countries before production.
3. Who owns refunds, tax invoices/receipts, and customer payment support?
4. Which currencies and payment methods must be supported?

Until those are confirmed, `/payment` belongs in the architecture and sitemap, but its checkout fields, amount model, and provider integration should remain unimplemented.
