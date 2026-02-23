import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StarRating } from '@/components/star-rating';
import { formatPrice } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="relative">
            <Image
              src={product.images[0].imageUrl}
              alt={product.images[0].description}
              data-ai-hint={product.images[0].imageHint}
              width={600}
              height={800}
              className="object-cover w-full h-auto aspect-[3/4]"
            />
            {hasDiscount && (
               <Badge variant="destructive" className="absolute top-2 left-2">SALE</Badge>
            )}
          </div>
          <div className="p-4 space-y-2">
            <h3 className="font-semibold text-base text-foreground leading-tight group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <div className="flex items-center justify-between">
              <StarRating rating={product.rating} />
              <span className="text-xs text-muted-foreground">{product.reviewCount} reviews</span>
            </div>
            <div className="flex items-baseline space-x-2">
                <p className="font-semibold text-lg text-primary">{formatPrice(product.price)}</p>
                {hasDiscount && (
                    <p className="text-sm text-muted-foreground line-through">{formatPrice(product.originalPrice!)}</p>
                )}
            </div>
            <Button className="w-full mt-2" variant="secondary">
                Ver na Loja
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
