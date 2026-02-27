import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Input({
  label,
  id,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <label
      htmlFor={id}
      className="flex w-full flex-col gap-2 text-sm text-[hsl(var(--foreground))]"
    >
      <span className="font-medium">{label}</span>
      <input
        id={id}
        className={`w-full rounded-2xl border border-[hsl(var(--foreground)/0.2)] bg-[hsl(var(--secondary))] px-4 py-3 transition outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.3)] ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
