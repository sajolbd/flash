import { PageBanner } from "@/components/page-banner";

export default function AccountPage() {
  const stats = ["Orders", "Addresses", "Wishlist", "Reviews"];

  return (
    <div className="pb-16">
      <PageBanner title="User Account Dashboard" copy="Customer dashboard shows profile details, address book, recent orders, wishlist, and support history." />
      <section className="shell pt-8 grid gap-6 lg:grid-cols-[0.32fr_1fr]">
        <aside className="card p-6">
          <p className="text-lg font-bold text-stone-900">My Account</p>
          <div className="mt-4 space-y-2 text-sm text-stone-600">
            {["Overview", "Orders", "Addresses", "Payments", "Reviews"].map((item) => (
              <div key={item} className="rounded-2xl border border-black/5 bg-white px-4 py-3">{item}</div>
            ))}
          </div>
        </aside>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat} className="card p-6">
              <p className="text-sm text-stone-500">{stat}</p>
              <p className="mt-3 text-3xl font-bold text-stone-900">12</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
