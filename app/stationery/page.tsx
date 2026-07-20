import Catalog from "../components/Catalog";
import { PageIntro, StoreFooter, StoreHeader } from "../components/StoreChrome";
import { Product } from "../data";
export const metadata = { title:"স্টেশনারি" };
const items:Product[]=[
 {id:101,slug:"premium-notebook",title:"প্রিমিয়াম হার্ডকভার নোটবুক",author:"Nobopath Stationery",publisher:"Nobopath Bookshop",category:"স্টেশনারি",price:220,oldPrice:280,cover:"cover-red",badge:"২১% ছাড়",pages:160,language:"বাংলা",description:"উন্নত মানের কাগজ ও টেকসই বাঁধাইয়ের নোটবুক।"},
 {id:102,slug:"gel-pen-set",title:"স্মুথ জেল পেন সেট",author:"৬টি রঙ",publisher:"Nobopath Bookshop",category:"স্টেশনারি",price:180,oldPrice:220,cover:"cover-blue",badge:"১৮% ছাড়",pages:1,language:"",description:"দ্রুত শুকায় এবং সাবলীল লেখার জন্য আরামদায়ক গ্রিপ।"},
 {id:103,slug:"study-planner",title:"স্টাডি প্ল্যানার ২০২৬",author:"দৈনিক ও সাপ্তাহিক",publisher:"Nobopath Bookshop",category:"স্টেশনারি",price:290,oldPrice:350,cover:"cover-green",badge:"১৭% ছাড়",pages:220,language:"বাংলা",description:"পড়াশোনার লক্ষ্য, রুটিন ও অগ্রগতি পরিকল্পনার পূর্ণাঙ্গ প্ল্যানার।"},
 {id:104,slug:"highlighter-pack",title:"প্যাস্টেল হাইলাইটার প্যাক",author:"৫টি রঙ",publisher:"Nobopath Bookshop",category:"স্টেশনারি",price:240,oldPrice:300,cover:"cover-amber",badge:"২০% ছাড়",pages:1,language:"",description:"নরম প্যাস্টেল রঙের স্মাজ-ফ্রি হাইলাইটার।"},
 {id:105,slug:"canvas-pencil-case",title:"ক্যানভাস পেন্সিল কেস",author:"মাল্টি পকেট",publisher:"Nobopath Bookshop",category:"স্টেশনারি",price:260,oldPrice:330,cover:"cover-violet",badge:"২১% ছাড়",pages:1,language:"",description:"কলম ও ছোট স্টেশনারি গুছিয়ে রাখার টেকসই ক্যানভাস কেস।"},
 {id:106,slug:"bookmark-set",title:"বুকমার্ক কালেকশন",author:"১২টি ডিজাইন",publisher:"Nobopath Bookshop",category:"স্টেশনারি",price:120,oldPrice:160,cover:"cover-teal",badge:"২৫% ছাড়",pages:1,language:"",description:"পাঠকের জন্য নান্দনিক ও মজবুত বুকমার্কের সেট।"}
];
export default function StationeryPage(){return <><StoreHeader/><main><PageIntro eyebrow="পড়ার টেবিলের সঙ্গী" title="স্টেশনারি" description="নোটবুক, কলম, প্ল্যানার ও প্রয়োজনীয় সব স্টাডি অ্যাকসেসরিজ।"/><section className="stationery-cats container reveal"><span>✒ Writing</span><span>▤ Notebook</span><span>◫ Planner</span><span>⌑ Art & Craft</span></section><section className="container inner-section"><Catalog items={items} showFilters={false} remote productType="stationery"/></section></main><StoreFooter/></>}
