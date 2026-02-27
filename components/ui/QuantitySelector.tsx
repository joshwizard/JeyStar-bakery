"use client";

type QuantitySelectorProps = {
  quantity: number;
  onChange: (nextQuantity: number) => void;
  min?: number;
  max?: number;
};

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center rounded-2xl border border-[hsl(var(--foreground)/0.25)] bg-[hsl(var(--secondary))] shadow-sm">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        className="h-10 w-10 rounded-l-2xl text-lg text-[hsl(var(--foreground))] transition hover:bg-[hsl(var(--secondary))]"
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className="min-w-10 px-3 text-center text-sm font-semibold text-[hsl(var(--foreground))]">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        className="h-10 w-10 rounded-r-2xl text-lg text-[hsl(var(--foreground))] transition hover:bg-[hsl(var(--secondary))]"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
