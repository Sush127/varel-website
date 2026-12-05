import { ArrowRight, ArrowUpRight, Check, Leaf, Menu, Search, ShoppingBag, Sparkles, Truck } from "lucide-react";

const products = [
  { name: "Golden Raisins", detail: "Naturally sweet · 200 g", price: "₹149", image: "photo-1596591606975-97ee5cef3a1e", tag: "Bestseller" },
  { name: "Whole Almonds", detail: "Premium select · 200 g", price: "₹249", image: "photo-1508061253366-f7da158b6d46", tag: "Everyday favourite" },
  { name: "Classic Cashews", detail: "Whole kernels · 200 g", price: "₹279", image: "photo-1563412885-139e4045eb9c", tag: "Rich & creamy" },
];

const categories = [
  { name: "Raisins", sub: "Naturally sweet", image: "photo-1596591606975-97ee5cef3a1e" },
  { name: "Almonds", sub: "A daily essential", image: "photo-1508061253366-f7da158b6d46" },
  { name: "Cashews", sub: "Smooth & satisfying", image: "photo-1563412885-139e4045eb9c" },
  { name: "Gift boxes", sub: "Thoughtful giving", image: "photo-1607344645866-009c320c5ab8" },
];

function Photo({ id, className = "" }: { id: string; className?: string }) {
  return <div role="img" aria-label="Premium dry fruit selection" className={className} style={{ backgroundImage: `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85)` }} />;
}

export default function Home() {
  return (
    <main>
      <div className="announcement"><span>Thoughtfully sourced. Naturally good.</span><span className="announcement-right">Complimentary shipping on orders over ₹999 <ArrowUpRight size={13} /></span></div>
      <header className="nav wrap">
        <button className="icon-button mobile-menu" aria-label="Open menu"><Menu /></button>
        <a className="wordmark" href="#">VAREL<span>®</span><small>GOODNESS, GATHERED</small></a>
        <nav className="nav-links"><a href="#shop">Shop all</a><a href="#story">Our story</a><a href="#promise">Our promise</a><a href="#journal">Journal</a></nav>
        <div className="nav-actions"><button className="icon-button" aria-label="Search"><Search /></button><button className="icon-button bag" aria-label="Shopping bag"><ShoppingBag /><i>0</i></button></div>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A LITTLE CLOSER TO NATURE</p>
          <h1>Goodness,<br/><em>in its finest</em><br/>form.</h1>
          <p className="hero-description">Everyday nourishment, thoughtfully chosen. Discover a considered collection of dry fruits and farm-fresh favourites.</p>
          <a className="button dark" href="#shop">Explore the collection <ArrowRight size={16}/></a>
          <div className="hero-note"><span>01 / 03</span><span className="note-line"/><span>THE VAREL EDIT</span></div>
        </div>
        <div className="hero-visual">
          <Photo id="photo-1604495772376-9657f0035eb5" className="hero-photo"/>
          <div className="hero-stamp"><Leaf size={18}/><span>ROOTED IN<br/>NATURAL GOODNESS</span></div>
          <div className="hero-caption"><span>THE EVERYDAY HARVEST</span><span>01 — 2026</span></div>
        </div>
      </section>

      <section className="trust-strip" id="promise"><div className="wrap trust-inner"><div><Leaf/><span>Thoughtfully selected</span></div><div><Sparkles/><span>Quality you can feel</span></div><div><Truck/><span>Delivered with care</span></div><div><Check/><span>Goodness, made simple</span></div></div></section>

      <section className="section wrap" id="shop">
        <div className="section-heading"><div><p className="eyebrow">A GOOD PLACE TO BEGIN</p><h2>Find your <em>favourite.</em></h2></div><a className="text-link" href="#products">View all products <ArrowUpRight size={16}/></a></div>
        <div className="category-grid">{categories.map((c, i)=><a className="category-card" href="#products" key={c.name}><Photo id={c.image}/><span className="category-number">0{i+1}</span><div className="category-info"><div><h3>{c.name}</h3><p>{c.sub}</p></div><span className="circle-arrow"><ArrowUpRight size={17}/></span></div></a>)}</div>
      </section>

      <section className="featured" id="products"><div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">THE VAREL FAVOURITES</p><h2>Little things. <em>Big goodness.</em></h2></div><a className="text-link" href="#shop">Shop the edit <ArrowUpRight size={16}/></a></div>
        <div className="product-grid">{products.map((p)=><article className="product-card" key={p.name}><div className="product-image"><Photo id={p.image}/><span className="product-tag">{p.tag}</span><button className="quick-add" aria-label={`Add ${p.name} to bag`}><ShoppingBag size={17}/></button></div><div className="product-meta"><div><h3>{p.name}</h3><p>{p.detail}</p></div><strong>{p.price}</strong></div></article>)}</div>
      </div></section>

      <section className="story wrap" id="story"><div className="story-image"><Photo id="photo-1518843875459-f738682238a6"/><span className="story-seal">FROM<br/>SOURCE<br/>TO YOU</span></div><div className="story-copy"><p className="eyebrow">A MORE THOUGHTFUL WAY</p><h2>Good food has<br/>a <em>good story.</em></h2><p>We believe the little choices we make every day can feel a little more considered. VAREL brings together nature’s simple goodness with care at every step — from choosing what goes in, to how it reaches you.</p><a className="button outline" href="#promise">Discover our approach <ArrowRight size={16}/></a><span className="signature">The VAREL way <Leaf size={17}/></span></div></section>

      <section className="quote-band" id="journal"><div className="wrap quote-inner"><span className="quote-mark">“</span><p>Make room for the<br/><em>good things.</em></p><span className="quote-foot">A SMALL REMINDER FROM VAREL</span></div></section>

      <footer className="footer"><div className="wrap"><div className="footer-main"><div><a className="wordmark footer-logo" href="#">VAREL<span>®</span><small>GOODNESS, GATHERED</small></a><p className="footer-blurb">A little closer to nature.<br/>A little more goodness, every day.</p></div><div className="footer-links"><div><b>EXPLORE</b><a href="#shop">Shop all</a><a href="#story">Our story</a><a href="#promise">Our promise</a></div><div><b>NEED A HAND?</b><a href="mailto:hello@varel.in">Contact us</a><a href="#journal">FAQs</a><a href="#journal">Shipping & returns</a></div><div><b>STAY IN THE KNOW</b><p>Notes on good food and thoughtful living.</p><form><input aria-label="Email address" placeholder="Your email address"/><button aria-label="Subscribe"><ArrowRight size={17}/></button></form></div></div></div><div className="footer-bottom"><span>© 2026 VAREL. ALL RIGHTS RESERVED.</span><span>MADE WITH CARE, IN INDIA.</span><span>INSTAGRAM ↗</span></div></div></footer>
    </main>
  );
}