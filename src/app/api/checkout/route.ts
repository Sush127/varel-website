import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getSql } from "@/lib/db";

export const runtime = "nodejs";

type CheckoutBody = {
  customer?: { name?: string; email?: string; phone?: string };
  shippingAddress?: { line1?: string; landmark?: string; city?: string; state?: string; pincode?: string };
  items?: Array<{ productId?: string; quantity?: number }>;
};

export async function POST(request: Request) {
  let body: CheckoutBody;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request body" }, { status: 400 }); }

  const customer = body.customer ?? {};
  const address = body.shippingAddress ?? {};
  const items = body.items ?? [];
  if (!customer.name?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email ?? "") ||
      !/^[6-9]\d{9}$/.test(customer.phone ?? "") || !address.line1?.trim() ||
      !address.city?.trim() || !address.state?.trim() || !/^\d{6}$/.test(address.pincode ?? "") ||
      !items.length || items.length > 30 ||
      items.some(i => !i.productId || !Number.isInteger(i.quantity) || (i.quantity ?? 0) < 1 || (i.quantity ?? 0) > 20)) {
    return NextResponse.json({ error: "Please provide valid customer, delivery and cart details." }, { status: 400 });
  }

  try {
    const sql = getSql();
    const merchantOrderId = `VAREL_${randomUUID().replaceAll("-", "").slice(0, 24)}`;
    const normalizedItems = items.map(i => ({ product_id: i.productId, quantity: i.quantity }));
    const [result] = await sql`
      WITH requested AS (
        SELECT product_id, SUM(quantity)::int AS quantity
        FROM jsonb_to_recordset(${JSON.stringify(normalizedItems)}::jsonb) AS x(product_id text, quantity int)
        GROUP BY product_id
      ),
      verified AS (
        SELECT COUNT(*)::int AS matched, COALESCE(SUM(p.price_paise * r.quantity), 0)::int AS subtotal,
               BOOL_AND(p.available_for_sale AND p.stock_quantity >= r.quantity AND p.price_paise > 0) AS saleable
        FROM requested r JOIN products p ON p.id = r.product_id
      ),
      created AS (
        INSERT INTO orders (
          merchant_order_id, customer_name, customer_email, customer_phone,
          shipping_address, subtotal_paise, total_paise
        )
        SELECT ${merchantOrderId}, ${customer.name.trim()}, ${customer.email.trim().toLowerCase()},
               ${customer.phone}, ${JSON.stringify(address)}::jsonb, v.subtotal, v.subtotal
        FROM verified v
        WHERE v.matched = (SELECT COUNT(*) FROM requested) AND v.saleable = TRUE
        RETURNING id, merchant_order_id, total_paise, payment_state
      ),
      inserted_items AS (
        INSERT INTO order_items (order_id, product_id, product_name, unit_price_paise, quantity, line_total_paise)
        SELECT c.id, p.id, p.name, p.price_paise, r.quantity, p.price_paise * r.quantity
        FROM created c CROSS JOIN requested r JOIN products p ON p.id = r.product_id
        RETURNING order_id
      )
      SELECT c.merchant_order_id, c.total_paise, c.payment_state
      FROM created c
    `;
    if (!result) {
      return NextResponse.json({ error: "Checkout is not open yet. Product pricing, stock and sale approval must be confirmed first." }, { status: 409 });
    }
    return NextResponse.json({ order: result, message: "Order draft created. Payment has not been initiated." }, { status: 201 });
  } catch (error) {
    console.error("VAREL checkout error", error);
    return NextResponse.json({ error: "Checkout is temporarily unavailable." }, { status: 503 });
  }
}
