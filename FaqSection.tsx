import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import {
  PRIVACY_POLICY_URL,
  SUPPORT_URL,
  TERMS_OF_USE_URL,
} from '../config/links';
import { FAQ_ITEMS, FaqBlock } from '../data/debuggingData';
import { BrandLogo } from './Navbar';

interface FaqAnswerContentProps {
  blocks: FaqBlock[];
  compact?: boolean;
}

export function FaqAnswerContent({ blocks, compact = false }: FaqAnswerContentProps) {
  const proseSize = compact ? 'text-xs sm:text-sm' : 'text-[15px]';
  const blockSpacing = compact ? 'space-y-3' : 'space-y-4 sm:space-y-5';

  return (
    <div className={`${blockSpacing} leading-[1.7] text-[#CBD5E1] ${proseSize}`}>
      {blocks.map((block, index) => {
        if (block.type === 'paragraph') {
          return (
            <p key={index}>
              {block.parts.map((part, partIndex) =>
                part.bold ? (
                  <strong key={partIndex} className="font-semibold text-[#F8FAFC]">
                    {part.text}
                  </strong>
                ) : (
                  <span key={partIndex}>{part.text}</span>
                ),
              )}
            </p>
          );
        }

        if (block.type === 'list') {
          return (
            <ul
              key={index}
              className="list-disc space-y-2.5 pl-5 marker:text-[#94A3B8]"
            >
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex} className="pl-1">
                  {item.lead ? (
                    <>
                      <strong className="font-semibold text-[#F8FAFC]">{item.lead}</strong>
                      {' — '}
                      <span>{item.text}</span>
                    </>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          );
        }

        // Comparison block: side-by-side on desktop (unless compact), stacked on mobile
        return (
          <div
            key={index}
            className={`grid grid-cols-1 gap-4 ${compact ? '' : 'md:grid-cols-2'}`}
          >
            {block.columns.map((column) => (
              <div
                key={column.title}
                className="rounded-lg border border-[#26313D] bg-[#141B23] p-4 sm:p-5"
              >
                <p className="font-semibold text-[#F8FAFC]">{column.title}</p>
                <ul className="mt-3 list-disc space-y-2.5 pl-5 marker:text-[#94A3B8]">
                  {column.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="pl-1">
                      {item.lead ? (
                        <>
                          <strong className="font-semibold text-[#F8FAFC]">{item.lead}</strong>
                          {' — '}
                          <span>{item.text}</span>
                        </>
                      ) : (
                        <span>{item.text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="border-b border-[#26313D] bg-[#10151C] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#35E8A1] sm:text-sm">
            FAQ
          </p>
          <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Common questions about the toolkit.
          </h2>
        </div>

        <div className="mt-8 divide-y divide-[#26313D] rounded-xl border border-[#26313D] bg-[#141B23]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-[#1C2530]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#35E8A1] sm:px-6 cursor-pointer"
                >
                  <span className="text-sm font-semibold text-[#F8FAFC] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#CBD5E1] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#35E8A1]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#26313D]/60 bg-[#0B0F14]/50 p-4 sm:p-6">
                      <FaqAnswerContent blocks={item.blocks} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const legalLinks = [
    { label: 'Privacy Policy', url: PRIVACY_POLICY_URL.trim() },
    { label: 'Terms of Use', url: TERMS_OF_USE_URL.trim() },
    { label: 'Support', url: SUPPORT_URL.trim() },
  ].filter((item) => Boolean(item.url));

  const isExternalHttp = (url: string) => /^https?:\/\//i.test(url);

  return (
    <footer className="bg-[#0B0F14] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#26313D] pb-8 md:flex-row md:items-center">
          <div>
            <BrandLogo />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8]">
              Practical debugging resources and reliability patterns for n8n builders and
              automation teams.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#CBD5E1]"
          >
            <a href="#whats-included" className="hover:text-[#F8FAFC] transition-colors">
              What&apos;s Included
            </a>
            <a href="#preview" className="hover:text-[#F8FAFC] transition-colors">
              Preview
            </a>
            <a href="#free-kit" className="hover:text-[#F8FAFC] transition-colors">
              Free Kit
            </a>
            <a href="#faq" className="hover:text-[#F8FAFC] transition-colors">
              FAQ
            </a>
            <a href="#get-toolkit" className="hover:text-[#35E8A1] transition-colors">
              Complete Toolkit ($47)
            </a>
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={isExternalHttp(link.url) ? '_blank' : undefined}
                rel={isExternalHttp(link.url) ? 'noopener noreferrer' : undefined}
                className="hover:text-[#F8FAFC] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-sm text-[#94A3B8] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Automate Better. All rights reserved.</p>
          <p>
            Automate Better is an independent educational resource and is not affiliated with or
            endorsed by n8n.
          </p>
        </div>
      </div>
    </footer>
  );
}
