import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CakeDetailsView } from "@/components/cakes/CakeDetailsView";
import { cakes } from "@/data/cakes";

type CakeDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return cakes.map((cake) => ({ id: cake.id }));
}

export async function generateMetadata({
  params,
}: CakeDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const cake = cakes.find((item) => item.id === id);
  if (!cake) {
    return { title: "Cake Not Found" };
  }

  return {
    title: `${cake.name} in Nairobi`,
    description: `${cake.description} Order ${cake.name} with delivery across Nairobi.`,
  };
}

export default async function CakeDetailsPage({
  params,
}: CakeDetailsPageProps) {
  const { id } = await params;
  const cake = cakes.find((item) => item.id === id);

  if (!cake) {
    notFound();
  }

  return <CakeDetailsView cake={cake} />;
}
