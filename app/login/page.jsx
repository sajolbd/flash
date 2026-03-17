import { PageBanner } from "@/components/page-banner";

export default function LoginPage() {
  return (
    <div className="pb-16">
      <PageBanner title="Login / Signup" copy="Authentication screen ready for JWT or session-based auth, OTP flows, password reset, and social sign-in." />
      <section className="shell pt-8">
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="card p-6">
            <p className="text-xl font-bold text-stone-900">Login</p>
            <div className="mt-4 space-y-3">
              <input className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none" placeholder="Email or phone" />
              <input className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none" placeholder="Password" type="password" />
              <button className="w-full rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white">Sign In</button>
            </div>
          </div>
          <div className="card p-6">
            <p className="text-xl font-bold text-stone-900">Signup</p>
            <div className="mt-4 space-y-3">
              <input className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none" placeholder="Full name" />
              <input className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none" placeholder="Phone" />
              <input className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none" placeholder="Password" type="password" />
              <button className="w-full rounded-full bg-amber-600 px-5 py-3 text-sm font-semibold text-white">Create Account</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
