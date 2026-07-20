import { notFound } from "next/navigation";
import { StoreFooter, StoreHeader } from "../../components/StoreChrome";
import { products } from "../../data";
import ProductDetail from "./ProductDetail";
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(p=>p.slug===slug);if(!product)notFound();return <><StoreHeader/><main><ProductDetail product={product}/></main><StoreFooter/></>}
