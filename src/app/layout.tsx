import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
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
    "Hesham Jamil, also known as Hesham Jamil FranchiseWala, is an AI Automation Engineer, Full-Stack Developer, Founder of Franchiseee.com, and Host of Franchise Insights. He builds practical AI automations, agents, chatbots, and modern web products that save businesses time.",
  keywords: [
    "Hesham Jamil",
    "Hesham Jamil FranchiseWala",
    "AI Automation Engineer",
    "Full-Stack Developer",
    "AI Agents",
    "n8n Automation",
    "Franchiseee.com",
    "Franchise Insights",
    "Pakistan Developer",
  ],
  authors: [{ name: "Hesham Jamil" }],
  openGraph: {
    title: "Hesham Jamil — AI Automation Engineer & Full-Stack Developer",
    description:
      "Practical AI automations, agents, chatbots, and web products that save businesses time. Founder of Franchiseee.com and Host of Franchise Insights.",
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
      "Practical AI automations, agents, chatbots, and web products that save businesses time. Founder of Franchiseee.com and Host of Franchise Insights.",
    images: ["/images/hesham.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#040816] text-white font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
