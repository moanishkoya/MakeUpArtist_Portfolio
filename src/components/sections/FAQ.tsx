import { ArrowUpRight } from 'lucide-react';
import { faqData } from '../../data/faq';
import { buildWhatsAppUrl } from '../../data/site';
import { SectionLabel } from '../ui/SectionLabel';
import { Accordion } from '../ui/Accordion';

export function FAQ() {
  return (
    <section id="faq" className="bg-ivory text-ink py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="border-t border-hairline pt-16 md:pt-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left header column */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionLabel label="FAQ" className="mb-7" />

                <h2 className="font-serif text-4xl sm:text-5xl font-light leading-[1.04] tracking-tight text-ink">
                  Good to <span className="italic text-rose">know</span> before you book.
                </h2>

                <p className="mt-5 text-sm leading-relaxed text-ink/70">
                  Have a specific question about destination travel, sensitive skin, or group
                  timings? Reach out directly anytime.
                </p>

                <a
                  href={buildWhatsAppUrl(
                    'Hello Keerthi! I have a quick question about booking your makeup services.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-7 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-xs uppercase tracking-label text-ink transition-colors hover:border-rose hover:text-rose"
                >
                  Ask on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right accordion column */}
            <div className="lg:col-span-7 lg:col-start-6">
              <Accordion items={faqData} defaultOpenId={faqData[0]?.id ?? null} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}