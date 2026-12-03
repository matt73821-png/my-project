import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Search,
  Terminal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { FREE_KIT_URL, PAID_KIT_URL } from '../config/links';
import {
  ErrorCategory,
  HERO_PREVIEW_ERRORS,
  PreviewErrorItem,
} from '../data/debuggingData';
import { BrandLogo } from './Navbar';

const CATEGORIES: ErrorCategory[] = ['All', 'HTTP & API', 'Auth', 'Webhooks', 'Logic'];

const HIGHLIGHTS = [
  { value: '20', label: 'Troubleshooting Guides' },
  { value: '5', label: 'Educational Workflows' },
  { value: '20', label: 'AI Debugging Prompts' },
  { value: '$47', label: 'One-Time Payment' },
];

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ErrorCategory>('All');
  const [selectedErrorId, setSelectedErrorId] = useState<string>(HERO_PREVIEW_ERRORS[0].id);

  const hasPaidUrl = Boolean(PAID_KIT_URL.trim());
  const hasFreeUrl = Boolean(FREE_KIT_URL.trim());

  const filteredErrors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return HERO_PREVIEW_ERRORS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  const selectedError: PreviewErrorItem | null = useMemo(() => {
    const matchInFiltered = filteredErrors.find((item) => item.id === selectedErrorId);
    return matchInFiltered ?? filteredErrors[0] ?? null;
  }, [filteredErrors, selectedErrorId]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setSelectedErrorId(HERO_PREVIEW_ERRORS[0].id);
  };

  return (
    <section id="top" className="border-b border-[#26313D] bg-[#0B0F14]">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column: Value Proposition */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wider text-[#35E8A1] sm:text-sm">
              THE n8n DEBUGGING &amp; RELIABILITY KIT
            </p>

            <h1 className="mt-4 text-balance text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#F8FAFC]">
              Fix n8n errors.{' '}
              <span className="text-[#35E8A1]">Get back to building.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-[17px]">
              Diagnose workflow failures, understand what went wrong, and find practical
              troubleshooting steps with a structured n8n debugging toolkit.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {hasPaidUrl ? (
                <a
                  href={PAID_KIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#35E8A1] px-5 py-2.5 text-center text-sm font-semibold text-[#0B0F14] transition-colors duration-150 hover:bg-[#4FF0B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F14] sm:whitespace-nowrap shrink-0"
                >
                  <span>Get the Complete Toolkit — $47</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#26313D] bg-[#141B23] px-5 py-2.5 text-center text-sm font-semibold text-[#CBD5E1] sm:whitespace-nowrap shrink-0 cursor-not-allowed"
                >
                  <span>Coming Soon</span>
                </button>
              )}

              {hasFreeUrl ? (
                <a
                  href={FREE_KIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] px-5 py-2.5 text-center text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#94A3B8] hover:bg-[#1C2530] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1] sm:whitespace-nowrap shrink-0"
                >
                  Get the Free Starter Kit
                </a>
              ) : (
                <a
                  href="#free-kit"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] px-5 py-2.5 text-center text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#94A3B8] hover:bg-[#1C2530] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1] sm:whitespace-nowrap shrink-0"
                >
                  Get the Free Starter Kit
                </a>
              )}
            </div>

            <p className="mt-4 text-sm text-[#94A3B8]">
              Complete Toolkit: $47 USD one-time payment. Digital download. No recurring subscription.
            </p>
          </div>

          {/* Right Column: Interactive Error Finder Preview */}
          <div className="flex min-w-0 flex-col lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#26313D] bg-[#10151C]">
              {/* Preview Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26313D] bg-[#141B23] px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <BrandLogo />
                  <span className="text-[#94A3B8]" aria-hidden="true">
                    /
                  </span>
                  <span className="font-mono text-xs text-[#CBD5E1] truncate">Error Finder</span>
                </div>
                <span className="font-mono text-xs font-medium text-[#60A5FA] whitespace-nowrap shrink-0">
                  Interactive product preview
                </span>
              </div>

              {/* Search & Category Controls */}
              <div className="border-b border-[#26313D] bg-[#10151C] p-4 space-y-3">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search error code, webhook, or symptom (e.g. 429, 401, duplicate)..."
                    aria-label="Search sample n8n errors"
                    className="h-11 w-full rounded-md border border-[#26313D] bg-[#0B0F14] pl-9 pr-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#35E8A1] focus:outline-none"
                  />
                </div>

                <div
                  role="tablist"
                  aria-label="Error categories"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {CATEGORIES.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(category)}
                        className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#1C2530] text-[#F8FAFC] border border-[#26313D]'
                            : 'text-[#CBD5E1] border border-transparent hover:bg-[#141B23] hover:text-[#F8FAFC]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Split Workspace: Error List + Detail Panel */}
              <div className="grid flex-1 grid-cols-1 md:grid-cols-12">
                {/* Left Error List */}
                <div className="min-w-0 border-b border-[#26313D] bg-[#0B0F14]/60 md:col-span-5 md:border-b-0 md:border-r">
                  <div className="flex items-center justify-between border-b border-[#26313D] px-3.5 py-2.5 text-xs font-mono text-[#94A3B8]">
                    <span>SAMPLE INDEX</span>
                    <span className="tabular-nums">{filteredErrors.length} of 5 shown</span>
                  </div>

                  {filteredErrors.length === 0 ? (
                    <div className="flex flex-col items-start gap-3 p-4 text-left">
                      <p className="text-sm text-[#CBD5E1]">
                        No sample errors matched &quot;{searchQuery}&quot;.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#26313D] bg-[#141B23] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:bg-[#1C2530] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset filter</span>
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#26313D]">
                      {filteredErrors.map((item) => {
                        const isSelected = selectedError?.id === item.id;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => setSelectedErrorId(item.id)}
                              className={`flex w-full items-start justify-between gap-2 px-3.5 py-3 text-left transition-colors duration-150 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#1C2530] text-[#F8FAFC]'
                                  : 'text-[#CBD5E1] hover:bg-[#141B23] hover:text-[#F8FAFC]'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 font-mono text-xs">
                                  <span
                                    className={
                                      item.severity === 'Error'
                                        ? 'text-[#FB7185]'
                                        : 'text-[#FBBF24]'
                                    }
                                  >
                                    {item.code}
                                  </span>
                                  <span className="text-[#94A3B8]" aria-hidden="true">
                                    ·
                                  </span>
                                  <span className="text-[#94A3B8] truncate">{item.category}</span>
                                </div>
                                <p className="mt-1 text-sm font-medium leading-snug text-[#F8FAFC]">
                                  {item.title}
                                </p>
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Right Detail Panel */}
                <div className="flex min-w-0 flex-col justify-between bg-[#10151C] p-4 sm:p-5 md:col-span-7">
                  {selectedError ? (
                    <div className="space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                          {selectedError.severity === 'Error' ? (
                            <AlertCircle
                              className="h-4 w-4 text-[#FB7185] shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <AlertTriangle
                              className="h-4 w-4 text-[#FBBF24] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={
                              selectedError.severity === 'Error'
                                ? 'text-[#FB7185]'
                                : 'text-[#FBBF24]'
                            }
                          >
                            {selectedError.code}
                          </span>
                          <span className="text-[#94A3B8]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#CBD5E1]">{selectedError.category}</span>
                        </div>

                        <h2 className="mt-2 text-base font-semibold text-[#F8FAFC]">
                          {selectedError.title}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                          {selectedError.summary}
                        </p>
                      </div>

                      <div className="border-t border-[#26313D] pt-3.5">
                        <p className="font-mono text-xs font-medium text-[#94A3B8]">
                          WHAT TO INSPECT FIRST
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {selectedError.inspectFirst.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-sm text-[#F8FAFC]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#35E8A1]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-md border border-[#26313D] bg-[#0B0F14] p-3.5">
                        <div className="flex items-center gap-1.5 font-mono text-xs text-[#60A5FA]">
                          <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>n8n Inspection Path</span>
                        </div>
                        <p className="mt-1.5 break-words font-mono text-xs leading-relaxed text-[#F8FAFC]">
                          {selectedError.n8nCheck}
                        </p>
                        <p className="mt-2.5 border-t border-[#26313D] pt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                          <span className="font-medium text-[#35E8A1]">What to check next: </span>
                          {selectedError.nextCheck}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[#94A3B8]">
                      Select an error from the sample index to inspect troubleshooting steps.
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#26313D] pt-3 text-xs text-[#94A3B8]">
                    <span>Preview includes 5 sample entries</span>
                    <span className="font-mono text-[#CBD5E1]">Full kit: 20 guides</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Highlights Strip */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-[#26313D] rounded-xl border border-[#26313D] bg-[#10151C] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HIGHLIGHTS.map((stat) => (
            <div key={stat.label} className="px-4 py-5 sm:px-6">
              <div className="font-mono text-2xl font-semibold tracking-tight text-[#F8FAFC] tabular-nums sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-[#CBD5E1]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
