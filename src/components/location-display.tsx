'use client';
import { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type GeoData = {
  country_name?: string;
};

export function LocationDisplay() {
  const [country, setCountry] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then((data: GeoData) => {
        setCountry(data.country_name || 'Unknown');
        setLoading(false);
      })
      .catch(() => {
        setCountry('Unknown');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Skeleton className="h-4 w-28" />;
  }

  return (
    <p className="flex items-center gap-1">
      <MapPin className="h-3 w-3" />
      <span>Deals for: {country}</span>
    </p>
  );
}
