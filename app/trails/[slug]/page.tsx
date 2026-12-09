import { getTrail, trails } from "@/lib/trails";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";

const MapBox = dynamic(() => import("@/components/MapBox"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

export function generateStaticParams() {
  return trails.map((trail) => ({
    slug: trail.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const trail = getTrail(params.slug);
  if (!trail) {
    notFound();
  }

  return {
    title: trail.name,
    openGraph: {
      title: trail.name,
      description: trail.summary,
    },
  };
}

export default function TrailPage({ params }: { params: { slug: string } }) {
  const trail = getTrail(params.slug);

  if (!trail) {
    notFound();
  }

  return (
    <div>
      <h1>{trail.name}</h1>
      <p className="meta">
        {trail.region} · {trail.difficulty} · {trail.lengthKm} km
      </p>
      <p>{trail.summary}</p>
      <MapBox region={trail.region} />
    </div>
  );
}
