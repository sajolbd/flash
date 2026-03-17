export function PageBanner({ title, copy }) {
  return (
    <section className="shell pt-10">
      <div className="card overflow-hidden p-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-700">FLASH Storefront</p>
        <h1 className="mt-3 text-4xl font-bold text-stone-900">{title}</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-600">{copy}</p>
      </div>
    </section>
  );
}
