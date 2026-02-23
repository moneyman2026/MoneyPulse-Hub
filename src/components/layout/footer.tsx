import Link from 'next/link';
import { categories } from '@/lib/data';
import { LocationDisplay } from '@/components/location-display';
import { Activity } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
             <Link href="/" className="flex items-center space-x-2">
                <Activity className="h-7 w-7 text-primary" />
                <span className="font-bold text-xl text-foreground">MoneyPulse Hub</span>
              </Link>
            <p className="text-sm">
              Curated deals and recommendations on the best products.
            </p>
            <div className="text-xs">
              <LocationDisplay />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Categories</h3>
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/category/${category.slug}`} className="text-sm hover:text-primary transition-colors">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy" className="text-sm hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
             <h3 className="font-semibold text-foreground mb-4">Affiliate Disclosure</h3>
             <p className="text-sm">
             Este site contém links de afiliados. Compras via nossos links geram comissão sem custo adicional para você.
             </p>
          </div>
        </div>
      </div>
      <div className="bg-secondary text-secondary-foreground/60">
        <div className="container py-4 text-center text-sm">
          &copy; {currentYear} MoneyPulse Hub. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
