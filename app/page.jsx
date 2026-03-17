import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { SectionTitle } from "@/components/store-shell";
import { categories, filters, heroMetrics, products } from "@/lib/site-data";

export default function HomePage() {
  return (
    <div className="pb-16">
      <section className="shell grid gap-8 pt-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="card overflow-hidden p-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-700">Everyday essentials</p>
          <h1 className="mt-4 max-w-2xl text-5xl font-bold leading-tight text-stone-900">
            A modern Bangladeshi grocery marketplace built with separate frontend, backend, and dashboard apps.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-600">
            Homepage, search, PLP, PDP, cart, checkout, account, wishlist, reviews, support, payment integrations,
            inventory, coupons, and admin operations are already mapped into the workspace.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/products" className="rounded-full bg-amber-600 px-5 py-3 text-sm font-semibold text-white">
              Shop now
            </Link>
            <Link href="/category" className="pill px-5 py-3 text-sm font-semibold">
              Explore categories
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="rounded-3xl border border-black/5 bg-white/70 p-4">
                <p className="text-2xl font-bold text-stone-900">{metric.value}</p>
                <p className="mt-2 text-sm text-stone-500">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-6">
          <p className="text-lg font-bold text-stone-900">Search + filters</p>
          <div className="mt-4 rounded-3xl border border-black/5 bg-white p-4">
            <input
              className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none"
              placeholder="Search rice, fish, oil, personal care..."
            />
            <div className="mt-4 flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button key={filter} className="pill px-4 py-2 text-sm">
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 rounded-3xl bg-stone-900 p-6 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-300">Checkout ready</p>
            <p className="mt-3 text-2xl font-bold">Payments + delivery</p>
            <p className="mt-3 text-sm leading-7 text-stone-300">
              bKash, Nagad, Stripe, SSLCommerz, shipping calculation, coupons, and order management placeholders are
              wired in the project structure.
            </p>
          </div>
        </div>
      </section>

      <section className="shell pt-16">
        <SectionTitle
          eyebrow="Browse"
          title="Category landing"
          copy="The category page is structured for grocery-first discovery with bold tiles, quick filtering, and seasonal merchandising."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href="/category"
              className={`card bg-gradient-to-br ${category.tone} p-6 transition hover:-translate-y-1`}
            >
              <p className="text-2xl font-bold text-stone-900">{category.name}</p>
              <p className="mt-2 text-sm text-stone-700">{category.items} products</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell pt-16">
        <SectionTitle
          eyebrow="Featured"
          title="Product listing preview"
          copy="These cards represent the PLP and recommendation sections with rating, unit, old price, and offer badge support."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
