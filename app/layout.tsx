import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "JB Brothers — Steam Sterilizers & Food Processing Machinery | Ahmedabad",
    template: "%s | JB Brothers",
  },
  description:
    "JB Brothers manufactures precision-engineered steam sterilizers, dryers, blenders, and food processing machinery. Established 1945 in Ahmedabad, India. Industrial equipment for food, textile, and chemical industries.",
  keywords: [
    "steam sterilizer",
    "food processing machinery",
    "batch steam sterilizer",
    "continuous steam sterilizer",
    "ETO sterilizer",
    "industrial dryer",
    "ribbon blender",
    "JB Brothers",
    "Ahmedabad",
    "food processing equipment India",
  ],
  authors: [{ name: "JB Brothers" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "JB Brothers — Food Processing Machinery",
    title: "JB Brothers — Steam Sterilizers & Food Processing Machinery",
    description:
      "Precision-engineered steam sterilizers, dryers, blenders, and food processing machinery. Established 1945 in Ahmedabad, India.",
  },
  metadataBase: new URL("https://www.steamsterilizer.in"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
