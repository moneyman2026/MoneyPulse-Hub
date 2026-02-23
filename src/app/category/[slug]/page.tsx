import { products, categories } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/product-card';
import type { Metadata } from 'next';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Slash } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) {
    return { title: 'Category Not Found' };
  }
  return {
    title: `${category.name} | MoneyPulse Hub`,
    description: `Find the best deals in ${category.name}.`,
  };
}

export default function CategoryPage({ params }: Props) {
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((p) => p.category === category.name);

  return (
    <div className="container py-8 md:py-12">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator><Slash /></BreadcrumbSeparator>
                <BreadcrumbItem>
                <BreadcrumbPage>{category.name}</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
        <h1 className="text-4xl font-bold mt-4 mb-8">{category.name}</h1>
        
        <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-muted-foreground">{categoryProducts.length} products</p>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline">Sort by: Popularity</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem>Popularity</DropdownMenuItem>
                    <DropdownMenuItem>Price: Low to High</DropdownMenuItem>
                    <DropdownMenuItem>Price: High to Low</DropdownMenuItem>
                    <DropdownMenuItem>Rating</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>

        {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {categoryProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        ) : (
            <div className="text-center py-16">
                <p>No products found in this category yet.</p>
            </div>
        )}
    </div>
  );
}
