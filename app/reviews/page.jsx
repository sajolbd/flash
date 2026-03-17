import { PageBanner } from "@/components/page-banner";

const reviews = [
  { name: "Nabila", rating: 5, text: "Fast delivery and clean product presentation." },
  { name: "Sabbir", rating: 4, text: "Coupon and checkout flow feels straightforward." },
  { name: "Raihan", rating: 5, text: "Good base structure for a full Bangladesh grocery platform." }
];

export default function ReviewsPage() {
  return (
    <div className="pb-16">
      <PageBanner title="Reviews & Ratings" copy="Review module placeholder for verified buyers, moderation, star summaries, and product feedback." />
      <section className="shell pt-8 grid gap-5 md:grid-cols-3">
        {reviews.map((review) => (
          <div key={review.name} className="card p-6">
            <p className="text-lg font-bold text-stone-900">{review.name}</p>
            <p className="mt-2 text-sm text-amber-700">{"⭐".repeat(review.rating)}</p>
            <p className="mt-4 text-sm leading-7 text-stone-600">{review.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
