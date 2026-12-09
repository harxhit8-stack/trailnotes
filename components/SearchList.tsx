"use client";
import { useState } from "react";
import TrailCard from "@/components/TrailCard";
import { Trail } from "@/lib/trails";

export default function SearchList({ trails }: { trails: Trail[] }) {
  const [query, setQuery] = useState("");

  // TODO (Task 2): keep only the trails whose name includes the typed text (ignore upper and lower case).
  const visible = trails.filter((t) => t.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <input
        className="search"
        placeholder="Search by trail name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {/* TODO (Task 2): connect the input to the query state, and show No trails found when nothing matches. */}
      {visible.length === 0 && (
        <p>No trails found.</p>
      )}
      <div className="grid">
        {visible.map((t) => (
          <TrailCard key={t.slug} trail={t} />
        ))}
      </div>
    </div>
  );
}
