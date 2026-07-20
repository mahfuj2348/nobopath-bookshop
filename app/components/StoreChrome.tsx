"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, products } from "../data";
import { fetchStoreBootstrap, StoreSettings } from "../backend";

export function StoreHeader() {
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);
  const [count, setCount] = useState(0);
  const [storeProducts, setStoreProducts] = useState(products);
  const [storeCategories, setStoreCategories] = useState(categories);
  const [settings, setSettings] = useState<StoreSettings>({});

  useEffect(() => {
    const update = () => {
      const cart = JSON.parse(localStorage.getItem("ponnik-cart") || "[]") as Array<{ quantity:number }>;
      setCount(cart.reduce((sum, item) => sum + item.quantity, 0));
    };
    update();
    window.addEventListener("ponnik-cart-updated", update);
    window.addEventListener("storage", update);
    return () => { window.removeEventListener("ponnik-cart-updated", update); window.removeEventListener("storage", update); };
  }, []);

  useEffect(() => {
    fetchStoreBootstrap().then(data => { setStoreProducts(data.products); setStoreCategories(data.categories.map(item=>item.name)); setSettings(data.settings); }).catch(()=>{});
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? storeProducts.filter((p) => `${p.title} ${p.author} ${p.publisher}`.toLowerCase().includes(q)).slice(0,5) : [];
  }, [query, storeProducts]);

  return <>
    <div className="promo-strip"><span>{settings.promo_left||"সারাদেশে দ্রুত ডেলিভারি"}</span><strong>{settings.promo_center||"বই হোক প্রতিদিনের সঙ্গী"}</strong><span>{settings.promo_right||"সহজ ক্যাশ অন ডেলিভারি"}</span></div>
    <header className="header inner-header">
      <div className="header-main container">
        <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="মেনু">☰</button>
        <a className="brand" href="/" aria-label="Nobopath Bookshop home"><img className="brand-logo" src="/nobopath-logo.png" alt="Nobopath Bookshop logo"/><span><strong>NOBOPATH</strong><small>{settings.tagline||"Bookshop"}</small></span></a>
        <div className="search-wrap"><span>⌕</span><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="বই, লেখক বা প্রকাশনী খুঁজুন" aria-label="খুঁজুন"/>
          {query && <div className="search-results">{results.length ? results.map((p)=><a className="search-result-link" href={`/product/${p.slug}`} key={p.id}><span>{p.title}<small>{p.author}</small></span><strong>৳{p.price}</strong></a>) : <p>কোনো বই পাওয়া যায়নি</p>}</div>}
        </div>
        <a className="cart-button" href="/cart"><span>🛒</span><span><small>{count} টি</small>কার্ট</span></a>
      </div>
      <nav className={`nav ${menu ? "nav-open" : ""}`}><div className="container nav-inner">
        <a href="/">হোম</a><details className="nav-dropdown"><summary>ক্যাটাগরি ▾</summary><div className="nav-dropdown-menu">{storeCategories.map((category)=><a href={`/products?category=${encodeURIComponent(category)}`} key={category}>{category}</a>)}<a className="all-categories" href="/categories">সকল ক্যাটাগরি →</a></div></details><a href="/authors">লেখক</a><a href="/publishers">প্রকাশনী</a><a href="/offers">অফার</a><a href="/stationery">স্টেশনারি</a><a className="support" href={`tel:${settings.phone||"+8809600000000"}`}>☎ {settings.phone||"সহায়তা"}</a>
      </div></nav>
    </header>
  </>;
}

export function StoreFooter() {
  const [settings, setSettings] = useState<StoreSettings>({});
  useEffect(()=>{fetchStoreBootstrap().then(data=>setSettings(data.settings)).catch(()=>{})},[]);
  return <footer className="footer"><div className="container footer-grid">
    <div><a className="brand footer-brand" href="/"><img className="brand-logo" src="/nobopath-logo.png" alt="Nobopath Bookshop logo"/><span><strong>NOBOPATH</strong><small>BOOKSHOP</small></span></a><p>বইয়ের সঙ্গে মানুষের সম্পর্ক আরও সহজ ও আনন্দময় করাই আমাদের লক্ষ্য।</p><div className="socials"><a href="#">f</a><a href="#">▶</a><a href="#">in</a></div></div>
    <div><h3>Nobopath Bookshop</h3><a href="/about">আমাদের সম্পর্কে</a><a href="/contact">যোগাযোগ</a><a href="/authors">লেখক</a><a href="/publishers">প্রকাশনী</a></div>
    <div><h3>সহায়তা</h3><a href="/track-order">অর্ডার ট্র্যাক</a><a href="/policies#return">রিটার্ন নীতিমালা</a><a href="/policies#terms">শর্তাবলী</a><a href="/policies#privacy">প্রাইভেসি</a></div>
    <div><h3>যোগাযোগ</h3><p>{settings.address||"পুরানা পল্টন, ঢাকা ১০০০"}</p><a href={`mailto:${settings.email||"hello@nobopathbookshop.com"}`}>{settings.email||"hello@nobopathbookshop.com"}</a><a href={`tel:${settings.phone||"+8809600000000"}`}>{settings.phone||"09600-000000"}</a><small>প্রতিদিন সকাল ৯টা–রাত ১০টা</small></div>
  </div><div className="container footer-bottom"><span>© ২০২৬ Nobopath Bookshop। সর্বস্বত্ব সংরক্ষিত।</span><span>VISA • bKash • NAGAD</span></div></footer>;
}

export function PageIntro({ eyebrow, title, description }: { eyebrow:string; title:string; description:string }) {
  return <section className="page-intro"><div className="page-orbit orbit-one"></div><div className="page-orbit orbit-two"></div><div className="container reveal"><span>{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section>;
}
