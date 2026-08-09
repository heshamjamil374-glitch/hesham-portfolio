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
  title: "Hesham Jamil — AI Automation Engineer & Full Stack Developer",
  description:
    "Hesham Jamil is an AI Automation Engineer, Full Stack Developer and Founder of Franchiseee.com, building AI agents, automations and premium web products that save companies time and generate revenue.",
  keywords: [
    "Hesham Jamil",
    "AI Automation Engineer",
    "Full Stack Developer",
    "AI Agents",
    "n8n Automation",
    "SaaS Developer",
    "Franchiseee.com",
    "Pakistan Developer",
  ],
  authors: [{ name: "Hesham Jamil" }],
  openGraph: {
    title: "Hesham Jamil — AI Automation Engineer & Full Stack Developer",
    description:
      "AI Automations, Premium Websites, AI Agents and Business Systems that save companies time and generate more revenue.",
    url: "https://heshamjamil.com",
    siteName: "Hesham Jamil",
    images: ["/images/hesham.png"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hesham Jamil — AI Automation Engineer & Full Stack Developer",
    description:
      "AI Automations, Premium Websites, AI Agents and Business Systems that save companies time and generate more revenue.",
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
