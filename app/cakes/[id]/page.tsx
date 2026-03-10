"use client";

import { useParams } from "next/navigation";

import { CakeDetailsView } from "@/components/cakes/CakeDetailsView";
import { useCakes } from "@/hooks/use-cakes";

export default function CakeDetailsPage() {
  const params = useParams<{ id: string }>();
  const { cakes, loading } = useCakes();
  const id = params?.id;
  const cake = cakes.find((item) => item.id === id);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center md:px-8">
        <p className="text-sm text-[hsl(var(--foreground)/0.8)]">Loading cake...</p>
      </div>
    );
  }

  if (!cake) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center md:px-8">
        <h1 className="font-serif text-3xl text-[hsl(var(--foreground))]">
          Cake not found
        </h1>
      </div>
    );
  }

  return <CakeDetailsView cake={cake} />;
}
