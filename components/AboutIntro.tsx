'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import Link from 'next/link';
import { personalInfo } from '@/data/portfolio';
import HGlyphPortrait from '@/components/ui/h-glyph-portrait';

export default function AboutIntro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" ref={ref} className="relative border-b border-neutral-200 bg-[#FAFAFA] px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <div className="container-custom mx-auto">
        <div className="mb-10 space-y-4 sm:mb-14">
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="editorial-label"
          >
            01 — A LITTLE ABOUT ME
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08 }}
            className="text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-black sm:text-5xl lg:text-6xl"
          >
            A little more about me<span className="text-neutral-400">.</span>
          </motion.h2>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.12 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[390px] overflow-hidden"
          >
            <HGlyphPortrait
              src="/images/portrait-cloud/available-selfie.png"
              className="h-glyph-portrait--compact"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.18 }}
            className="max-w-2xl space-y-6"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-500">
              <MapPin className="h-4 w-4 text-black" />
              {personalInfo.origin}
            </div>

            <div className="space-y-4 text-base leading-[1.8] text-neutral-700 sm:text-lg">
              <p>
                Hi, I&apos;m {personalInfo.name}. I live in Udayapur, Bagaha, Nepal, and I&apos;m currently pursuing a Bachelor of Computer Applications (BCA) at Aadim National College, affiliated with Tribhuvan University.
              </p>
              <p>
                I enjoy learning, exploring new places, and sharing stories and everyday moments. My goal is to live a happy life and share that happiness with the people around me through what I learn, create, and share.
              </p>
            </div>

            <Link href="/work" className="btn-primary group">
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
