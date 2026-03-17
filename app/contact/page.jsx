import { PageBanner } from "@/components/page-banner";
import { supportCards } from "@/lib/site-data";

export default function ContactPage() {
  return (
    <div className="pb-16">
      <PageBanner title="Contact / Support" copy="Support page includes contact channels, order issue forms, FAQ links, and escalation options." />
      <section className="shell pt-8 grid gap-5 md:grid-cols-3">
        {supportCards.map((card) => (
          <div key={card.title} className="card p-6">
            <p className="text-lg font-bold text-stone-900">{card.title}</p>
            <p className="mt-3 text-sm text-stone-600">{card.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
