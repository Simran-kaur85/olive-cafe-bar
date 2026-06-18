import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Olive Café & Bar | Chandigarh's Mediterranean Escape",
  description:
    "Experience handcrafted Mediterranean cuisine, signature cocktails, artisanal coffee, and a Santorini-inspired luxury ambience in Sector 26, Chandigarh.",
  keywords: [
    "Olive Café & Bar Chandigarh",
    "Best Café in Chandigarh",
    "Mediterranean Restaurant Chandigarh",
    "Best Coffee Chandigarh",
    "Best Pizza Chandigarh",
    "Restaurants in Sector 26 Chandigarh",
    "Fine Dining Chandigarh",
    "Café and Bar Chandigarh",
  ].join(", "),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased bg-white text-brand-charcoal min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
