import { PageBanner } from "@/components/page-banner";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/site-data";

export default function WishlistPage() {
  return (
    <div className="pb-16">
      <PageBanner title="Wishlist" copy="Wishlist supports saved products, stock alerts, move-to-cart actions, and personalized recommendations." />
      <section className="shell pt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  );
}
