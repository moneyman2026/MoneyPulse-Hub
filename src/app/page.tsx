import { Hero } from '@/components/home/hero';
import { FeaturedProducts } from '@/components/home/featured-products';
import { Categories } from '@/components/home/categories';
import { VideoReviews } from '@/components/home/video-reviews';
import { WhyUs } from '@/components/home/why-us';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <FeaturedProducts />
      <Categories />
      <VideoReviews />
      <WhyUs />
    </div>
  );
}
