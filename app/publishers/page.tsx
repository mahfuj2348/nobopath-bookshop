import { PageIntro, StoreFooter, StoreHeader } from "../components/StoreChrome";
import DirectoryClient from "../components/DirectoryClient";
export const metadata={title:"প্রকাশনী"};
export default function PublishersPage(){return <><StoreHeader/><main><PageIntro eyebrow="বিশ্বস্ত প্রকাশনা" title="সকল প্রকাশনী" description="দেশের জনপ্রিয় প্রকাশনীগুলোর নতুন ও পাঠকপ্রিয় বই দেখুন।"/><DirectoryClient kind="publishers"/></main><StoreFooter/></>}
