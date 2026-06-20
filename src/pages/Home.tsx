import React, { useEffect, useState } from "react";
import Hero from "../components/Hero.tsx";
import PropertyGrid from "../components/PropertyGrid.tsx";
import { Property } from "../types.ts";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/properties")
      .then(res => res.json())
      .then(data => {
        setProperties(data.slice(0, 3)); // Only show top 3 on home
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-24 pb-20">
      <Hero />

      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="font-display text-4xl font-bold text-white mb-4"
            >
              Featured Collections
            </motion.h2>
            <p className="text-slate-400 text-lg max-w-xl">
              An exclusive selection of our most exceptional listings, hand-picked for their unique architecture and premium locations.
            </p>
          </div>
          <Link 
            to="/properties" 
            className="flex items-center text-indigo-400 font-bold hover:text-indigo-300 transition-colors group"
          >
            View All Properties
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <PropertyGrid properties={properties} loading={loading} />
      </section>

      {/* Philosophy Section */}
      <section className="bg-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="font-display text-4xl font-bold text-white mb-8">The Luxe Standard</h2>
            <div className="space-y-8">
              {[
                { title: "Curated Excellence", desc: "Every property in our portfolio undergoes a rigorous 50-point quality assessment." },
                { title: "Global Reach", desc: "Access an international network of ultra-luxury estates and off-market opportunities." },
                { title: "Personalized Strategy", desc: "Bespoke concierge services tailored to the unique lifestyle needs of our clients." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center font-display text-indigo-400 font-bold">
                    0{i+1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -inset-4 bg-indigo-600/20 blur-3xl rounded-full"></div>
            <img 
              src="/src/assets/images/city_penthouse_interior_1781933591038.jpg" 
              alt="Interior" 
              className="relative rounded-3xl border border-white/10 shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="p-12 md:p-20 bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[3rem] border border-white/10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="relative z-10"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Ready to find your masterpiece?</h2>
            <p className="text-indigo-200 text-lg mb-10 max-w-2xl mx-auto">
              Our expert advisors are ready to guide you through your next acquisition with discretion and unparalleled market expertise.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-10 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-indigo-50 transition-colors shadow-xl">
                Contact an Agent
              </button>
              <Link to="/properties" className="px-10 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-colors border border-white/10">
                Browse Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
