import Link from 'next/link';
import Image from 'next/image';
import { categories } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export function Categories() {
  return (
    <section id="categories" className="py-16 md:py-24 bg-muted/50">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10">Navegue por Categorias</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {categories.map((category) => (
            <Link key={category.id} href={`/category/${category.slug}`} className="group block">
              <Card className="overflow-hidden relative h-full">
                <Image
                  src={category.image.imageUrl}
                  alt={category.image.description}
                  data-ai-hint={category.image.imageHint}
                  width={600}
                  height={400}
                  className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                  <div className="flex items-center text-primary text-sm font-medium mt-1">
                    <span>Ver mais</span>
                    <ArrowRight className="w-4 h-4 ml-1 transform transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
