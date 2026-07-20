"use client";

import { useEffect, useMemo, useState } from "react";
import { addCartItem, Product } from "../data";
import { fetchStoreBootstrap } from "../backend";

export default function Catalog({ items, showFilters = true, useUrlFilters = false, remote = false, productType }: { items:Product[]; showFilters?:boolean; useUrlFilters?:boolean; remote?:boolean; productType?:"book"|"stationery" }) {
  const [backendItems, setBackendItems] = useState<Product[]>(items);
  const [category, setCategory] = useState("সব");
  const [author, setAuthor] = useState("");
  const [publisher, setPublisher] = useState("");
  const [sort, setSort] = useState("featured");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!remote) return;
    fetchStoreBootstrap().then(data => setBackendItems(productType?data.products.filter(product=>product.productType===productType):data.products)).catch(() => setBackendItems(items));
  }, [remote, items, productType]);

  const sourceItems = remote ? backendItems : items;

  useEffect(() => {
    if (!useUrlFilters) return;
    const params = new URLSearchParams(window.location.search);
    setCategory(params.get("category") || "সব");
    setAuthor(params.get("author") || "");
    setPublisher(params.get("publisher") || "");
  }, [useUrlFilters]);

  const visible = useMemo(() => {
    const list = sourceItems.filter((p) =>
      (category === "সব" || p.category === category) &&
      (!author || p.author === author) &&
      (!publisher || p.publisher === publisher)
    );
    if (sort === "low") list.sort((a,b)=>a.price-b.price);
    if (sort === "high") list.sort((a,b)=>b.price-a.price);
    if (sort === "discount") list.sort((a,b)=>(b.oldPrice-b.price)-(a.oldPrice-a.price));
    return list;
  }, [sourceItems, category, author, publisher, sort]);
  const activeLabel = author ? `লেখক: ${author}` : publisher ? `প্রকাশনী: ${publisher}` : category !== "সব" ? `ক্যাটাগরি: ${category}` : "";
  const clearUrlFilters = () => {
    setCategory("সব");
    setAuthor("");
    setPublisher("");
    window.history.replaceState({}, "", window.location.pathname);
  };
  const add = (p:Product) => { addCartItem(p); setNotice(`${p.title} কার্টে যোগ হয়েছে`); window.setTimeout(()=>setNotice(""),1800); };
  return <div className={`catalog-layout ${showFilters ? "" : "catalog-layout-full"}`}>
    {showFilters && <aside className="filters reveal"><h3>ফিল্টার করুন</h3><button className={category==="সব"?"active":""} onClick={()=>setCategory("সব")}>সব বই <span>{sourceItems.length}</span></button>{[...new Set(sourceItems.map(p=>p.category))].map((c)=>{const n=sourceItems.filter(p=>p.category===c).length;return n?<button className={category===c?"active":""} onClick={()=>setCategory(c)} key={c}>{c}<span>{n}</span></button>:null})}</aside>}
    <div className="catalog-main">{activeLabel && <div className="active-catalog-filter reveal"><strong>{activeLabel}</strong><button onClick={clearUrlFilters}>সব বই দেখুন ×</button></div>}<div className="catalog-toolbar reveal"><span>{visible.length} টি পণ্য পাওয়া গেছে</span><select value={sort} onChange={(e)=>setSort(e.target.value)} aria-label="সাজান"><option value="featured">জনপ্রিয়তা</option><option value="low">কম দাম</option><option value="high">বেশি দাম</option><option value="discount">বেশি ছাড়</option></select></div>
      {visible.length ? <div className="catalog-grid">{visible.map((p,index)=>{const href=p.productType==="stationery"?"/stationery":`/product/${p.slug}`;return <article className="product-card reveal" style={{animationDelay:`${Math.min(index,7)*70}ms`}} key={p.id}><a href={href} className={`book-cover ${p.cover} ${p.coverUrl?"has-cover-image":""}`} style={p.coverUrl?{backgroundImage:`url(${p.coverUrl})`,backgroundSize:"cover",backgroundPosition:"center"}:undefined}><span className="discount">{p.badge}</span><small>{p.publisher}</small><strong>{p.title}</strong><i>{p.author}</i></a><div className="product-info"><a href={href}><h3>{p.title}</h3></a><p>{p.author}</p><div className="price-row"><span>৳{p.price}</span><del>৳{p.oldPrice}</del></div><button onClick={()=>add(p)}>কার্টে যোগ করুন</button></div></article>})}</div> : <div className="empty-catalog reveal"><strong>এই সংগ্রহে এখনো কোনো বই নেই</strong><p>অন্য লেখক বা ক্যাটাগরি থেকে বই খুঁজে দেখুন।</p><button onClick={clearUrlFilters}>সকল বই দেখুন</button></div>}
    </div>{notice&&<div className="toast">✓ {notice}</div>}
  </div>;
}
