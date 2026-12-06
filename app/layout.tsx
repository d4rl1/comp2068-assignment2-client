import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

// navbar import
import Navbar from "@/app/components/navbar";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Holiday Vacation Packages",
  description: "Browse, add, edit and review holiday vacation packages",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={poppins.variable + " h-full antialiased"}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
