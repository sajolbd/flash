import { PageBanner } from "@/components/page-banner";
import { SectionTitle } from "@/components/store-shell";
import { categories, filters, products } from "@/lib/site-data";
import { ProductCard } from "@/components/product-card";

export default function CategoryPage() {
  return (
    <div className="pb-16">
      <PageBanner
        title="Category Page"
        copy="This page is designed for department-led navigation, with filter chips, curated category blocks, and linked product results."
      />
      <section className="shell pt-8">
        <div className="card p-6">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button key={filter} className="pill px-4 py-2 text-sm">
                {filter}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {categories.map((category) => (
              <div key={category.name} className="rounded-3xl border border-black/5 bg-white p-5">
                <p className="text-lg font-bold text-stone-900">{category.name}</p>
                <p className="mt-2 text-sm text-stone-500">{category.items} products ready</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="shell pt-10">
        <SectionTitle eyebrow="Results" title="Category products" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
