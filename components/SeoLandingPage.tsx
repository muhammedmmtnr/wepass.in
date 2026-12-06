import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import BookDemoCTA from '@/components/BookDemoCTA';
import { seoLandingPages, type SeoLandingPageKey } from '@/lib/seoLandingPages';

export default function SeoLandingPage({ pageKey }: { pageKey: SeoLandingPageKey }) {
  const page = seoLandingPages[pageKey];
  const relatedPages = Object.entries(seoLandingPages).filter(([key]) => key !== pageKey);

  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-[#E5ECE7] bg-white">
        <div className="page-container mx-auto flex min-h-20 items-center justify-between gap-4">
          <BrandLogo size="md" />
          <nav aria-label="Main navigation" className="flex items-center gap-4">
            <Link href="/#pricing" className="hidden text-sm font-semibold text-[#405147] hover:text-[#087C50] sm:inline">
              Pricing
            </Link>
            <BookDemoCTA />
          </nav>
        </div>
      </header>

      <article>
        <section className="home-section">
          <div className="page-container mx-auto">
            <div className="mx-auto max-w-4xl">
              <p className="home-eyebrow"><span />{page.eyebrow}</p>
              <h1 className="home-section-title mt-4">{page.h1}</h1>
              <p className="section-description mt-5 max-w-3xl leading-7 text-[#52625A]">{page.intro}</p>
              <div className="mt-7"><BookDemoCTA /></div>
            </div>

            <div className="mx-auto mt-14 grid max-w-4xl gap-10">
              {page.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold tracking-tight text-[#17231D] sm:text-3xl">{section.heading}</h2>
                  <div className="mt-4 grid gap-4 text-base leading-7 text-[#52625A]">
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </section>
              ))}
            </div>

            <section className="mx-auto mt-16 max-w-4xl" aria-labelledby="landing-faq-heading">
              <h2 id="landing-faq-heading" className="text-3xl font-bold tracking-tight text-[#17231D]">
                Frequently asked questions
              </h2>
              <div className="mt-5 divide-y divide-[#E5ECE7] border-y border-[#E5ECE7]">
                {page.faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[#17231D] marker:content-none">
                      {faq.question}
                    </summary>
                    <p className="max-w-3xl pt-3 text-sm leading-6 text-[#69766F]">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <nav className="mx-auto mt-14 max-w-4xl" aria-label="Related WePass pages">
              <h2 className="text-2xl font-bold text-[#17231D]">Explore related pages</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPages.map(([key, relatedPage]) => (
                  <li key={key}>
                    <Link
                      href={`/${relatedPage.slug}`}
                      className="text-sm font-semibold text-[#087C50] underline-offset-4 hover:underline"
                    >
                      {relatedPage.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mx-auto mt-12 max-w-4xl"><BookDemoCTA /></div>
          </div>
        </section>
      </article>

      <footer className="home-footer">
        <div className="home-footer-inner page-container mx-auto">
          <div className="home-footer-main">
            <div className="home-footer-brand">
              <BrandLogo size="md" tone="light" />
              <p>QR-based restaurant queue management with staff-controlled service.</p>
            </div>
            <nav className="home-footer-links" aria-label="Quick Links">
              <h2>Quick Links</h2>
              <ul>
                <li><Link href="/">Home</Link></li>
                {Object.values(seoLandingPages).map((landingPage) => (
                  <li key={landingPage.slug}><Link href={`/${landingPage.slug}`}>{landingPage.h1}</Link></li>
                ))}
              </ul>
            </nav>
            <div className="home-footer-connect">
              <h2>Connect</h2>
              <Link href="/#contact">Contact WePass</Link>
              <Link href="/#pricing">Pricing</Link>
            </div>
          </div>
          <div className="home-footer-bottom">
            <p>Copyright © 2026 WePass. All Rights Reserved.</p>
            <Link href="/">WePass home</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
