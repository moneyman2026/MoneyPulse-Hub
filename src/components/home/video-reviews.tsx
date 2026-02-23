import { videoReviews } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { PlayCircle } from 'lucide-react';

export function VideoReviews() {
  return (
    <section id="videos" className="py-16 md:py-24 bg-background">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10">Análises em Vídeo</h2>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {videoReviews.map((video) => (
              <CarouselItem key={video.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="group overflow-hidden">
                    <CardContent className="relative flex aspect-video items-center justify-center p-0">
                      <div className="absolute inset-0 bg-slate-900">
                        <img src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`} alt={video.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <PlayCircle className="h-12 w-12 text-white/80 transform transition-transform group-hover:scale-110" />
                      <h3 className="absolute bottom-4 left-4 text-white font-semibold text-lg">{video.title}</h3>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
