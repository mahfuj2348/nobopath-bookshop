import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Nobopath Bookshop — বই, শিক্ষা ও স্টেশনারি",
  description: "বাংলাদেশের পাঠকদের জন্য বই, ভর্তি প্রস্তুতি ও স্টেশনারির আধুনিক অনলাইন শপ।",
};

export default function Home() {
  return <HomeClient />;
}
