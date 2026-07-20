import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nobopathbookshop.com"),
  title: { default: "Nobopath Bookshop — বই, শিক্ষা ও স্টেশনারি", template: "%s | Nobopath Bookshop" },
  description: "বাংলাদেশের পাঠকদের জন্য বই, শিক্ষা ও স্টেশনারির বিশ্বস্ত অনলাইন শপ।",
  openGraph: {
    type: "website",
    locale: "bn_BD",
    title: "Nobopath Bookshop — আজকের পড়া, আগামীর সাফল্য",
    description: "বই, শিক্ষা ও স্টেশনারির বিশ্বস্ত অনলাইন শপ।",
    images: [{ url: "/nobopath-logo.png", width: 512, height: 512, alt: "Nobopath Bookshop logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nobopath Bookshop — আজকের পড়া, আগামীর সাফল্য",
    description: "বই, শিক্ষা ও স্টেশনারির বিশ্বস্ত অনলাইন শপ।",
    images: ["/nobopath-logo.png"],
  },
  verification: { google: "YpUZyEHSnFcEbV7dio6dsHEZU1k6WwN4wspbulSz1BA" },
  icons: { icon: "/nobopath-logo.png", apple: "/nobopath-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2170274420207621');
fbq('track', 'PageView');`,
          }}
        />
      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2170274420207621&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
