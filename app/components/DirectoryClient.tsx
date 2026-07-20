"use client";
import { useEffect, useState } from "react";
import { fetchStoreBootstrap, StoreBootstrap } from "../backend";
import { products as fallbackProducts } from "../data";

type Kind="authors"|"publishers"|"categories";
const icons=["✦","☾","↗","⌛","🎓","◎","▤","A","৳","✎"];

export default function DirectoryClient({kind}:{kind:Kind}){
  const [data,setData]=useState<StoreBootstrap|null>(null);
  useEffect(()=>{fetchStoreBootstrap().then(setData).catch(()=>{})},[]);
  const products=data?.products||fallbackProducts;
  if(kind==="categories"){
    const names=data?.categories.map(item=>item.name)||[...new Set(products.map(p=>p.category))];
    return <section className="container directory-grid inner-section">{names.map((name,i)=><a className="directory-card reveal" style={{animationDelay:`${i*65}ms`}} href={`/products?category=${encodeURIComponent(name)}`} key={name}><span>{icons[i%icons.length]}</span><div><h2>{name}</h2><p>{products.filter(p=>p.category===name).length} টি বই</p></div><b>→</b></a>)}</section>;
  }
  if(kind==="authors"){
    const names=data?.authors.map(item=>item.name)||[...new Set(products.map(p=>p.author))];
    return <section className="container author-directory inner-section">{names.map((name,i)=><a className="author-tile reveal" style={{animationDelay:`${(i%6)*70}ms`}} href={`/products?author=${encodeURIComponent(name)}`} key={name}><span className={`avatar avatar-${i%6+1}`}>{name.slice(0,1)}</span><h2>{name}</h2><p>{products.filter(p=>p.author===name).length} টি বই</p><b>বই দেখুন →</b></a>)}</section>;
  }
  const names=data?.publishers.map(item=>item.name)||[...new Set(products.map(p=>p.publisher))];
  return <section className="container publisher-directory inner-section">{names.map((name,i)=><a className="publisher-tile reveal" style={{animationDelay:`${(i%5)*65}ms`}} href={`/products?publisher=${encodeURIComponent(name)}`} key={name}><span>প</span><h2>{name}</h2><p>{products.filter(p=>p.publisher===name).length} টি বই</p><b>সংগ্রহ দেখুন →</b></a>)}</section>;
}
