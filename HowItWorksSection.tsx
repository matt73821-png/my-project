const STEPS = [
  {
    number: '01',
    title: 'Find the problem',
    description: 'Search for your error or browse the relevant troubleshooting category.',
  },
  {
    number: '02',
    title: 'Understand the cause',
    description: 'Follow structured diagnostic steps and identify what needs to change.',
  },
  {
    number: '03',
    title: 'Apply and verify',
    description:
      'Use the suggested troubleshooting steps, educational workflow examples and checklists to test your solution.',
  },
];

export function HowItWorksSection() {
  return (
    <section className="border-b border-[#26313D] bg-[#0B0F14] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#35E8A1] sm:text-sm">
            HOW IT WORKS
          </p>
          <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            A systematic workflow from failure to verified fix.
          </h2>
        </div>

        <div className="relative mt-12">
          {/* Desktop horizontal connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-[#26313D] md:block"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            {STEPS.map((step, index) => (
              <div key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-4">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#26313D] bg-[#141B23] font-mono text-sm font-semibold text-[#35E8A1] tabular-nums">
                    {step.number}
                  </span>
                  {index < STEPS.length - 1 && (
                    <span className="h-px flex-1 bg-[#26313D] md:hidden" aria-hidden="true" />
                  )}
                </div>

                <div className="mt-5 flex-1 rounded-lg border border-[#26313D] bg-[#141B23] p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-[#F8FAFC]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
