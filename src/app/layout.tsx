import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Eshal Ali",
  description:
    "Eshal Ali: research on EEG biomarkers of depression and interpretable machine learning. BS Computer & Information Sciences, PIEAS.",
  openGraph: {
    title: "Eshal Ali",
    description: "EEG biomarkers of depression · Interpretable machine learning",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${newsreader.variable} ${inter.variable}`}>
      <body className="font-serif">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
