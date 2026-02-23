import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { StarRating } from '@/components/star-rating';
import { formatPrice } from '@/lib/utils';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ProductCard } from '@/components/product-card';
import { Badge } from '@/components/ui/badge';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find((p) => p.id === params.id);
  if (!product) {
    return { title: 'Product Not Found' };
  }
  return {
    title: `${product.name} | MoneyPulse Hub`,
    description: product.description,
  };
}

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="md:sticky md:top-24 h-fit">
          <Carousel>
            <CarouselContent>
              {product.images.map((img, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <Image
                      src={img.imageUrl}
                      alt={`${product.name} - image ${index + 1}`}
                      data-ai-hint={img.imageHint}
                      width={800}
                      height={1000}
                      className="object-cover w-full h-auto aspect-[4/5]"
                    />
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            {product.images.length > 1 && (
                <>
                    <CarouselPrevious className="left-2" />
                    <CarouselNext className="right-2" />
                </>
            )}
          </Carousel>
        </div>
        <div>
          <div className="space-y-4">
            <Badge variant="secondary">{product.category}</Badge>
            <h1 className="text-3xl lg:text-4xl font-bold">{product.name}</h1>
            <div className="flex items-center gap-4">
              <StarRating rating={product.rating} />
              <span className="text-sm text-muted-foreground">{product.reviewCount} reviews</span>
            </div>
            <div className="flex items-baseline space-x-2 pt-2">
              <p className="font-semibold text-3xl text-primary">{formatPrice(product.price)}</p>
              {product.originalPrice && (
                <p className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</p>
              )}
            </div>
            <p className="text-muted-foreground text-base leading-relaxed pt-2">{product.description}</p>
            <Button size="lg" className="w-full md:w-auto" asChild>
                <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">Comprar Agora</a>
            </Button>
            <Separator className="my-6" />
            <div className="space-y-4">
                <h3 className="text-xl font-semibold">Especificações</h3>
                <ul className="space-y-2 text-sm">
                    {Object.entries(product.specs).map(([key, value]) => (
                        <li key={key} className="flex justify-between">
                            <span className="text-muted-foreground">{key}</span>
                            <span className="font-medium">{value}</span>
                        </li>
                    ))}
                </ul>
            </div>
          </div>
        </div>
      </div>
      {relatedProducts.length > 0 && (
          <div className="mt-16 md:mt-24">
              <h2 className="text-2xl font-bold mb-6">Produtos Relacionados</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
          </div>
      )}
    </div>
  );
}
