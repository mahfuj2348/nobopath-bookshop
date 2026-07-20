import { PageIntro, StoreFooter, StoreHeader } from "../components/StoreChrome";
import DirectoryClient from "../components/DirectoryClient";
export const metadata={title:"বইয়ের ক্যাটাগরি"};
export default function CategoriesPage(){return <><StoreHeader/><main><PageIntro eyebrow="বিষয় ধরে খুঁজুন" title="বইয়ের ক্যাটাগরি" description="আপনার আগ্রহ ও প্রয়োজন অনুযায়ী সাজানো বইয়ের সংগ্রহ।"/><DirectoryClient kind="categories"/></main><StoreFooter/></>}
