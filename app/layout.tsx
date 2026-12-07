import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
  title: "Your Brand Name | Dental Studio",
  description: "Modern, patient-focused dental care, professional teeth cleaning and preventive dentistry. Book your Your Brand Name appointment.",
  openGraph: { title: "Your Brand Name", description: "Your smile deserves expert care.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
