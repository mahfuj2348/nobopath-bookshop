import Catalog from "../components/Catalog";
import { PageIntro, StoreFooter, StoreHeader } from "../components/StoreChrome";
import { products } from "../data";
export const metadata = { title:"বিশেষ অফার" };
export default function OffersPage(){return <><StoreHeader/><main><PageIntro eyebrow="সীমিত সময়ের জন্য" title="বিশেষ অফার" description="বাছাই করা বইয়ে সর্বোচ্চ ছাড়, bundle deal এবং ফ্রি ডেলিভারি উপভোগ করুন।"/><section className="deal-ribbon container reveal"><div><b>৳৯৯৯+</b><span>অর্ডারে ফ্রি ডেলিভারি</span></div><div><b>২২%</b><span>পর্যন্ত বইয়ে ছাড়</span></div><div><b>৩টি কিনলে</b><span>বিশেষ bundle price</span></div></section><section className="container inner-section"><Catalog items={products}/></section></main><StoreFooter/></>}
