import {
  AlertOctagon,
  Braces,
  Code2,
  CopyX,
  KeyRound,
  Webhook,
} from 'lucide-react';

const PROBLEMS = [
  {
    icon: AlertOctagon,
    title: 'API errors that interrupt workflows.',
    detail: 'Unexpected 400, 403, or 429 responses halt production runs without clear context.',
    accentColor: 'text-[#FB7185]',
  },
  {
    icon: KeyRound,
    title: 'Authentication and credential failures.',
    detail: 'Expired OAuth tokens, wrong header prefixes, and mismatched environment keys.',
    accentColor: 'text-[#FBBF24]',
  },
  {
    icon: Braces,
    title: 'Unexpected JSON and data structures.',
    detail: 'Nested arrays, missing keys, and null fields break downstream node mapping.',
    accentColor: 'text-[#60A5FA]',
  },
  {
    icon: Code2,
    title: 'Expressions that return incorrect values.',
    detail: 'Referenced node outputs evaluate to undefined when item indices or branches shift.',
    accentColor: 'text-[#FB7185]',
  },
  {
    icon: Webhook,
    title: 'Webhooks that fail or behave unexpectedly.',
    detail: 'Test vs. production URL confusion, inactive listeners, and mismatched HTTP methods.',
    accentColor: 'text-[#FBBF24]',
  },
  {
    icon: CopyX,
    title: 'Duplicate records and unreliable workflow logic.',
    detail: 'Webhook retries and unguarded loops write the same records multiple times.',
    accentColor: 'text-[#60A5FA]',
  },
];

export function ProblemSection() {
  return (
    <section className="border-b border-[#26313D] bg-[#10151C] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl lg:text-4xl">
            Building automations is exciting.
            <br />
            <span className="text-[#CBD5E1]">Debugging them shouldn&apos;t be a nightmare.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
            A workflow breaks. An API returns an unexpected error. A webhook stops responding. You
            spend more time searching for answers than building.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((problem) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                className="flex flex-col justify-between rounded-lg border border-[#26313D] bg-[#141B23] p-5 sm:p-6 transition-colors duration-150 hover:border-[#364454]"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#26313D] bg-[#1C2530]">
                    <Icon className={`h-5 w-5 ${problem.accentColor}`} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-[#F8FAFC]">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{problem.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-base font-medium text-[#F8FAFC]">
          Automate Better brings structured troubleshooting resources together in one practical
          toolkit.
        </p>
      </div>
    </section>
  );
}
