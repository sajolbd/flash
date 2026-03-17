import { notFound } from "next/navigation";
import { PageBanner } from "@/components/page-banner";
import { products } from "@/lib/site-data";

export default async function ProductDetailsPage({ params }) {
  const resolvedParams = await params;
  const product = products.find((item) => item.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="pb-16">
      <PageBanner
        title="Product Details Page"
        copy="PDP layout supports gallery, price, rating, stock, delivery estimate, offers, reviews, and add-to-cart actions."
      />
      <section className="shell pt-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="card min-h-[420px] bg-gradient-to-br from-amber-100 via-white to-orange-50 p-8" />
          <div className="card p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">{product.category}</p>
            <h1 className="mt-3 text-4xl font-bold text-stone-900">{product.name}</h1>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              This starter PDP is ready for live inventory, coupon messaging, related items, recommendations, and
              gateway-aware checkout flows.
            </p>
            <div className="mt-6 flex items-end gap-4">
              <p className="text-3xl font-bold text-amber-700">৳ {product.price}</p>
              <p className="text-lg text-stone-400 line-through">৳ {product.oldPrice}</p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-black/5 bg-white p-4">
                <p className="text-sm text-stone-500">Unit</p>
                <p className="mt-2 font-bold text-stone-900">{product.unit}</p>
              </div>
              <div className="rounded-3xl border border-black/5 bg-white p-4">
                <p className="text-sm text-stone-500">Rating</p>
                <p className="mt-2 font-bold text-stone-900">⭐ {product.rating}</p>
              </div>
              <div className="rounded-3xl border border-black/5 bg-white p-4">
                <p className="text-sm text-stone-500">Stock</p>
                <p className="mt-2 font-bold text-emerald-700">In stock</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white">Add to Cart</button>
              <button className="pill px-5 py-3 text-sm font-semibold">Add to Wishlist</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
