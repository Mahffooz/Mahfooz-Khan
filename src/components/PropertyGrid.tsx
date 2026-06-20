import { Property } from "../types.ts";
import PropertyCard from "./PropertyCard.tsx";
import React, { useMemo } from "react";

interface PropertyGridProps {
  properties: Property[];
  loading: boolean;
}

export default function PropertyGrid({ properties, loading }: PropertyGridProps) {
  const skeletons = useMemo(() => Array(6).fill(0), []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skeletons.map((_, i) => (
          <div key={i} className="bg-slate-900/50 rounded-2xl h-[400px] animate-pulse border border-white/5"></div>
        ))}
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-dashed border-white/10">
        <h3 className="text-xl font-display text-white mb-2">No properties matched your criteria</h3>
        <p className="text-slate-400">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {properties.map((property, index) => (
        <PropertyCard key={property.id} property={property} index={index} />
      ))}
    </div>
  );
}
