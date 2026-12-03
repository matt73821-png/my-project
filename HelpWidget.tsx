import { ChevronDown, ExternalLink, HelpCircle, Mail, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SUPPORT_URL } from '../config/links';
import { FAQ_ITEMS } from '../data/debuggingData';
import { FaqAnswerContent } from './FaqSection';

export function HelpWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const supportDestination = SUPPORT_URL.trim();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Hide the Help widget completely when no support destination is configured
  if (!supportDestination) {
    return null;
  }

  const isExternalHttp = /^https?:\/\//i.test(supportDestination);
  const coreFaqs = FAQ_ITEMS.slice(0, 4);

  const handleJumpToFaqSection = () => {
    setIsOpen(false);
    const faqEl = document.getElementById('faq');
    if (faqEl) {
      faqEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Help and FAQ"
          className="mb-3 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-xl border border-[#26313D] bg-[#141B23] shadow-2xl"
        >
          {/* Panel Header */}
          <div className="flex items-center justify-between border-b border-[#26313D] bg-[#1C2530] px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#F8FAFC] truncate">
                Help &amp; Quick Answers
              </p>
              <p className="text-xs text-[#CBD5E1] truncate">
                The n8n Debugging &amp; Reliability Kit
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close help panel"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] text-[#CBD5E1] hover:text-[#F8FAFC] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-4 p-4">
            {/* Direct Configurable Support Link */}
            <a
              href={supportDestination}
              target={isExternalHttp ? '_blank' : undefined}
              rel={isExternalHttp ? 'noopener noreferrer' : undefined}
              className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border border-[#35E8A1]/40 bg-[#0B0F14] px-3.5 py-2.5 text-left transition-colors duration-150 hover:border-[#35E8A1] hover:bg-[#10151C]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#35E8A1]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F8FAFC]">Contact Support</p>
                  <p className="text-xs text-[#CBD5E1] truncate">
                    Ask about the toolkit or downloads
                  </p>
                </div>
              </div>
              {isExternalHttp && (
                <ExternalLink className="h-4 w-4 shrink-0 text-[#35E8A1]" aria-hidden="true" />
              )}
            </a>

            {/* Core FAQ Topics */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-[#94A3B8]">
                  CORE FAQ TOPICS
                </span>
                <button
                  type="button"
                  onClick={handleJumpToFaqSection}
                  className="text-xs font-medium text-[#60A5FA] hover:underline cursor-pointer"
                >
                  View all FAQs
                </button>
              </div>

              <div className="max-h-64 divide-y divide-[#26313D] overflow-y-auto rounded-lg border border-[#26313D] bg-[#0B0F14]">
                {coreFaqs.map((faq) => {
                  const isExpanded = expandedFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedFaqId((prev) => (prev === faq.id ? null : faq.id))
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-xs font-medium text-[#F8FAFC] hover:bg-[#141B23] cursor-pointer sm:text-sm"
                      >
                        <span className="leading-snug">{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-150 ${
                            isExpanded ? 'rotate-180 text-[#35E8A1]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isExpanded && (
                        <div className="border-t border-[#26313D]/60 bg-[#10151C] px-3.5 py-3">
                          <FaqAnswerContent blocks={faq.blocks} compact />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Help Trigger */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close Help' : 'Open Help'}
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#26313D] bg-[#1C2530] px-4 text-sm font-medium text-[#F8FAFC] shadow-lg transition-colors duration-150 hover:border-[#35E8A1]/60 hover:bg-[#26313D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isOpen ? (
            <X className="h-4 w-4 text-[#35E8A1]" aria-hidden="true" />
          ) : (
            <HelpCircle className="h-4 w-4 text-[#35E8A1]" aria-hidden="true" />
          )}
          <span>Help</span>
        </button>
      </div>
    </div>
  );
}
