"use client";

import Link from "next/link";
import { createContext, useContext, useMemo, useState } from "react";
import { ArrowRight, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";

type CartLine = { id:string; name:string; size:string; price:number; quantity:number; image:string };
type StoreContextValue = { cart:CartLine[]; add:(item:Omit<CartLine,"quantity">)=>void; remove:(id:string)=>void; count:number; wishlist:string[]; toggleWish:(id:string)=>void };
const StoreContext=createContext<StoreContextValue|null>(null);
export function useStore(){const value=useContext(StoreContext);if(!value)throw new Error("useStore must be used inside StoreProvider");return value;}
export function StoreProvider({children}:{children:React.ReactNode}){
 const [cart,setCart]=useState<CartLine[]>([]);const [wishlist,setWishlist]=useState<string[]>([]);
 const add=(item:Omit<CartLine,"quantity">)=>setCart(old=>{const found=old.find(x=>x.id===item.id);return found?old.map(x=>x.id===item.id?{...x,quantity:x.quantity+1}:x):[...old,{...item,quantity:1}]});
 const remove=(id:string)=>setCart(old=>old.filter(x=>x.id!==id));
 const toggleWish=(id:string)=>setWishlist(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const value=useMemo(()=>({cart,add,remove,count:cart.reduce((n,x)=>n+x.quantity,0),wishlist,toggleWish}),[cart,wishlist]);
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function Header(){
 const [menu,setMenu]=useState(false);const [search,setSearch]=useState(false);const [query,setQuery]=useState("");const [bag,setBag]=useState(false);const store=useStore();
 return <>
  <div className="announcement"><span>Nature’s finest. Thoughtfully chosen.</span><span>AN EVERYDAY KIND OF GOODNESS</span></div>
  <header className="site-header"><div className="header-inner wrap">
   <button className="plain-icon mobile-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
   <Link href="/" className="brandmark">VAREL<span>®</span><small>NATURE’S FINEST · THOUGHTFULLY CHOSEN</small></Link>
   <nav className={menu?"main-nav open":"main-nav"}><Link onClick={()=>setMenu(false)} href="/shop">Shop</Link><Link onClick={()=>setMenu(false)} href="/our-story">Our story</Link><Link onClick={()=>setMenu(false)} href="/sourcing">Our sourcing</Link><Link onClick={()=>setMenu(false)} href="/corporate-gifting">Gifting</Link><Link onClick={()=>setMenu(false)} href="/wholesale">Wholesale</Link><Link onClick={()=>setMenu(false)} href="/contact">Contact</Link></nav>
   <div className="header-tools"><button className="plain-icon" aria-label="Search" onClick={()=>setSearch(!search)}><Search/></button><Link className="plain-icon wishlist-link" href="/shop" aria-label="Wishlist"><Heart/><span>{store.wishlist.length}</span></Link><button className="plain-icon bag-trigger" onClick={()=>setBag(true)} aria-label="Shopping bag"><ShoppingBag/><span>{store.count}</span></button></div>
  </div></header>
  {search&&<div className="search-panel"><div className="wrap search-inner"><Search/><input autoFocus placeholder="Search almonds, cashews, raisins…" value={query} onChange={e=>setQuery(e.target.value)}/><Link href={`/shop?q=${encodeURIComponent(query)}`} onClick={()=>setSearch(false)}>Search <ArrowRight size={16}/></Link><button className="plain-icon" onClick={()=>setSearch(false)} aria-label="Close search"><X/></button></div></div>}
  {bag&&<div className="drawer-backdrop" onClick={()=>setBag(false)}><aside className="bag-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-heading"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your bag <em>({store.count})</em></h2></div><button className="plain-icon" onClick={()=>setBag(false)} aria-label="Close bag"><X/></button></div>{store.cart.length===0?<div className="empty-bag"><ShoppingBag/><p>Your bag is waiting for a little goodness.</p><Link className="button button-dark" href="/shop" onClick={()=>setBag(false)}>Explore the shop <ArrowRight size={16}/></Link></div>:<><div className="bag-lines">{store.cart.map(item=><div className="bag-line" key={item.id}><div className="bag-thumb" style={{backgroundImage:`url(${item.image})`}}/><div className="bag-line-info"><b>{item.name}</b><span>{item.size} · Qty {item.quantity}</span><strong>₹{(item.price*item.quantity).toLocaleString("en-IN")}</strong><button onClick={()=>store.remove(item.id)}>Remove</button></div></div>)}</div><div className="bag-bottom"><p>Shipping and taxes are calculated at checkout.</p><div className="bag-total"><span>Subtotal</span><b>₹{store.cart.reduce((n,x)=>n+x.price*x.quantity,0).toLocaleString("en-IN")}</b></div><button className="button button-dark full" disabled>Checkout coming soon</button><small>Secure checkout will be enabled after payment and shipping setup.</small></div></>}</aside></div>}
 </>;
}
export function Footer(){return <footer className="site-footer"><div className="wrap"><div className="footer-top"><div><Link href="/" className="brandmark footer-brand">VAREL<span>®</span><small>NATURE’S FINEST · THOUGHTFULLY CHOSEN</small></Link><p className="footer-story">A considered collection of dry fruits and agricultural goodness, for everyday rituals and thoughtful giving.</p></div><div className="footer-column"><b>DISCOVER</b><Link href="/shop">Shop all</Link><Link href="/our-story">Our story</Link><Link href="/sourcing">Our sourcing</Link><Link href="/corporate-gifting">Corporate gifting</Link></div><div className="footer-column"><b>BUSINESS</b><Link href="/wholesale">Wholesale & B2B</Link><Link href="/contact">Contact</Link><Link href="/contact">FAQs</Link></div><div className="footer-column"><b>THE DETAILS</b><Link href="/policies">Shipping & returns</Link><Link href="/policies">Privacy policy</Link><Link href="/policies">Terms & conditions</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} VAREL. ALL RIGHTS RESERVED.</span><span>MADE WITH CARE, IN INDIA.</span><span>INSTAGRAM · COMING SOON</span></div></div></footer>}
export function PageShell({children}:{children:React.ReactNode}){return <StoreProvider><Header/>{children}<Footer/></StoreProvider>}
