import { motion } from "motion/react";
import { Search, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/src/assets/images/modern_luxury_villa_1781933575075.jpg" 
          alt="Luxury Villa" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Elevated Living <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Redefined.</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Discover the world's most prestigious properties, curated for those who demand excellence and unparalleled design.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-3xl mx-auto p-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
            <div className="flex-1 w-full flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-white/10">
              <MapPin className="w-5 h-5 text-indigo-400 mr-3" />
              <input 
                type="text" 
                placeholder="Search by city, neighborhood, or ZIP"
                className="bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 w-full"
              />
            </div>
            <button className="w-full md:w-auto flex items-center justify-center px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all group">
              <Search className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Explore Listings
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
