import { PageBanner } from "@/components/page-banner";
import { products } from "@/lib/site-data";

export default function CartPage() {
  return (
    <div className="pb-16">
      <PageBanner title="Cart Page" copy="Cart management supports quantity updates, line totals, delivery fee preview, coupon entry, and checkout redirection." />
      <section className="shell pt-8 grid gap-6 lg:grid-cols-[1fr_0.4fr]">
        <div className="card p-6">
          {products.slice(0, 2).map((product) => (
            <div key={product.id} className="flex flex-wrap items-center justify-between gap-4 border-b border-black/5 py-4 last:border-none">
              <div>
                <p className="text-lg font-bold text-stone-900">{product.name}</p>
                <p className="text-sm text-stone-500">{product.unit}</p>
              </div>
              <div className="pill flex items-center gap-4 px-4 py-2 text-sm">
                <span>-</span>
                <span>1</span>
                <span>+</span>
              </div>
              <p className="text-lg font-bold text-amber-700">৳ {product.price}</p>
            </div>
          ))}
        </div>
        <div className="card p-6">
          <p className="text-lg font-bold text-stone-900">Order summary</p>
          <div className="mt-4 space-y-3 text-sm text-stone-600">
            <div className="flex justify-between"><span>Subtotal</span><span>৳ 1445</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>৳ 80</span></div>
            <div className="flex justify-between"><span>Discount</span><span>- ৳ 100</span></div>
          </div>
          <button className="mt-6 w-full rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white">Proceed to Checkout</button>
        </div>
      </section>
    </div>
  );
}
