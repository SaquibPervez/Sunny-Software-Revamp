import Link from 'next/link';
import { ArrowDownRight } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/data/site';

export const metadata = {
  title: `404 Page Not Found — ${siteConfig.name}`,
  description: 'The requested page could not be found on Sunny Software Inc.',
};

export default function NotFoundPage() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        className="min-h-[82vh] bg-[var(--bg-primary)] flex flex-col items-center justify-center px-5 sm:px-8 pt-28 pb-16 text-center"
      >
        <div className="max-w-3xl space-y-6">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#415A77] font-gilroy">
            Error 404
          </p>

          <h1 className="text-6xl sm:text-8xl md:text-9xl font-normal text-[#242424] font-primary tracking-wider leading-none">
            404
          </h1>

          <h2 className="text-2xl sm:text-4xl font-normal text-[#415A77] font-primary tracking-wide">
            This Page Could Not Be Found
          </h2>

          <p className="text-base sm:text-lg text-[#292929]/80 font-gilroy max-w-md mx-auto leading-relaxed">
            The link may have moved or the URL might be misspelled. Return home to explore Sunny Software Inc.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4 font-gilroy">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-full bg-[#292929] px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-[#415A77] transition-colors"
            >
              <span>Return Home</span>
              <ArrowDownRight
                size={18}
                className="group-hover:-rotate-45 transition-transform"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full border border-[#292929] px-6 py-3 text-sm sm:text-base font-semibold text-[#292929] hover:bg-[#292929] hover:text-white transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
