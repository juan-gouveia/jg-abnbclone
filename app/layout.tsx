import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Staybnb", template: "%s · Staybnb" },
  description: "Find a stay for every kind of getaway.",
  twitter: { card: "summary_large_image" },
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-sans text-zinc-900">
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
