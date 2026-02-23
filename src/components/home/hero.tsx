import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-banner')!;

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-center text-white animate-in fade-in duration-1000">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        data-ai-hint={heroImage.imageHint}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 p-4 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 leading-tight">
          Melhores Ofertas e Deals Atualizados Diariamente
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8">
          Descubra produtos selecionados com os melhores preços
        </p>
        <Button asChild size="lg">
          <Link href="#featured">Ver Deals Agora</Link>
        </Button>
      </div>
    </section>
  );
}
