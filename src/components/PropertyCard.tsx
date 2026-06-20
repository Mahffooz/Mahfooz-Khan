import { Property } from "../types.ts";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

interface PropertyCardProps {
  property: Property;
  index: number;
  key?: any;
}

export default function PropertyCard({ property, index }: PropertyCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(Number(property.price));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group bg-slate-900/50 border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all hover:shadow-2xl hover:shadow-indigo-500/10"
    >
      <Link to={`/properties/${property.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/10 uppercase tracking-widest">
            For {property.type}
          </span>
          <span className="px-3 py-1 bg-indigo-600 rounded-full text-xs font-bold text-white border border-indigo-400/50 uppercase tracking-widest">
            {property.propertyType}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
      </Link>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-display text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
            {property.title}
          </h3>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-violet-400">
            {formattedPrice}{property.type === 'rent' && '/mo'}
          </span>
        </div>

        <div className="flex items-center text-slate-400 text-sm mb-6">
          <MapPin className="w-4 h-4 mr-1 text-indigo-400/50" />
          {property.address}, {property.city}
        </div>

        <div className="grid grid-cols-3 gap-4 py-4 border-t border-white/5">
          <div className="flex flex-col items-center">
            <div className="flex items-center text-white mb-1">
              <Bed className="w-4 h-4 mr-1.5 text-indigo-400" />
              <span className="font-bold">{property.bedrooms}</span>
            </div>
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Beds</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center text-white mb-1">
              <Bath className="w-4 h-4 mr-1.5 text-indigo-400" />
              <span className="font-bold">{property.bathrooms}</span>
            </div>
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Baths</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center text-white mb-1">
              <Square className="w-4 h-4 mr-1.5 text-indigo-400" />
              <span className="font-bold">{property.squareFeet.toLocaleString()}</span>
            </div>
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Sq Ft</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
