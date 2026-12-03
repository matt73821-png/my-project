import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PAID_KIT_URL } from '../config/links';

const AUDIENCES = [
  'n8n developers',
  'AI automation builders',
  'Automation freelancers',
  'Automation agency owners',
  'Technical founders',
  'Builders diagnosing workflow errors',
];

const MANIFEST = [
  'Interactive Error Finder (offline HTML dashboard)',
  '20 structured Troubleshooting Guides',
  '5 importable educational workflow examples (executed with sample data in n8n 2.49.8)',
  '20 AI Debugging Prompts',
  '3 Technical Cheat Sheets (HTTP, Expressions, Reliability)',
  'Debugging Handbook',
  'Production Readiness Checklist',
  'Client Delivery Toolkit (5 handover & incident templates)',
];

export function ToolkitOfferSection() {
  const hasPaidUrl = Boolean(PAID_KIT_URL.trim());

  return (
    <section id="get-toolkit" className="border-b border-[#26313D] bg-[#0B0F14] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Built for & Audience */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#141B23] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#60A5FA] sm:text-sm">
                BUILT FOR BUILDERS
              </p>
              <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                Practical reliability for solo builders and agencies.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]">
                Whether you are diagnosing your own API integrations or maintaining automations for
                clients, every component is designed to be used directly alongside n8n.
              </p>

              <div className="mt-6 border-t border-[#26313D] pt-6">
                <p className="font-mono text-xs font-medium text-[#94A3B8]">DESIGNED FOR</p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {AUDIENCES.map((audience) => (
                    <li key={audience} className="flex items-center gap-2.5 text-sm text-[#F8FAFC]">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#35E8A1]"
                        aria-hidden="true"
                      />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-[#26313D] pt-4 text-xs leading-relaxed text-[#94A3B8]">
              Workflow examples are educational templates executed with sample data in n8n 2.49.8.
              Adapt and test them with your own integrations before production deployment.
            </div>
          </div>

          {/* Right: Complete Toolkit Purchase Card */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#10151C] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#26313D] pb-6">
                <div>
                  <p className="font-mono text-xs font-medium text-[#35E8A1] sm:text-sm">
                    COMPLETE DIGITAL DOWNLOAD
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[#F8FAFC]">
                    The n8n Debugging &amp; Reliability Kit
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <div className="font-mono text-3xl font-bold text-[#F8FAFC] tabular-nums">
                    $47 <span className="text-sm font-normal text-[#CBD5E1]">USD</span>
                  </div>
                  <p className="mt-1 text-xs text-[#94A3B8]">One-time payment</p>
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-xs font-medium text-[#94A3B8]">
                  EVERYTHING INCLUDED IN THE DOWNLOAD
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {MANIFEST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#F8FAFC]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#35E8A1]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-[#26313D] pt-6">
              {hasPaidUrl ? (
                <a
                  href={PAID_KIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#35E8A1] px-6 py-3 text-sm font-semibold text-[#0B0F14] transition-colors duration-150 hover:bg-[#4FF0B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1]"
                >
                  <span>Get the Complete Toolkit — $47</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] px-6 py-3 text-sm font-semibold text-[#CBD5E1] cursor-not-allowed"
                >
                  Coming Soon
                </button>
              )}
              <p className="mt-3 text-center text-sm text-[#94A3B8]">
                $47 USD one-time payment. Digital download. No recurring subscription.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
