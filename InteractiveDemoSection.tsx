import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { PAID_KIT_URL } from '../config/links';
import { INTERACTIVE_DEMO_TABS } from '../data/debuggingData';

export function InteractiveDemoSection() {
  const [activeTabId, setActiveTabId] = useState<'400' | '401' | '429' | 'webhook-404'>('400');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const hasPaidUrl = Boolean(PAID_KIT_URL.trim());

  const activeTab =
    INTERACTIVE_DEMO_TABS.find((tab) => tab.id === activeTabId) ?? INTERACTIVE_DEMO_TABS[0];

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.inspectionSnippet.content);
      setCopiedId(activeTab.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(activeTab.id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const renderAccentIcon = () => {
    if (activeTab.accentType === 'error') {
      return <AlertCircle className="h-4 w-4 text-[#FB7185] shrink-0" aria-hidden="true" />;
    }
    if (activeTab.accentType === 'warning') {
      return <AlertTriangle className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />;
    }
    return <Info className="h-4 w-4 text-[#60A5FA] shrink-0" aria-hidden="true" />;
  };

  const accentTextColor =
    activeTab.accentType === 'error'
      ? 'text-[#FB7185]'
      : activeTab.accentType === 'warning'
        ? 'text-[#FBBF24]'
        : 'text-[#60A5FA]';

  return (
    <section id="preview" className="border-b border-[#26313D] bg-[#10151C] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#35E8A1] sm:text-sm">
              INTERACTIVE PRODUCT DEMONSTRATION
            </p>
            <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl lg:text-4xl">
              See how debugging becomes more structured.
            </h2>
          </div>

          {/* Error Tabs */}
          <div
            role="tablist"
            aria-label="Error demonstration tabs"
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[#26313D] bg-[#0B0F14] p-1.5"
          >
            {INTERACTIVE_DEMO_TABS.map((tab) => {
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                    isSelected
                      ? 'bg-[#1C2530] text-[#F8FAFC] border border-[#26313D]'
                      : 'text-[#CBD5E1] border border-transparent hover:bg-[#141B23] hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Demonstration Workspace Panel */}
        <div
          role="tabpanel"
          aria-label={activeTab.codeLabel}
          className="mt-8 overflow-hidden rounded-xl border border-[#26313D] bg-[#141B23]"
        >
          {/* Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26313D] bg-[#1C2530] px-5 py-4 sm:px-6">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              {renderAccentIcon()}
              <span className={`font-mono text-xs font-medium sm:text-sm ${accentTextColor}`}>
                {activeTab.codeLabel}
              </span>
              <span className="hidden text-[#94A3B8] sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-sm font-medium text-[#F8FAFC]">{activeTab.title}</span>
            </div>
            <span className="font-mono text-xs text-[#CBD5E1]">Structured Diagnostic View</span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#26313D] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Diagnostic Columns */}
            <div className="min-w-0 divide-y divide-[#26313D] lg:col-span-7">
              {/* 1. What the error means */}
              <div className="p-5 sm:p-6">
                <p className="font-mono text-xs font-medium text-[#94A3B8]">
                  WHAT THE ERROR MEANS
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F8FAFC] sm:text-[15px]">
                  {activeTab.meaning}
                </p>
              </div>

              {/* 2. Common causes */}
              <div className="p-5 sm:p-6">
                <p className="font-mono text-xs font-medium text-[#94A3B8]">COMMON CAUSES</p>
                <ul className="mt-3 space-y-2.5">
                  {activeTab.commonCauses.map((cause) => (
                    <li
                      key={cause}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94A3B8]"
                        aria-hidden="true"
                      />
                      <span>{cause}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. What to inspect first */}
              <div className="p-5 sm:p-6">
                <p className="font-mono text-xs font-medium text-[#94A3B8]">
                  WHAT TO INSPECT FIRST
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeTab.inspectFirst.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F8FAFC]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#35E8A1]"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Action & Snippet Column */}
            <div className="flex min-w-0 flex-col justify-between bg-[#0B0F14]/60 p-5 sm:p-6 lg:col-span-5">
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-xs font-medium text-[#35E8A1]">
                    RECOMMENDED NEXT STEP
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F8FAFC] sm:text-[15px]">
                    {activeTab.recommendedNextStep}
                  </p>
                </div>

                <div className="overflow-hidden rounded-lg border border-[#26313D] bg-[#0B0F14]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#26313D] bg-[#141B23] px-3.5 py-2.5">
                    <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[#CBD5E1]">
                      <Terminal className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <span className="truncate">{activeTab.inspectionSnippet.label}</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded border border-[#26313D] bg-[#1C2530] px-2.5 py-1 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-[#94A3B8] shrink-0 cursor-pointer"
                    >
                      {copiedId === activeTab.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#35E8A1]" aria-hidden="true" />
                          <span className="text-[#35E8A1]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#CBD5E1]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="max-w-full overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#CBD5E1]">
                    <code>{activeTab.inspectionSnippet.content}</code>
                  </pre>
                </div>
              </div>

              <div className="mt-6 border-t border-[#26313D] pt-4 text-xs leading-relaxed text-[#94A3B8]">
                Each of the 20 Troubleshooting Guides in the complete kit follows this structured
                format. Adapt examples to your specific API requirements before deploying.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm leading-relaxed text-[#CBD5E1]">
            Includes HTTP status codes, OAuth2 failures, JSON mapping, expressions, webhooks, and
            retry patterns.
          </p>
          {hasPaidUrl ? (
            <a
              href={PAID_KIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#35E8A1] px-5 py-2.5 text-sm font-semibold text-[#0B0F14] transition-colors duration-150 hover:bg-[#4FF0B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1] sm:whitespace-nowrap shrink-0"
            >
              <span>Explore All 20 Debugging Guides — $47</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] px-5 py-2.5 text-sm font-semibold text-[#CBD5E1] sm:whitespace-nowrap shrink-0 cursor-not-allowed"
            >
              Coming Soon
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
