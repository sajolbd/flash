import "./globals.css";
import { Footer, Header } from "@/components/store-shell";

export const metadata = {
  title: "FLASH Commerce",
  description: "Next.js + Tailwind e-commerce storefront scaffold"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
