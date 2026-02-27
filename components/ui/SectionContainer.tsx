import type { ReactNode } from "react";

type SectionContainerProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

export function SectionContainer({
  id,
  children,
  className = "",
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`mx-auto w-full max-w-7xl px-4 py-14 md:px-8 ${className}`}
    >
      {children}
    </section>
  );
}
