import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/data/site';

export function LegalDocument({ data }) {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-20 px-5 sm:px-8 lg:px-20">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 border-b border-black/10 pb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#415A77] hover:text-[#242424] transition-colors font-gilroy"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <p className="text-sm sm:text-base font-semibold text-[#415A77] font-gilroy">
              {data.eyebrow}
            </p>

            <h1 className="text-4xl sm:text-6xl font-normal text-[#242424] font-primary tracking-wide leading-tight">
              {data.title}
            </h1>
          </div>

          <div className="space-y-8 font-gilroy">
            {data.sections.map((section, idx) => (
              <section
                key={section.heading}
                className="rounded-2xl sm:rounded-3xl bg-[#f3f4f1] border border-black/10 p-6 sm:p-8 space-y-3"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#415A77]">
                  0{idx + 1}
                </p>
                <h2 className="text-xl sm:text-2xl font-normal text-[#242424] font-primary tracking-wide">
                  {section.heading}
                </h2>
                <p className="text-base sm:text-lg text-[#292929]/90 leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-black/10 font-gilroy">
            <p className="text-sm text-[#415A77] font-medium">
              Questions? Contact{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-[#242424] font-bold underline underline-offset-4 hover:text-[#415A77]"
              >
                {siteConfig.contact.email}
              </a>
            </p>

            <Link
              href={data.crossLink.href}
              className="inline-flex items-center gap-2 rounded-full bg-[#292929] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#415A77] transition-colors w-fit"
            >
              <span>{data.crossLink.label}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
