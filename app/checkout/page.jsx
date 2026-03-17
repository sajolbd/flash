import { PageBanner } from "@/components/page-banner";

export default function CheckoutPage() {
  return (
    <div className="pb-16">
      <PageBanner
        title="Checkout Page"
        copy="Checkout includes address capture, shipping calculator, payment choice, coupon handling, and gateway handoff for bKash, Nagad, Stripe, and SSLCommerz."
      />
      <section className="shell pt-8 grid gap-6 lg:grid-cols-[1fr_0.45fr]">
        <div className="card p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {["Full Name", "Phone", "Email", "District", "Area", "Address"].map((field) => (
              <input key={field} className="rounded-2xl border border-black/10 px-4 py-3 outline-none md:last:col-span-2" placeholder={field} />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {["bKash", "Nagad", "Stripe", "SSLCommerz", "Cash on Delivery"].map((method) => (
              <button key={method} className="pill px-4 py-2 text-sm">{method}</button>
            ))}
          </div>
        </div>
        <div className="card p-6">
          <p className="text-lg font-bold text-stone-900">Payable</p>
          <p className="mt-3 text-4xl font-bold text-amber-700">৳ 1,425</p>
          <button className="mt-6 w-full rounded-full bg-amber-600 px-5 py-3 text-sm font-semibold text-white">Place Order</button>
        </div>
      </section>
    </div>
  );
}
