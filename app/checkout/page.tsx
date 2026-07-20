import CheckoutClient from "./CheckoutClient";
import { StoreFooter,StoreHeader } from "../components/StoreChrome";
import "./checkout.css";
export const metadata={title:"চেকআউট"};
export default function CheckoutPage(){return <><StoreHeader/><main><CheckoutClient/></main><StoreFooter/></>}
