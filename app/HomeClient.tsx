"use client";

import { useEffect, useMemo, useState } from "react";
import { addCartItem, categories as bookCategories, Product, products } from "./data";
import { fetchStoreBootstrap, StoreSettings } from "./backend";

function ProductCard({ product, addToCart }: { product: Product; addToCart: (product: Product) => void }) {
  const href = product.productType === "stationery" ? "/stationery" : `/product/${product.slug}`;
  return (
    <article className="product-card">
      <a href={href} className={`book-cover ${product.cover} ${product.coverUrl?"has-cover-image":""}`} style={product.coverUrl?{backgroundImage:`url(${product.coverUrl})`,backgroundSize:"cover",backgroundPosition:"center"}:undefined} aria-label={`${product.title} বইয়ের কভার`}>
        <span className="discount">{product.badge}</span>
        <small>Nobopath Bookshop</small>
        <strong>{product.title}</strong>
        <i>{product.author}</i>
      </a>
      <div className="product-info">
        <a href={href}><h3>{product.title}</h3></a>
        <p>{product.author}</p>
        <div className="price-row">
          <span>৳{product.price}</span>
          <del>৳{product.oldPrice}</del>
        </div>
        <button onClick={() => addToCart(product)} aria-label={`${product.title} কার্টে যোগ করুন`}>
          কার্টে যোগ করুন
        </button>
      </div>
    </article>
  );
}

export default function HomeClient() {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Array<{product:Product;quantity:number}>>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [storeProducts, setStoreProducts] = useState(products);
  const [storeCategories, setStoreCategories] = useState(bookCategories);
  const [settings, setSettings] = useState<StoreSettings>({});
  const [content, setContent] = useState<Array<Record<string,unknown>>>([]);

  useEffect(()=>{const sync=()=>setCart(JSON.parse(localStorage.getItem("ponnik-cart")||"[]"));sync();window.addEventListener("ponnik-cart-updated",sync);return()=>window.removeEventListener("ponnik-cart-updated",sync)},[]);
  useEffect(()=>{fetchStoreBootstrap().then(data=>{setStoreProducts(data.products);setStoreCategories(data.categories.map(item=>item.name));setSettings(data.settings);setContent(data.content)}).catch(()=>{})},[]);

  const sections = useMemo(() => {
    const books=storeProducts.filter(product=>product.productType!=="stationery");
    const best=books.filter(product=>product.bestseller);
    const recent=books.filter(product=>product.newArrival);
    const prep=books.filter(product=>["ভর্তি প্রস্তুতি","চাকরি প্রস্তুতি","একাডেমিক","ভাষা শিক্ষা"].includes(product.category));
    const religious=books.filter(product=>product.category==="ইসলামি বই");
    return [
      {title:"বেস্ট সেলার",items:(best.length?best:books).slice(0,6)},
      {title:"সাম্প্রতিক বই",items:(recent.length?recent:[...books].reverse()).slice(0,6)},
      {title:"ভর্তি ও চাকরি প্রস্তুতি",items:(prep.length?prep:books).slice(0,6)},
      {title:"ধর্মীয় বই",items:(religious.length?religious:books).slice(0,6)},
    ];
  },[storeProducts]);
  const publisherNames=useMemo(()=>[...new Set(storeProducts.map(product=>product.publisher))].slice(0,7),[storeProducts]);
  const authorNames=useMemo(()=>[...new Set(storeProducts.map(product=>product.author))].slice(0,6),[storeProducts]);
  const hero=content.find(item=>item.type==="hero");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? storeProducts.filter((p) => `${p.title} ${p.author} ${p.publisher}`.toLowerCase().includes(q)) : [];
  }, [query,storeProducts]);

  const total = cart.reduce((sum, item) => sum + item.product.price*item.quantity, 0);
  const addToCart = (product: Product) => {
    addCartItem(product);
    setCartOpen(true);
  };
  const removeFromCart=(id:number)=>{const next=cart.filter(item=>item.product.id!==id);setCart(next);localStorage.setItem("ponnik-cart",JSON.stringify(next));window.dispatchEvent(new Event("ponnik-cart-updated"))};

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">মূল অংশে যান</a>
      <div className="promo-strip">
        <span>{settings.promo_left||"সারাদেশে দ্রুত ডেলিভারি"}</span>
        <strong>{settings.promo_center||"বই হোক প্রতিদিনের সঙ্গী"}</strong>
        <span>{settings.promo_right||"সহজ ক্যাশ অন ডেলিভারি"}</span>
      </div>

      <header className="header">
        <div className="header-main container">
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="মেনু খুলুন">☰</button>
          <a className="brand" href="#" aria-label="Nobopath Bookshop home">
            <img className="brand-logo" src="/nobopath-logo.png" alt="Nobopath Bookshop logo"/>
            <span><strong>NOBOPATH</strong><small>{settings.tagline||"Bookshop"}</small></span>
          </a>
          <div className="search-wrap">
            <span>⌕</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="বই, লেখক বা প্রকাশনী খুঁজুন" aria-label="বই খুঁজুন" />
            {query && (
              <div className="search-results">
                {results.length ? results.slice(0, 5).map((item) => (
                  <button key={item.id} onClick={() => { setQuery(item.title); setCartOpen(false); }}>
                    <span>{item.title}<small>{item.author}</small></span><strong>৳{item.price}</strong>
                  </button>
                )) : <p>কোনো বই পাওয়া যায়নি</p>}
              </div>
            )}
          </div>
          <button className="cart-button" onClick={() => setCartOpen(!cartOpen)} aria-label="শপিং কার্ট">
            <span>🛒</span><span><small>{cart.reduce((sum,item)=>sum+item.quantity,0)} টি</small>৳{total}</span>
          </button>
        </div>
        <nav className={`nav ${menuOpen ? "nav-open" : ""}`} aria-label="প্রধান নেভিগেশন">
          <div className="container nav-inner">
            <a href="/">হোম</a><details className="nav-dropdown"><summary>ক্যাটাগরি ▾</summary><div className="nav-dropdown-menu">{storeCategories.map((category)=><a href={`/products?category=${encodeURIComponent(category)}`} key={category}>{category}</a>)}<a className="all-categories" href="/categories">সকল ক্যাটাগরি →</a></div></details><a href="/authors">লেখক</a><a href="/publishers">প্রকাশনী</a><a href="/offers">অফার</a><a href="/stationery">স্টেশনারি</a>
            <a className="support" href={`tel:${settings.phone||"+8809600000000"}`}>☎ {settings.phone||"09600-000000"}</a>
          </div>
        </nav>
      </header>

      {cartOpen && (
        <aside className="cart-drawer" aria-label="কার্টের পণ্য">
          <div className="cart-title"><strong>আপনার কার্ট</strong><button onClick={() => setCartOpen(false)}>×</button></div>
          {cart.length === 0 ? <p className="empty-cart">কার্ট এখনো খালি</p> : cart.map(({product,quantity}) => (
            <div className="cart-item" key={product.id}><span className={`mini-cover ${product.cover}`}>প</span><span>{product.title}<small>{product.author} • {quantity} টি</small></span><strong>৳{product.price*quantity}</strong><button className="drawer-remove" onClick={()=>removeFromCart(product.id)} aria-label={`${product.title} কার্ট থেকে মুছুন`}>🗑</button></div>
          ))}
          <div className="cart-total"><span>সর্বমোট</span><strong>৳{total}</strong></div>
          <a className="checkout" href="/checkout">চেকআউট করুন</a>
        </aside>
      )}

      <main id="main">
        <section className="hero container">
          <div className="hero-copy">
            <span className="eyebrow">পাঠকের উৎসব • ২০২৬</span>
            <h1>{String(hero?.title||"প্রিয় বই, এবার আপনার দোরগোড়ায়")}</h1>
            <p>{String(hero?.subtitle||"নতুন বই থেকে বেস্ট সেলার—সবকিছু এক জায়গায়। সারাদেশে দ্রুত ডেলিভারি ও নিরাপদ পেমেন্ট।")}</p>
            <div className="hero-actions"><a href={String(hero?.link_url||"#বেস্ট-সেলার")}>{String(hero?.button_text||"এখনই কিনুন")}</a><a href="#অফার">অফার দেখুন →</a></div>
            <div className="trust-row"><span>✓ ১০০% আসল বই</span><span>✓ দ্রুত ডেলিভারি</span></div>
          </div>
          <div className="hero-art" aria-label="বইয়ের সংগ্রহ">
            <div className="sun"></div>
            <div className="floating-note note-one">৩০%<small>পর্যন্ত ছাড়</small></div>
            <div className="floating-note note-two">১০,০০০+<small>বইয়ের সংগ্রহ</small></div>
            <div className="hero-book book-a"><small>একুশের</small><strong>বইমেলা</strong><i>নতুন সব গল্প</i></div>
            <div className="hero-book book-b"><small>আজকের</small><strong>বেস্ট<br/>সেলার</strong><i>পাঠকের পছন্দ</i></div>
            <div className="hero-book book-c"><small>বিশেষ</small><strong>সংস্করণ</strong><i>সংগ্রহে রাখুন</i></div>
          </div>
        </section>

        <section className="quick-benefits container">
          <div><span>🚚</span><p><strong>দ্রুত ডেলিভারি</strong>সারাদেশে ২–৪ দিনে</p></div>
          <div><span>◈</span><p><strong>নিরাপদ পেমেন্ট</strong>বিকাশ, নগদ ও কার্ড</p></div>
          <div><span>↻</span><p><strong>সহজ রিটার্ন</strong>৭ দিনের মধ্যে</p></div>
          <div><span>☏</span><p><strong>সার্বক্ষণিক সহায়তা</strong>সকাল ৯টা–রাত ১০টা</p></div>
        </section>

        <section className="categories container" id="ক্যাটাগরি">
          <a href="#বেস্ট-সেলার"><span>📚</span><strong>বেস্ট সেলার</strong><small>২,৪৫০+ বই</small></a>
          <a href="#ভর্তি-ও-চাকরি-প্রস্তুতি"><span>🎓</span><strong>ভর্তি প্রস্তুতি</strong><small>১,২০০+ বই</small></a>
          <a href="/products"><span>🧸</span><strong>শিশু-কিশোর</strong><small>নতুন বই দেখুন</small></a>
          <a href="#ধর্মীয়-বই"><span>☾</span><strong>ধর্মীয় বই</strong><small>১,৭০০+ বই</small></a>
          <a href="/stationery"><span>✏️</span><strong>স্টেশনারি</strong><small>সব পণ্য দেখুন</small></a>
          <a href="/categories"><span>▦</span><strong>সকল ক্যাটাগরি</strong><small>এক্সপ্লোর করুন</small></a>
        </section>

        {sections.map((section, sectionIndex) => (
          <section className="product-section container" id={section.title.replaceAll(' ', '-')} key={section.title}>
            <div className="section-heading">
              <div><span>{sectionIndex === 0 ? 'পাঠকের সবচেয়ে পছন্দ' : sectionIndex === 1 ? 'এই সপ্তাহের নতুন সংযোজন' : 'আপনার জন্য নির্বাচিত'}</span><h2>{section.title}</h2></div>
              <a href="/products">আরো দেখুন <b>→</b></a>
            </div>
            <div className="product-grid">{section.items.map((product) => <ProductCard key={`${section.title}-${product.id}`} product={product} addToCart={addToCart} />)}</div>
          </section>
        ))}

        <section className="offer-banner container" id="অফার">
          <div><span>শুধু এই সপ্তাহে</span><h2>বই কিনুন, আনন্দ জমুক</h2><p>৳৯৯৯ বা তার বেশি অর্ডারে ডেলিভারি চার্জ একদম ফ্রি</p><a href="#বেস্ট-সেলার">অফারটি নিন →</a></div>
          <div className="gift-stack"><span>FREE</span><strong>DELIVERY</strong><i>৳৯৯৯+</i></div>
        </section>

        <section className="people-section container" id="লেখক">
          <div className="section-heading"><div><span>যাদের লেখা পাঠকপ্রিয়</span><h2>জনপ্রিয় লেখক</h2></div><a href="/authors">সব লেখক →</a></div>
          <div className="people-grid">{authorNames.map((name, index) => <a href={`/products?author=${encodeURIComponent(name)}`} key={name}><span className={`avatar avatar-${index + 1}`}>{name.slice(0,1)}</span><strong>{name}</strong><small>লেখকের বই দেখুন →</small></a>)}</div>
        </section>

        <section className="publisher-section" id="প্রকাশনী">
          <div className="container"><p>জনপ্রিয় প্রকাশনী</p><div>{publisherNames.map((publisher) => <a href={`/products?publisher=${encodeURIComponent(publisher)}`} key={publisher}>{publisher}</a>)}</div></div>
        </section>

        <section className="newsletter container">
          <div><span>Nobopath পাঠচক্র</span><h2>নতুন বই ও বিশেষ অফারের খবর সবার আগে পান</h2></div>
          <form onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="আপনার ইমেইল ঠিকানা" aria-label="ইমেইল ঠিকানা" required/><button>সাবস্ক্রাইব</button></form>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div><a className="brand footer-brand" href="#"><img className="brand-logo" src="/nobopath-logo.png" alt="Nobopath Bookshop logo"/><span><strong>NOBOPATH</strong><small>{settings.tagline||"Bookshop"}</small></span></a><p>বইয়ের সঙ্গে মানুষের সম্পর্ক আরও সহজ ও আনন্দময় করাই আমাদের লক্ষ্য।</p><div className="socials"><a href={settings.facebook||"#"}>f</a><a href={settings.youtube||"#"}>▶</a><a href={settings.instagram||"#"}>in</a></div></div>
          <div><h3>Nobopath Bookshop</h3><a href="/about">আমাদের সম্পর্কে</a><a href="/contact">যোগাযোগ</a><a href="/authors">লেখক</a><a href="/publishers">প্রকাশনী</a></div>
          <div><h3>সহায়তা</h3><a href="/track-order">অর্ডার ট্র্যাক</a><a href="/policies#return">রিটার্ন নীতিমালা</a><a href="/policies#terms">শর্তাবলী</a><a href="/policies#privacy">প্রাইভেসি</a></div>
          <div><h3>যোগাযোগ</h3><p>{settings.address||"পুরানা পল্টন, ঢাকা ১০০০"}</p><a href={`mailto:${settings.email||"hello@nobopathbookshop.com"}`}>{settings.email||"hello@nobopathbookshop.com"}</a><a href={`tel:${settings.phone||"+8809600000000"}`}>{settings.phone||"09600-000000"}</a><small>প্রতিদিন সকাল ৯টা–রাত ১০টা</small></div>
        </div>
        <div className="container footer-bottom"><span>© ২০২৬ Nobopath Bookshop। সর্বস্বত্ব সংরক্ষিত।</span><span>নিরাপদ পেমেন্ট: VISA • bKash • NAGAD</span></div>
      </footer>
    </div>
  );
}
