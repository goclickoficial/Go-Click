import React from 'react';
import { WORKFLOW_STEPS } from '../data/goclickData';

export const WorkflowSection: React.FC = () => {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="border-y border-[#E5E7EB] bg-[#F7F8FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#6B7280]">
            Como Funciona
          </p>
          <h2
            id="como-funciona-titulo"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl text-balance"
          >
            Do primeiro contato à galeria completa em quatro passos simples
          </h2>
        </div>

        {/* Horizontal 4-Step Timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 left-0 right-0 hidden h-px bg-[#E5E7EB] lg:block"
          />

          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {WORKFLOW_STEPS.map((step) => (
              <li key={step.number} className="relative flex flex-col">
                <div className="relative z-10 flex items-center gap-3 bg-[#F7F8FA] pr-4 w-fit">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#0F0F0F] bg-white font-mono text-sm font-semibold tabular-nums text-[#0F0F0F]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-[#0F0F0F]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
