import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
  title: "SmileCare Dental Studio | A Brighter Smile Starts Here",
  description: "Modern, patient-focused dental care, professional teeth cleaning and preventive dentistry. Book your SmileCare appointment.",
  openGraph: { title: "SmileCare Dental Studio", description: "Your smile deserves expert care.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
