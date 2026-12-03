import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FREE_KIT_URL } from '../config/links';

const STARTER_ITEMS = [
  'Free instant access',
  '5 troubleshooting guides',
  'Interactive offline Error Finder',
  '5 AI debugging prompts',
  '1 sample-tested workflow',
  'Quick-reference guide',
];

export function FreeStarterKitSection() {
  const hasFreeUrl = Boolean(FREE_KIT_URL.trim());

  return (
    <section id="free-kit" className="border-b border-[#26313D] bg-[#10151C] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl border border-[#35E8A1]/30 bg-[#141B23] p-6 sm:p-10">
          {/* Subtle restrained green wash in top-right corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#35E8A1]/8 blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Copy */}
            <div className="min-w-0 lg:col-span-6">
              <p className="font-mono text-xs font-medium tracking-wider text-[#35E8A1] sm:text-sm">
                FREE RESOURCE
              </p>
              <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                Not ready to buy? Start here.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
                Get a free introduction to structured n8n debugging with five troubleshooting
                guides, an interactive offline Error Finder, five AI debugging prompts, a
                quick-reference guide, and an educational workflow example executed with sample data
                in <span className="font-mono text-sm text-[#F8FAFC]">n8n 2.49.8</span>.
              </p>
            </div>

            {/* Right Clean Resource Card */}
            <div className="min-w-0 lg:col-span-6">
              <div className="rounded-xl border border-[#26313D] bg-[#0B0F14] p-6 sm:p-7">
                <p className="font-mono text-xs font-medium tracking-wider text-[#94A3B8]">
                  INCLUDED IN THE FREE STARTER KIT
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {STARTER_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#35E8A1]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[#26313D] pt-5">
                  {hasFreeUrl ? (
                    <div>
                      <a
                        href={FREE_KIT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#35E8A1] px-5 py-3 text-center text-sm font-semibold text-[#0B0F14] transition-colors duration-150 hover:bg-[#4FF0B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1]"
                      >
                        <span>Get the Free Starter Kit</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="mt-3 text-center text-sm text-[#94A3B8]">
                        Free access. No subscription required.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md border border-[#26313D] bg-[#141B23] px-5 py-3 text-center text-sm font-semibold text-[#F8FAFC] cursor-not-allowed"
                      >
                        <span>Get the Free Starter Kit</span>
                      </button>
                      <p className="mt-2.5 text-center font-mono text-xs text-[#94A3B8]">
                        Coming Soon · Download link will be published here at launch
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
