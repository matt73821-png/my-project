import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FREE_KIT_URL, PAID_KIT_URL } from '../config/links';

export function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="21"
          height="21"
          rx="5"
          fill="#141B23"
          stroke="#26313D"
          strokeWidth="1.5"
        />
        <circle cx="7.5" cy="8" r="2" fill="#94A3B8" />
        <circle cx="7.5" cy="16" r="2" fill="#94A3B8" />
        <circle cx="16.5" cy="12" r="2.25" fill="#35E8A1" />
        <path
          d="M9.5 8H11.5C12.6046 8 13.5 8.89543 13.5 10V10C13.5 11.1046 14.3954 12 15.5 12H14.5M9.5 16H11.5C12.6046 16 13.5 15.1046 13.5 14V14C13.5 12.8954 14.3954 12 15.5 12"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-base font-semibold tracking-tight text-[#F8FAFC]">
        automate better.
      </span>
    </span>
  );
}

const NAV_LINKS = [
  { label: "What's Included", href: '#whats-included' },
  { label: 'Preview', href: '#preview' },
  { label: 'Free Kit', href: '#free-kit' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const hasPaidUrl = Boolean(PAID_KIT_URL.trim());
  const hasFreeUrl = Boolean(FREE_KIT_URL.trim());

  // Lock body scroll, handle Escape key, and close when resizing to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the drawer close button when opened
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        openButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleCloseDrawer = () => {
    setMobileMenuOpen(false);
  };

  const handleNavigate = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const target = document.getElementById(targetId);
    if (target) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#26313D] bg-[#0B0F14]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1]"
          >
            <BrandLogo />
          </a>

          {/* Zone 2: Navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#CBD5E1]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 rounded-sm transition-colors duration-150 hover:text-[#F8FAFC] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            {hasPaidUrl ? (
              <a
                href={PAID_KIT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#35E8A1] px-4 py-2 text-sm font-semibold text-[#0B0F14] transition-colors duration-150 hover:bg-[#4FF0B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F14] whitespace-nowrap shrink-0"
              >
                Get the Toolkit
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="hidden sm:inline-flex items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] px-4 py-2 text-sm font-semibold text-[#CBD5E1] whitespace-nowrap shrink-0 cursor-not-allowed"
              >
                Coming Soon
              </button>
            )}

            <button
              ref={openButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] text-[#F8FAFC] transition-colors hover:bg-[#1C2530] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1] md:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-viewport mobile slide-out drawer rendered outside <header> to avoid backdrop-filter containing block */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Full-viewport backdrop */}
        <div
          aria-hidden="true"
          onClick={handleCloseDrawer}
          className="fixed inset-0 bg-[#0B0F14]/85 backdrop-blur-sm"
        />

        {/* Slide-out drawer panel */}
        <div
          className={`fixed inset-y-0 right-0 flex h-full w-full max-w-sm flex-col border-l border-[#26313D] bg-[#10151C] shadow-2xl transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#26313D] px-4 sm:px-6">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#top');
              }}
              className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1]"
            >
              <BrandLogo />
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                handleCloseDrawer();
                openButtonRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] text-[#F8FAFC] transition-colors hover:bg-[#1C2530] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 py-6 sm:px-6">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              <p className="px-3 pb-2 font-mono text-xs font-medium tracking-wider text-[#94A3B8]">
                SECTIONS
              </p>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(link.href);
                  }}
                  className="flex min-h-[48px] items-center justify-between rounded-lg border border-transparent px-3 text-base font-medium text-[#F8FAFC] transition-colors hover:border-[#26313D] hover:bg-[#141B23] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1]"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                </a>
              ))}
            </nav>

            {/* Drawer Actions */}
            <div className="mt-8 space-y-3 border-t border-[#26313D] pt-6">
              {hasFreeUrl ? (
                <a
                  href={FREE_KIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCloseDrawer}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#35E8A1] px-4 py-3 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-[#4FF0B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E8A1]"
                >
                  <span>Get the Free Starter Kit</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href="#free-kit"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('#free-kit');
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#35E8A1] px-4 py-3 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-[#4FF0B0]"
                >
                  Get the Free Starter Kit
                </a>
              )}

              {hasPaidUrl ? (
                <a
                  href={PAID_KIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCloseDrawer}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] px-4 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#1C2530]"
                >
                  Get the Complete Toolkit — $47
                </a>
              ) : (
                <div className="space-y-2">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="flex min-h-[48px] w-full items-center justify-center rounded-md border border-[#26313D] bg-[#141B23] px-4 py-3 text-sm font-semibold text-[#CBD5E1] cursor-not-allowed"
                  >
                    Coming Soon
                  </button>
                  <p className="text-center text-xs text-[#94A3B8]">
                    Complete Toolkit: $47 USD one-time payment
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
