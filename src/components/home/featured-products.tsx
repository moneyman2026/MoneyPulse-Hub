import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';

export function FeaturedProducts() {
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  return (
    <section id="featured" className="py-16 md:py-24 bg-background">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10">Destaques da Semana</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
