"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, LockKeyhole, ShieldCheck } from "lucide-react";
import { useStore } from "@/components/storefront";

export default function CheckoutPage() {
  const store = useStore();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", landmark: "", city: "", state: "", pincode: "" });
  const [attempted, setAttempted] = useState(false);
  const [notice, setNotice] = useState("");
  const subtotal = store.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const update = (key: keyof typeof form, value: string) => setForm(old => ({ ...old, [key]: value }));
  const valid = form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && /^[6-9]\d{9}$/.test(form.phone) && form.address.trim() && form.city.trim() && form.state.trim() && /^\d{6}$/.test(form.pincode) && store.cart.length > 0 && store.cart.every(item => item.price > 0);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    setAttempted(true);
    if (!valid) return;
    setNotice("Your details look complete. Secure order storage and PhonePe merchant credentials still need to be connected before a real payment can be accepted. No order has been placed and no payment has been taken.");
  }
  if (!store.cart.length) return <main><section className="page-hero"><p className="eyebrow">YOUR BAG</p><h1>Nothing here <em>just yet.</em></h1><p>Add a few favourites before moving to checkout.</p><Link className="button button-dark" href="/shop">Explore the shop</Link></section></main>;
  return <main>
    <section className="page-hero checkout-hero"><p className="eyebrow">A THOUGHTFUL ORDER, FROM START TO FINISH</p><h1>Secure <em>checkout.</em></h1><p>Review your selection and enter your delivery details. PhonePe is the planned payment partner for VAREL.</p></section>
    <div className="wrap checkout-layout">
      <form className="enquiry-form checkout-form" onSubmit={submit} noValidate>
        <div className="checkout-section-heading"><span className="eyebrow">01 / DELIVERY DETAILS</span><h2>Where should we send it?</h2></div>
        <label>Full name<input value={form.name} onChange={e=>update("name",e.target.value)} autoComplete="name" placeholder="Your full name" required /></label>
        <div className="form-row">
          <label>Email address<input type="email" value={form.email} onChange={e=>update("email",e.target.value)} autoComplete="email" placeholder="you@example.com" required /></label>
          <label>Mobile number<input type="tel" value={form.phone} onChange={e=>update("phone",e.target.value)} autoComplete="tel" maxLength={10} placeholder="10-digit mobile number" required /></label>
        </div>
        <label>House / flat, street and area<input value={form.address} onChange={e=>update("address",e.target.value)} autoComplete="street-address" placeholder="Delivery address" required /></label>
        <label>Landmark (optional)<input value={form.landmark} onChange={e=>update("landmark",e.target.value)} placeholder="Nearby landmark" /></label>
        <div className="form-row">
          <label>City<input value={form.city} onChange={e=>update("city",e.target.value)} autoComplete="address-level2" placeholder="City" required /></label>
          <label>State<input value={form.state} onChange={e=>update("state",e.target.value)} autoComplete="address-level1" placeholder="State" required /></label>
        </div>
        <label>PIN code<input value={form.pincode} onChange={e=>update("pincode",e.target.value)} autoComplete="postal-code" maxLength={6} placeholder="6-digit PIN code" required /></label>
        {attempted && !valid && <p className="checkout-error">Please complete all required fields and ensure every selected product has a confirmed price.</p>}
        {notice && <p className="checkout-notice" role="status">{notice}</p>}
        <div className="checkout-payment-note"><LockKeyhole size={17}/><div><b>Payment partner: PhonePe</b><span>UPI, cards and net banking will be offered after merchant credentials, order storage and payment verification are configured.</span></div></div>
        <button className="button button-dark full" type="submit" disabled>PhonePe payment setup pending</button>
        <p className="form-footnote">This checkout is a development preview. Submitting this form does not place an order or transmit your personal details.</p>
      </form>
      <aside className="checkout-summary">
        <div className="checkout-section-heading"><span className="eyebrow">02 / ORDER SUMMARY</span><h2>Your selection</h2></div>
        {store.cart.map(item=><div className="checkout-item" key={item.id}><div className="checkout-thumb" style={{backgroundImage:`url(${item.image})`}}/><div><b>{item.name}</b><span>{item.size} · Qty {item.quantity}</span></div><strong>{item.price ? `₹${(item.price*item.quantity).toLocaleString("en-IN")}` : "Price TBC"}</strong></div>)}
        <div className="checkout-total"><span>Subtotal</span><b>₹{subtotal.toLocaleString("en-IN")}</b></div>
        <p className="checkout-shipping">Shipping charges and delivery estimates will be shown once VAREL’s shipping rules are configured.</p>
        <div className="checkout-assurance"><ShieldCheck size={17}/><span>Payment verification will happen on VAREL’s server—not in the browser.</span></div>
        <Link className="checkout-back" href="/shop"><ArrowLeft size={14}/> Continue shopping</Link>
      </aside>
    </div>
  </main>;
}
