import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import { identity, links } from "@/data/content";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://heshamjamil.com"),
  title: "Hesham Jamil — AI Automation Engineer & Full-Stack Developer",
  description:
    "Hesham Jamil, also known as Hesham Jamil FranchiseWala, is an AI Automation Engineer, Full-Stack Developer, Founder of Franchiseee.com, and Host of Franchise Insights, based in Islamabad, Pakistan. He builds business growth systems, AI automations, agents, websites, and video that save companies time and help them grow.",
  keywords: [
    "Hesham Jamil",
    "Hesham Jamil FranchiseWala",
    "AI Automation Engineer",
    "Full-Stack Developer",
    "AI Agents",
    "Business Growth Systems",
    "AI Videos",
    "Video Editing",
    "n8n Automation",
    "Franchiseee.com",
    "Franchise Insights",
    "Islamabad, Pakistan",
  ],
  authors: [{ name: "Hesham Jamil" }],
  openGraph: {
    title: "Hesham Jamil — AI Automation Engineer & Full-Stack Developer",
    description:
      "Business growth systems, AI automations, agents, websites, and video from Islamabad, Pakistan. Founder of Franchiseee.com and Host of Franchise Insights.",
    url: "https://heshamjamil.com",
    siteName: "Hesham Jamil",
    images: ["/images/hesham.png"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hesham Jamil — AI Automation Engineer & Full-Stack Developer",
    description:
      "Business growth systems, AI automations, agents, websites, and video from Islamabad, Pakistan. Founder of Franchiseee.com and Host of Franchise Insights.",
    images: ["/images/hesham.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  alternateName: identity.alias,
  jobTitle: identity.role,
  description:
    "AI Automation Engineer and Full-Stack Developer building business growth systems, AI agents, websites, and video.",
  url: "https://heshamjamil.com",
  email: identity.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  sameAs: [links.linkedin, links.youtube, links.facebook, links.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#040816] text-white font-sans overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
