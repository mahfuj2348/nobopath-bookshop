import { PageIntro, StoreFooter, StoreHeader } from "../components/StoreChrome";
import DirectoryClient from "../components/DirectoryClient";
export const metadata={title:"লেখক"};
export default function AuthorsPage(){return <><StoreHeader/><main><PageIntro eyebrow="শব্দের কারিগর" title="জনপ্রিয় লেখক" description="প্রিয় লেখকের সব বই ও নতুন প্রকাশনা এক জায়গায় খুঁজে নিন।"/><DirectoryClient kind="authors"/></main><StoreFooter/></>}
