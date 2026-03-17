import Link from "next/link";

export function ProductCard({ product }) {
  return (
    <article className="card overflow-hidden p-4">
      <div className="rounded-3xl bg-gradient-to-br from-amber-100 via-orange-50 to-white p-5">
        <div className="mb-8 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-stone-600">
          <span>{product.category}</span>
          <span className="rounded-full bg-white/80 px-3 py-1 text-amber-700">{product.badge}</span>
        </div>
        <div className="h-32 rounded-3xl border border-white/70 bg-white/70" />
      </div>
      <div className="pt-4">
        <Link href={`/product/${product.slug}`} className="text-lg font-bold text-stone-900">
          {product.name}
        </Link>
        <p className="mt-2 text-sm text-stone-500">{product.unit}</p>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xl font-bold text-amber-700">৳ {product.price}</p>
            <p className="text-sm text-stone-400 line-through">৳ {product.oldPrice}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-stone-700">⭐ {product.rating}</p>
            <button className="mt-2 rounded-full bg-stone-900 px-4 py-2 text-sm text-white">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
