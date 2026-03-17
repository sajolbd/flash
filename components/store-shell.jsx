import Link from "next/link";
import { dashboardLinks, navItems } from "@/lib/site-data";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-[#fffaf2]/90 backdrop-blur">
      <div className="shell flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="text-2xl font-black tracking-[0.18em] text-amber-700">
          FLASH
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="pill px-4 py-2 transition hover:bg-amber-50">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-2 text-sm">
          {dashboardLinks.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full bg-stone-900 px-4 py-2 text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-black/5 py-10">
      <div className="shell grid gap-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-stone-900">FLASH Commerce</p>
          <p className="mt-2 text-sm text-stone-600">
            Built with separate frontend, backend, and admin dashboard folders for scale.
          </p>
        </div>
        <div className="text-sm text-stone-600">
          <p>Policies</p>
          <p className="mt-2">Privacy Policy</p>
          <p>Return Policy</p>
          <p>Shipping Policy</p>
        </div>
        <div className="text-sm text-stone-600">
          <p>Payments</p>
          <p className="mt-2">bKash</p>
          <p>Nagad</p>
          <p>Stripe / SSLCommerz</p>
        </div>
      </div>
    </footer>
  );
}

export function SectionTitle({ eyebrow, title, copy }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-700">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold text-stone-900">{title}</h2>
      {copy ? <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">{copy}</p> : null}
    </div>
  );
}
