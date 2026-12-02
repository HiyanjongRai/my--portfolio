import type { Metadata } from 'next';
import { ArrowDown } from 'lucide-react';
import { Header } from '@/components/ui/header';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import FloatingMobileNav from '@/components/FloatingMobileNav';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Expertise from '@/components/Expertise';
import Projects from '@/components/Projects';
import { personalInfo } from '@/data/portfolio';

export const metadata: Metadata = {
  title: `Work & Learning | ${personalInfo.name}`,
  description: 'Explore my education, experience, skills, qualifications, and selected projects.',
};

const sections = [
  { id: 'education', label: 'Education & qualifications' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
];

export default function WorkPage() {
  return (
    <main className="relative min-h-screen bg-white text-black">
      <ScrollProgress />
      <Header />

      <section className="border-b border-neutral-200 px-5 pb-14 pt-32 sm:px-8 sm:pb-20 sm:pt-40">
        <div className="container-custom mx-auto">
          <p className="editorial-label">MY WORK &amp; LEARNING</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <h1 className="text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                The path I&apos;m on<span className="text-neutral-400">.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                A look at what I&apos;ve studied, the work I&apos;ve done, the skills I&apos;m building, and the projects I&apos;ve made along the way.
              </p>
            </div>
            <a href={personalInfo.resume} target="_blank" rel="noreferrer" className="btn-primary group w-fit">
              View my resume <ArrowDown className="h-4 w-4 rotate-[-45deg] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <nav aria-label="Work page sections" className="mt-10 flex flex-wrap gap-2">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="rounded-full border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white">
                {section.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <Education />
      <Experience />
      <Expertise />
      <Projects />
      <Footer />
      <FloatingMobileNav />
    </main>
  );
}
