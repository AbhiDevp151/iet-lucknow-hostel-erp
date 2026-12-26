import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

// Warden, Chief Warden, ya Leadership profile dikhane ka card
const AuthorityCard = ({ person, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="luxury-card flex flex-col items-center rounded-3xl p-6 text-center transition hover:border-[#c9a24b]/50"
    >
      {/* Avatar / Photo */}
      <div className="mb-4 h-24 w-24 overflow-hidden rounded-full border-2 border-[#c9a24b]/50 bg-[#c9a24b]/10 p-1">
        {person.photoUrl ? (
          <img
            src={person.photoUrl}
            alt={person.name}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-200 font-luxury text-2xl font-semibold text-[#b88e2f] dark:bg-slate-800 dark:text-[#d4af37]">
            {person.name?.charAt(0) || "A"}
          </div>
        )}
      </div>

      <h4 className="font-luxury text-xl font-semibold text-slate-900 dark:text-slate-100">
        {person.name}
      </h4>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#b88e2f] dark:text-[#d4af37]">
        {person.designation || "Hostel Administration"}
      </p>

      {(person.email || person.phone) && (
        <div className="mt-4 flex flex-col gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          {person.email && (
            <span className="inline-flex items-center justify-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#b88e2f] dark:text-[#d4af37]" />
              {person.email}
            </span>
          )}
          {person.phone && (
            <span className="inline-flex items-center justify-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#b88e2f] dark:text-[#d4af37]" />
              {person.phone}
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default AuthorityCard;
