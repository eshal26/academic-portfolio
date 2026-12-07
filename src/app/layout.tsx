import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const source = Source_Sans_3({ subsets: ["latin"], variable: "--font-source", display: "swap" });

export const metadata: Metadata = {
  title: "Eshal Ali",
  description:
    "Eshal Ali: explainable AI for neuroscience and psychiatry, with a focus on EEG biomarkers of neurobehavioral conditions.",
  openGraph: {
    title: "Eshal Ali",
    description: "Explainable AI for neuroscience & psychiatry",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={source.variable}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
