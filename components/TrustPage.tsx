import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import BookDemoCTA from '@/components/BookDemoCTA';

type TrustPageSection = {
  heading: string;
  paragraphs: string[];
};

export default function TrustPage({
  title,
  notice,
  sections,
}: {
  title: string;
  notice: string;
  sections: TrustPageSection[];
}) {
  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-[#E5ECE7] bg-white">
        <div className="page-container mx-auto flex min-h-20 items-center justify-between gap-4">
          <BrandLogo size="md" />
          <BookDemoCTA />
        </div>
      </header>

      <article className="home-section">
        <div className="page-container mx-auto max-w-4xl">
          <p className="home-eyebrow"><span />WePass policies</p>
          <h1 className="home-section-title mt-4">{title}</h1>
          <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            {notice}
          </p>
          <div className="mt-10 grid gap-9">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold tracking-tight text-[#17231D]">{section.heading}</h2>
                <div className="mt-3 grid gap-4 text-base leading-7 text-[#52625A]">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <BookDemoCTA />
            <Link href="/terms" className="text-sm font-semibold text-[#087C50] underline-offset-4 hover:underline">
              Terms and Conditions
            </Link>
            <Link href="/privacy" className="text-sm font-semibold text-[#087C50] underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </article>

      <footer className="home-footer">
        <div className="home-footer-inner page-container mx-auto">
          <div className="home-footer-main">
            <div className="home-footer-brand">
              <BrandLogo size="md" tone="light" />
              <p>Clear terms for guests and teams using WePass.</p>
            </div>
            <nav className="home-footer-links" aria-label="Quick Links">
              <h2>Quick Links</h2>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/terms">Terms and Conditions</Link></li>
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
