import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function Section({ id, title, description, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-b border-neutral-200 py-12 dark:border-neutral-700">
      <div className="mb-8">
        <h2 className="text-2xl font-medium text-balance text-neutral-900 dark:text-neutral-50">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-[680px] text-base text-neutral-700 dark:text-neutral-300">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

type SubsectionProps = {
  title: string;
  children: ReactNode;
};

export function Subsection({ title, children }: SubsectionProps) {
  return (
    <div className="mt-10 mb-10 first:mt-0 last:mb-0">
      <h3 className="mb-4 border-b border-neutral-200 pb-2 text-xs font-semibold tracking-widest text-neutral-500 uppercase dark:border-neutral-700">
        {title}
      </h3>
      {children}
    </div>
  );
}

type ComponentRowProps = {
  label: string;
  children: ReactNode;
};

export function ComponentRow({ label, children }: ComponentRowProps) {
  return (
    <div className="mb-6 grid gap-4 md:grid-cols-[200px_1fr] md:items-start">
      <p className="text-sm text-neutral-500">{label}</p>
      <div>{children}</div>
    </div>
  );
}

export function ShowcaseGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
  );
}
