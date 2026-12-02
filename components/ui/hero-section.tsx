'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Compass,
  UserRound,
} from 'lucide-react';
import Link from 'next/link';
import { scrollToSection } from '@/lib/utils';
import HGlyphPortrait from '@/components/ui/h-glyph-portrait';

const interests = ['Travel stories', 'Photos & videos', 'Memes & reels', 'Everyday moments'];

/* ─── Hero Section ─────────────────────────────────────────────── */
export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pt-24 pb-16 sm:pt-32 sm:pb-24 md:pt-36 md:pb-28 border-b border-neutral-200"
    >
      <div className="container-custom relative z-10 mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-10 items-center">

          {/* ── Left: Text Content ─── */}
          <div className="order-2 lg:order-1 w-full space-y-8 text-left">
            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="font-extrabold tracking-tighter text-black uppercase leading-[0.92] text-[40px] sm:text-[62px] md:text-[76px] lg:text-[84px] break-words"
              >
                Hi, I&apos;m<br />Hiyan Jong Rai<span className="text-neutral-400">.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-[16px] sm:text-[18px] text-neutral-600 leading-[1.65] max-w-[540px] font-normal"
              >
                I live in Udayapur, Bagaha, Nepal. I enjoy learning, exploring new places, sharing stories, and making the most of everyday life.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button onClick={() => scrollToSection('about')} className="btn-primary group">
                <UserRound className="h-4 w-4" />
                Get to Know Me
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              <Link href="/moments" className="btn-secondary group">
                <Camera className="h-4 w-4 text-neutral-600 group-hover:text-white transition-colors duration-200" />
                See My Moments
              </Link>

              <Link href="/work" className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-bold text-neutral-600 transition-colors hover:text-black">
                <Compass className="h-4 w-4" />
                My Work &amp; Education
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Personal interests */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap items-center gap-2 pt-2"
            >
              <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest mr-1">I enjoy:</span>
              {interests.map((interest, i) => (
                <motion.span
                  key={interest}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                  className="inline-block border border-neutral-200 bg-neutral-50 hover:border-black hover:bg-neutral-100 hover:-translate-y-0.5 px-2.5 py-1 text-xs font-semibold text-neutral-800 rounded-sm transition-all duration-200 cursor-default"
                >
                  {interest}
                </motion.span>
              ))}
            </motion.div>

          </div>

          {/* ── Right: Interactive grayscale H-glyph portrait ─── */}
          <div className="order-1 lg:order-2 w-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ opacity: { duration: 0.6 }, scale: { duration: 0.6 } }}
              className="w-full max-w-[660px]"
            >
              <HGlyphPortrait
                src="/images/portrait-cloud/hiyan-hero-selfie.png"
                interactive
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
