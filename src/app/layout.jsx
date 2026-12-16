import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Daftar Harga — Toko SRC Riska",
  description:
    "Aplikasi daftar harga produk dan pengelolaan harga toko kelontong SRC Riska berbasis web responsif.",
  openGraph: {
    title: "Daftar Harga — Toko SRC Riska",
    description:
      "Aplikasi daftar harga produk dan pengelolaan harga toko kelontong SRC Riska berbasis web responsif.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${dmSans.variable}`}
    >
      <body className="bg-[#F7F7F8] text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}
