import type { Metadata, Viewport } from "next";
import { Russo_One, Urbanist } from "next/font/google";
import "./globals.css";

const head = Russo_One({ variable: "--font-head", weight: "400", subsets: ["latin"], display: "swap" });
const body = Urbanist({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Fitness Town Gym | Middle Badda, Dhaka",
  description:
    "Fitness Town Gym, Hazi Nur Nobi Complex, Middle Badda: muscle building, weight lifting, weight loss, cardio, cycling and aerobics. Home of bench press champions. Memberships from ৳1,750 a month, admission free. Rated 4.6 on Google.",
  icons: { icon: "/gym/logo-mark.png" },
  openGraph: {
    title: "Fitness Town Gym | Middle Badda, Dhaka",
    description: "Built for champions in Badda. Rated 4.6 on Google. Admission free.",
    images: ["/gym/floor.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${head.variable} ${body.variable} antialiased`}>{children}</body>
    </html>
  );
}
