import Catalog from "../components/Catalog";
import { PageIntro, StoreFooter, StoreHeader } from "../components/StoreChrome";
import { products } from "../data";
export const metadata = { title:"সকল বই" };
export default function ProductsPage(){return <><StoreHeader/><main><PageIntro eyebrow="Nobopath Collection" title="সকল বই" description="গল্প, জ্ঞান, প্রস্তুতি ও অনুপ্রেরণা—আপনার পরবর্তী প্রিয় বইটি খুঁজে নিন।"/><section className="container inner-section"><Catalog items={products} useUrlFilters remote productType="book"/></section></main><StoreFooter/></>}
