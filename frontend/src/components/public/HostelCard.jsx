import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Users } from "lucide-react";

// Public Home page par Gargi / Apala jaise hostels dikhane ka luxury card
const HostelCard = ({ hostel, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="luxury-card group overflow-hidden rounded-3xl shadow-xl shadow-slate-900/5 transition-all dark:shadow-black/40"
    >
      {/* Cover Image with subtle zoom on hover */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
        {hostel.coverImage ? (
          <img
            src={hostel.coverImage}
            alt={hostel.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#c9a24b]/20 to-slate-900/40">
            <span className="font-luxury text-3xl text-[#b88e2f] dark:text-[#d4af37]">
              {hostel.name?.charAt(0) || "H"}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute bottom-4 left-4 rounded-full border border-[#d4af37]/40 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e3c375] backdrop-blur-md">
          {hostel.slug || "Residence"}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-luxury text-2xl font-semibold text-slate-900 dark:text-slate-100">
          {hostel.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {hostel.about ||
            "A serene, secure, and well-managed campus residence designed for academic focus and community living."}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-900/10 pt-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#b88e2f] dark:text-[#d4af37]" />
              IET Campus
            </span>
            {hostel.capacity && (
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-[#b88e2f] dark:text-[#d4af37]" />
                {hostel.capacity} Beds
              </span>
            )}
          </div>

          <Link
            to={`/hostels/${hostel.slug}`}
            className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#b88e2f] transition group-hover:translate-x-0.5 dark:text-[#d4af37]"
          >
            Explore
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default HostelCard;
