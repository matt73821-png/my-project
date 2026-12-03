import {
  BookOpen,
  Briefcase,
  Check,
  ClipboardCheck,
  FileCode2,
  FileSpreadsheet,
  GitBranch,
  Search,
  TerminalSquare,
} from 'lucide-react';

const WORKFLOW_EXAMPLES = [
  'Input Validation',
  'Error Alert',
  'API Retry',
  'Duplicate Detection',
  'API Pagination',
];

const GUIDE_TOPICS = [
  { label: 'HTTP & API', count: '6 guides' },
  { label: 'Auth & OAuth2', count: '3 guides' },
  { label: 'JSON & Expressions', count: '4 guides' },
  { label: 'Webhooks & Logic', count: '4 guides' },
  { label: 'AI & Reliability', count: '3 guides' },
];

export function WhatsIncludedSection() {
  return (
    <section id="whats-included" className="border-b border-[#26313D] bg-[#0B0F14] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#35E8A1] sm:text-sm">
            WHAT&apos;S INCLUDED
          </p>
          <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl lg:text-4xl">
            Your complete n8n debugging toolkit.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
            Practical resources for diagnosing errors, learning reliability patterns and improving
            your automation delivery process.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Component 1: Interactive Error Finder (Largest Featured Component) */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#141B23] p-6 lg:col-span-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#26313D] bg-[#1C2530]">
                  <Search className="h-5 w-5 text-[#35E8A1]" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-[#35E8A1]">
                  01 · Featured Component
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-[#F8FAFC]">
                Interactive Error Finder
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]">
                An offline troubleshooting dashboard with searchable guides, categorized errors,
                diagnostic steps and suggested fixes. Runs locally in your browser with filtering
                across HTTP status codes, webhooks, expressions, and workflow logic.
              </p>
            </div>

            {/* Miniature Schematic Visual Representation */}
            <div className="mt-6 overflow-hidden rounded-lg border border-[#26313D] bg-[#0B0F14]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#26313D] px-4 py-2.5 text-xs font-mono text-[#94A3B8]">
                <span>error-finder.html · Offline Dashboard</span>
                <span className="text-[#CBD5E1] tabular-nums">20 indexed entries</span>
              </div>
              <div className="grid grid-cols-1 divide-y divide-[#26313D] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="p-4">
                  <p className="font-mono text-xs text-[#FB7185]">HTTP 400 / 401 / 403</p>
                  <p className="mt-1.5 text-sm font-medium text-[#F8FAFC]">Request &amp; Auth</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    Payload schema, headers, OAuth refresh checks
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-xs text-[#FBBF24]">HTTP 429 / 502 / Timeout</p>
                  <p className="mt-1.5 text-sm font-medium text-[#F8FAFC]">
                    Rate Limits &amp; Retries
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    Retry-After headers, batch pacing, backoff
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-xs text-[#60A5FA]">Webhook / JSON / Loops</p>
                  <p className="mt-1.5 text-sm font-medium text-[#F8FAFC]">Workflow Structure</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    Listener state, item mapping, deduplication
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Component 2: 20 Troubleshooting Guides */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#141B23] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#26313D] bg-[#1C2530]">
                  <BookOpen className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-[#94A3B8]">02</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                20 Troubleshooting Guides
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                Structured explanations covering API errors, authentication, JSON, expressions,
                webhooks, AI and reliability issues.
              </p>
            </div>

            <div className="mt-5 border-t border-[#26313D] pt-4">
              <ul className="space-y-2.5">
                {GUIDE_TOPICS.map((topic) => (
                  <li
                    key={topic.label}
                    className="flex items-center justify-between text-sm text-[#CBD5E1]"
                  >
                    <span className="text-[#F8FAFC]">{topic.label}</span>
                    <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                      {topic.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Component 3: 5 Importable Workflow Examples */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#141B23] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#26313D] bg-[#1C2530]">
                  <GitBranch className="h-5 w-5 text-[#35E8A1]" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-[#94A3B8]">03</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                5 Importable Workflow Examples
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                Importable educational workflow examples executed with sample data in{' '}
                <span className="font-mono text-xs text-[#F8FAFC]">n8n 2.49.8</span>. Adapt and
                test examples with your own integrations before production deployment.
              </p>
            </div>

            <ul className="mt-5 divide-y divide-[#26313D] border-t border-[#26313D]">
              {WORKFLOW_EXAMPLES.map((workflow) => (
                <li
                  key={workflow}
                  className="flex items-center justify-between py-2.5 text-sm text-[#F8FAFC]"
                >
                  <span>{workflow}</span>
                  <span className="font-mono text-xs text-[#35E8A1]">.json</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Component 4: 20 AI Debugging Prompts */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#141B23] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#26313D] bg-[#1C2530]">
                  <TerminalSquare className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-[#94A3B8]">04</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                20 AI Debugging Prompts
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                Specialized prompts designed to help users investigate specific automation problems
                with their preferred AI assistant.
              </p>
            </div>

            <div className="mt-5 rounded-md border border-[#26313D] bg-[#0B0F14] p-3.5 font-mono text-xs leading-relaxed text-[#CBD5E1]">
              <p className="text-[#FBBF24]">Prompt: Expression Trace</p>
              <p className="mt-1.5 text-[#94A3B8]">
                &quot;Inspect this n8n item JSON and expression. Identify why $json evaluates to
                undefined after node...&quot;
              </p>
            </div>
          </div>

          {/* Component 5: Technical Cheat Sheets */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#141B23] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#26313D] bg-[#1C2530]">
                  <FileSpreadsheet className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-[#94A3B8]">05</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                Technical Cheat Sheets
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                Three quick-reference resources covering HTTP requests, expressions and data
                mapping, and reliability patterns.
              </p>
            </div>

            <div className="mt-5 border-t border-[#26313D] pt-3.5 space-y-2 text-xs font-mono text-[#F8FAFC]">
              <p>01. HTTP Requests &amp; Status Codes</p>
              <p>02. Expressions &amp; Data Mapping</p>
              <p>03. Reliability &amp; Retry Patterns</p>
            </div>
          </div>

          {/* Component 6: Debugging Handbook */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#141B23] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#26313D] bg-[#1C2530]">
                  <FileCode2 className="h-5 w-5 text-[#FB7185]" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-[#94A3B8]">06</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">Debugging Handbook</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                A structured reference for understanding automation failures and developing a
                systematic debugging process.
              </p>
            </div>

            <div className="mt-5 border-t border-[#26313D] pt-3.5 flex items-center justify-between text-xs font-mono text-[#94A3B8]">
              <span>Isolate → Inspect → Verify</span>
              <span className="text-[#CBD5E1]">Reference guide</span>
            </div>
          </div>

          {/* Component 7: Production Readiness Checklist */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#141B23] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#26313D] bg-[#1C2530]">
                  <ClipboardCheck className="h-5 w-5 text-[#35E8A1]" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-[#94A3B8]">07</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                Production Readiness Checklist
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                A practical checklist for reviewing workflows before deploying them or handing them
                over to clients.
              </p>
            </div>

            <ul className="mt-5 border-t border-[#26313D] pt-3.5 space-y-2 text-sm text-[#CBD5E1]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#35E8A1] shrink-0" aria-hidden="true" />
                <span>Error workflow trigger assigned</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#35E8A1] shrink-0" aria-hidden="true" />
                <span>Input validation &amp; rate-limit guards</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#35E8A1] shrink-0" aria-hidden="true" />
                <span>Production webhook URLs verified</span>
              </li>
            </ul>
          </div>

          {/* Component 8: Client Delivery Toolkit */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#26313D] bg-[#141B23] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#26313D] bg-[#1C2530]">
                  <Briefcase className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-medium text-[#94A3B8]">08</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                Client Delivery Toolkit
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                Five professional templates supporting client handover, testing, maintenance and
                incident documentation.
              </p>
            </div>

            <div className="mt-5 border-t border-[#26313D] pt-3.5 flex items-center justify-between text-xs font-mono text-[#94A3B8]">
              <span>Handover · Testing · Incidents</span>
              <span className="text-[#CBD5E1] tabular-nums">5 templates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
