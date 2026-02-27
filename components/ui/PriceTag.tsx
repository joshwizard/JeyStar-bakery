import { formatCurrency } from "@/lib/format";

type PriceTagProps = {
  price: number;
  className?: string;
};

export function PriceTag({ price, className = "" }: PriceTagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-[hsl(var(--secondary))] px-3 py-1 text-sm font-semibold text-[hsl(var(--foreground))] ${className}`}
    >
      {formatCurrency(price)}
    </span>
  );
}
