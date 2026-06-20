import React, { useEffect, useState } from "react";
import { Property } from "../types.ts";
import PropertyGrid from "../components/PropertyGrid.tsx";
import { Filter, Search } from "lucide-react";
import { motion } from "motion/react";

export default function Properties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    type: '',
    propertyType: '',
    city: ''
  });

  useEffect(() => {
    const params = new URLSearchParams(filter);
    fetch(`/api/properties?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        setProperties(data);
        setLoading(false);
      });
  }, [filter]);

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4">
      <div className="mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-5xl font-bold text-white mb-6"
        >
          Curated <span className="text-indigo-500">Collection</span>
        </motion.h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          Browse our worldwide portfolio of extraordinary residences. Filter by property type, location, and listing status to find your next home.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 p-4 bg-white/5 rounded-2xl border border-white/10">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 ml-1">Looking For</label>
          <select 
            className="bg-slate-900 text-white rounded-xl p-3 border border-white/5 outline-none focus:border-indigo-500 transition-colors"
            value={filter.type}
            onChange={(e) => setFilter({...filter, type: e.target.value})}
          >
            <option value="">Any Listing Type</option>
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 ml-1">Property Type</label>
          <select 
            className="bg-slate-900 text-white rounded-xl p-3 border border-white/5 outline-none focus:border-indigo-500 transition-colors"
            value={filter.propertyType}
            onChange={(e) => setFilter({...filter, propertyType: e.target.value})}
          >
            <option value="">Any Type</option>
            <option value="house">House</option>
            <option value="apartment">Apartment</option>
            <option value="penthouse">Penthouse</option>
            <option value="villa">Villa</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 ml-1">Location</label>
          <select 
            className="bg-slate-900 text-white rounded-xl p-3 border border-white/5 outline-none focus:border-indigo-500 transition-colors"
            value={filter.city}
            onChange={(e) => setFilter({...filter, city: e.target.value})}
          >
            <option value="">Global Coverage</option>
            <option value="Malibu">Malibu</option>
            <option value="Singapore">Singapore</option>
            <option value="London">London</option>
          </select>
        </div>
        <div className="flex items-end">
          <button className="w-full h-[50px] bg-white text-slate-900 font-bold rounded-xl hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2">
            <Filter className="w-4 h-4" />
            Clear Filters
          </button>
        </div>
      </div>

      <PropertyGrid properties={properties} loading={loading} />
    </div>
  );
}
