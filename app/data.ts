export type Product = {
  id: number;
  slug: string;
  title: string;
  author: string;
  publisher: string;
  category: string;
  price: number;
  oldPrice: number;
  cover: string;
  badge?: string;
  description: string;
  pages: number;
  language: string;
  coverUrl?: string;
  isbn?: string;
  edition?: string;
  stock?: number;
  productType?: "book" | "stationery";
  featured?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
};

export const products: Product[] = [
  { id:1, slug:"jibon-jekhane-jemon", title:"জীবন যেখানে যেমন", author:"আরিফ আজাদ", publisher:"সমকালীন প্রকাশন", category:"ইসলামি বই", price:285, oldPrice:350, cover:"cover-red", badge:"১৯% ছাড়", pages:192, language:"বাংলা", description:"জীবনের পরিচিত ঘটনাগুলোকে নতুন দৃষ্টিতে দেখার অনুপ্রেরণামূলক এক সংকলন। সহজ ভাষা ও হৃদয়ছোঁয়া বয়ানে বইটি পাঠককে ভাবতে শেখায়।" },
  { id:2, slug:"paradoxical-sajid", title:"প্যারাডক্সিক্যাল সাজিদ", author:"আরিফ আজাদ", publisher:"গার্ডিয়ান পাবলিকেশন্স", category:"ইসলামি বই", price:310, oldPrice:400, cover:"cover-night", badge:"২২% ছাড়", pages:176, language:"বাংলা", description:"যুক্তি, বিশ্বাস ও সমকালীন প্রশ্নকে গল্পের আবহে উপস্থাপন করা বহুলপঠিত বই।" },
  { id:3, slug:"megher-opare-bari", title:"মেঘের ওপারে বাড়ি", author:"সাদাত হোসাইন", publisher:"অন্যপ্রকাশ", category:"উপন্যাস", price:360, oldPrice:450, cover:"cover-blue", badge:"২০% ছাড়", pages:264, language:"বাংলা", description:"মানুষ, সম্পর্ক ও অপেক্ষার গল্পে নির্মিত আবেগঘন সমকালীন উপন্যাস।" },
  { id:4, slug:"banglar-itihas", title:"বাংলার ইতিহাস", author:"মুনতাসীর মামুন", publisher:"সময় প্রকাশন", category:"ইতিহাস", price:420, oldPrice:520, cover:"cover-gold", badge:"১৯% ছাড়", pages:344, language:"বাংলা", description:"বাংলার সমাজ, রাজনীতি ও সংস্কৃতির বিবর্তনের সহজপাঠ্য অথচ তথ্যসমৃদ্ধ বিবরণ।" },
  { id:5, slug:"bela-furabar-age", title:"বেলা ফুরাবার আগে", author:"আরিফ আজাদ", publisher:"সমকালীন প্রকাশন", category:"আত্মউন্নয়ন", price:265, oldPrice:340, cover:"cover-green", badge:"২২% ছাড়", pages:160, language:"বাংলা", description:"সময় ফুরিয়ে যাওয়ার আগে নিজেকে আবিষ্কার ও সংশোধনের এক আন্তরিক আহ্বান।" },
  { id:6, slug:"shonkhonil-karagar", title:"শঙ্খনীল কারাগার", author:"হুমায়ূন আহমেদ", publisher:"অন্যপ্রকাশ", category:"উপন্যাস", price:225, oldPrice:280, cover:"cover-violet", badge:"২০% ছাড়", pages:128, language:"বাংলা", description:"মধ্যবিত্ত জীবনের আনন্দ, সংকট ও সম্পর্কের কালজয়ী এক উপন্যাস।" },
  { id:7, slug:"english-master-book", title:"ইংলিশ মাস্টার বুক", author:"মুনজেরিন শহীদ", publisher:"তাম্রলিপি", category:"ভাষা শিক্ষা", price:510, oldPrice:650, cover:"cover-coral", badge:"২২% ছাড়", pages:420, language:"বাংলা ও ইংরেজি", description:"দৈনন্দিন ও একাডেমিক ইংরেজিতে আত্মবিশ্বাস বাড়ানোর পূর্ণাঙ্গ সহায়ক বই।" },
  { id:8, slug:"job-solution-2026", title:"জব সলিউশন ২০২৬", author:"অরাকল সিরিজ", publisher:"ওরাকল পাবলিকেশন", category:"চাকরি প্রস্তুতি", price:690, oldPrice:850, cover:"cover-indigo", badge:"১৯% ছাড়", pages:920, language:"বাংলা", description:"সরকারি ও বেসরকারি চাকরির পরীক্ষার বিগত প্রশ্ন ও ব্যাখ্যাসহ সমাধান।" },
  { id:9, slug:"university-question-bank", title:"বিশ্ববিদ্যালয় প্রশ্নব্যাংক", author:"জয়কলি সম্পাদনা", publisher:"জয়কলি প্রকাশনী", category:"ভর্তি প্রস্তুতি", price:540, oldPrice:670, cover:"cover-amber", badge:"১৯% ছাড়", pages:680, language:"বাংলা", description:"বিশ্ববিদ্যালয় ভর্তি পরীক্ষার বিষয়ভিত্তিক প্রশ্ন, সমাধান ও মডেল টেস্ট।" },
  { id:10, slug:"hsc-physics", title:"এইচএসসি পদার্থবিজ্ঞান", author:"পাঞ্জেরী সম্পাদনা", publisher:"পাঞ্জেরী পাবলিকেশন্স", category:"একাডেমিক", price:475, oldPrice:590, cover:"cover-sky", badge:"১৯% ছাড়", pages:512, language:"বাংলা", description:"এইচএসসি পরীক্ষার্থীদের জন্য ধারণাভিত্তিক আলোচনা, উদাহরণ ও অনুশীলন।" },
  { id:11, slug:"psychology-of-money", title:"দ্য সাইকোলজি অব মানি", author:"মরগ্যান হাউজেল", publisher:"আদর্শ", category:"ব্যবসা ও অর্থনীতি", price:320, oldPrice:400, cover:"cover-black", badge:"২০% ছাড়", pages:240, language:"বাংলা", description:"টাকা, আচরণ ও দীর্ঘমেয়াদি আর্থিক সিদ্ধান্ত নিয়ে জনপ্রিয় বইয়ের বাংলা সংস্করণ।" },
  { id:12, slug:"quran-theke-jiboner-path", title:"কুরআন থেকে নেওয়া জীবনের পাঠ", author:"শায়খ আহমাদুল্লাহ", publisher:"আস-সুন্নাহ পাবলিকেশন্স", category:"ইসলামি বই", price:390, oldPrice:480, cover:"cover-teal", badge:"১৯% ছাড়", pages:280, language:"বাংলা", description:"কুরআনের আয়াত থেকে দৈনন্দিন জীবনের জন্য কার্যকর শিক্ষা ও অনুপ্রেরণা।" },
];

export const authors = ["হুমায়ূন আহমেদ", "আরিফ আজাদ", "রবীন্দ্রনাথ ঠাকুর", "সাদাত হোসাইন", "শায়খ আহমাদুল্লাহ", "মুনজেরিন শহীদ"];
export const publishers = ["পাঞ্জেরী পাবলিকেশন্স", "লেকচার পাবলিকেশন্স", "জয়কলি প্রকাশনী", "প্রথমা প্রকাশন", "গার্ডিয়ান পাবলিকেশন্স", "সময় প্রকাশন", "অন্যপ্রকাশ"];
export const categories = ["উপন্যাস", "ইসলামি বই", "আত্মউন্নয়ন", "ইতিহাস", "ভর্তি প্রস্তুতি", "চাকরি প্রস্তুতি", "একাডেমিক", "ভাষা শিক্ষা", "ব্যবসা ও অর্থনীতি"];

export function addCartItem(product: Product, quantity = 1) {
  if (typeof window === "undefined") return;
  const current = JSON.parse(localStorage.getItem("ponnik-cart") || "[]") as Array<{ product: Product; quantity: number }>;
  const match = current.find((item) => item.product.id === product.id);
  if (match) match.quantity += quantity;
  else current.push({ product, quantity });
  localStorage.setItem("ponnik-cart", JSON.stringify(current));
  window.dispatchEvent(new Event("ponnik-cart-updated"));
}
