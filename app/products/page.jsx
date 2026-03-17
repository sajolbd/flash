import { PageBanner } from "@/components/page-banner";
import { ProductCard } from "@/components/product-card";
import { filters, products } from "@/lib/site-data";

export default function ProductsPage() {
  return (
    <div className="pb-16">
      <PageBanner
        title="Product Listing Page"
        copy="PLP scaffold with search, sorting, filters, discount tags, inventory-friendly cards, and room for API-powered pagination."
      />
      <section className="shell pt-8">
        <div className="card p-6">
          <div className="grid gap-4 lg:grid-cols-[0.32fr_1fr]">
            <aside className="rounded-3xl border border-black/5 bg-white p-5">
              <p className="text-lg font-bold text-stone-900">Filters</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <button key={filter} className="pill px-4 py-2 text-sm">
                    {filter}
                  </button>
                ))}
              </div>
            </aside>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
