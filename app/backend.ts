import { Product } from "./data";

export type StoreSettings = Record<string, string>;
export type StoreDirectoryItem = { id:number; name:string; slug:string; bio?:string; description?:string; imageUrl?:string; logoUrl?:string; featured?:number };
export type StoreBootstrap = { products:Product[]; categories:StoreDirectoryItem[]; authors:StoreDirectoryItem[]; publishers:StoreDirectoryItem[]; settings:StoreSettings; content:Array<Record<string,unknown>> };

let bootstrapCache: Promise<StoreBootstrap> | null = null;

export async function fetchStoreBootstrap(): Promise<StoreBootstrap> {
  if (!bootstrapCache) bootstrapCache = fetch("/api/public.php?action=bootstrap", { headers:{ Accept:"application/json" } }).then(async response => {
    if (!response.ok) throw new Error("Backend unavailable");
    const data = await response.json();
    if (!data.ok) throw new Error(data.error || "Backend unavailable");
    return data as StoreBootstrap;
  }).catch(error => { bootstrapCache = null; throw error; });
  return bootstrapCache;
}

export async function fetchBackendProduct(slug:string): Promise<Product> {
  const response = await fetch(`/api/public.php?action=product&slug=${encodeURIComponent(slug)}`);
  const data = await response.json();
  if (!response.ok || !data.ok) throw new Error(data.error || "Product not found");
  return data.product as Product;
}
