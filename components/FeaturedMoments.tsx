'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Camera } from 'lucide-react';
import type { CloudinaryAsset } from '@/types/upload';

function getMomentDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'A recent moment';
  return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(date);
}

function getMomentImageUrl(asset: CloudinaryAsset) {
  const source = asset.secure_url || asset.url;
  return source.replace('/upload/', '/upload/f_auto,q_auto,w_800,h_1000,c_fill/');
}

export default function FeaturedMoments() {
  const [moments, setMoments] = useState<CloudinaryAsset[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    fetch('/api/cloudinary-assets', { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : { assets: [] }))
      .then((data: { assets?: CloudinaryAsset[] }) => {
        if (!active) return;
        const photos = (data.assets ?? []).filter(
          (asset) => asset.resource_type === 'image' && Boolean(asset.secure_url || asset.url),
        );
        setMoments(photos.slice(0, 6));
      })
      .catch(() => {
        if (active) setMoments([]);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="border-b border-neutral-200 bg-[#f7f6f3] px-4 py-10 sm:px-8 sm:py-16">
      <div className="container-custom mx-auto space-y-6 sm:space-y-9">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="editorial-label">LIFE LATELY</p>
            <h2 className="text-3xl font-extrabold leading-[1.02] tracking-tight text-black sm:text-5xl lg:text-6xl">
              A few moments from my world<span className="text-neutral-400">.</span>
            </h2>
            <p className="text-[15px] leading-relaxed text-neutral-600 sm:text-base">
              Little snapshots from places I visit and days I want to remember.
            </p>
          </div>
          <Link
            href="/moments"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm font-bold text-black transition hover:border-black hover:bg-black hover:text-white"
          >
            <Camera className="h-4 w-4" />
            See all moments
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {loaded && moments.length === 0 ? (
          <div className="rounded-3xl border border-neutral-200 bg-white p-7 sm:p-10">
            <p className="text-sm leading-relaxed text-neutral-600">
              I share travel photos and everyday memories in my moments gallery.
            </p>
            <Link href="/moments" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-black underline decoration-neutral-300 underline-offset-4 transition hover:decoration-black">
              Browse the moments gallery <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="moments-carousel flex snap-x snap-mandatory touch-pan-x gap-3 overflow-x-auto overscroll-x-contain scroll-smooth pb-2">
            {loaded
              ? moments.map((moment, index) => (
                  <Link
                    key={moment.public_id}
                    href="/moments"
                    className="group relative w-[84%] shrink-0 snap-start overflow-hidden rounded-2xl bg-neutral-200 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[42%] lg:w-[22%]"
                  >
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={getMomentImageUrl(moment)}
                        alt="A photo from Hiyan's moments collection"
                        loading={index < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={index < 2 ? 'high' : 'auto'}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-14 text-white">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80">
                          Moment {String(index + 1).padStart(2, '0')}
                        </p>
                        <p className="mt-1 text-xs font-semibold">{getMomentDate(moment.created_at)}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                ))
              : Array.from({ length: 4 }, (_, index) => (
                  <div key={index} className="aspect-[4/5] w-[84%] shrink-0 snap-start animate-pulse rounded-2xl bg-neutral-200 sm:w-[42%] lg:w-[22%]" />
                ))}
          </div>
        )}
        {loaded && moments.length > 0 ? (
          <p className="text-[11px] font-medium text-neutral-500 sm:hidden">Swipe to explore more moments <span aria-hidden="true">→</span></p>
        ) : null}
      </div>
    </section>
  );
}
