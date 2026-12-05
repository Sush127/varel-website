# VAREL commerce setup

## Connect Neon PostgreSQL
1. Create a Neon project and database. Choose a region close to the Vercel deployment and customers where available.
2. Copy the pooled connection string from Neon.
3. Connect Neon to the Vercel project and configure `DATABASE_URL` for Production, Preview and Development.
4. Keep the connection string private. Never put it in browser code or commit it.

## Apply the schema
Run `database/migrations/001_initial_commerce.sql` in the Neon SQL Editor. It creates products, orders and order_items. Seed products are deliberately unavailable for sale (zero price, zero stock, available_for_sale=false).

## Configure PhonePe
Activate a PhonePe Payment Gateway merchant account and obtain Standard Checkout credentials. Add the following as encrypted Vercel environment variables:
- `PHONEPE_CLIENT_ID`
- `PHONEPE_CLIENT_SECRET`
- `PHONEPE_CLIENT_VERSION` (as supplied by PhonePe)
- `PHONEPE_ENV` (`SANDBOX` during testing; `PRODUCTION` only after PhonePe enables live payments)
- `PHONEPE_CALLBACK_USERNAME`
- `PHONEPE_CALLBACK_PASSWORD`
- `NEXT_PUBLIC_SITE_URL` (canonical VAREL site URL)

Never share credentials in chat, source code, or public issues.

## Before accepting live orders
- Verify prices, pack sizes, labels, ingredients, nutrition and allergen declarations.
- Confirm stock and update database product records only after verification.
- Set shipping charges, PIN-code coverage, dispatch estimates, cancellation, refund and privacy terms.
- Test successful, failed, pending, duplicate and delayed PhonePe callbacks in sandbox.
- Verify payment status server-to-server before marking an order PAID or CONFIRMED.
- Run an end-to-end test order before going live.

The checkout endpoint rejects products until they are explicitly marked saleable and stocked. Do not enable products using provisional catalogue prices.
