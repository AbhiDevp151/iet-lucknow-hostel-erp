import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  MapPin,
  Sparkles,
  Building2,
} from "lucide-react";
import { hostelApi } from "../../api/hostelApi";
import HostelCard from "../../components/public/HostelCard";
import Loader from "../../components/common/Loader";

const Home = () => {
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Public hostels list backend se fetch kar rahe hain
    const loadHostels = async () => {
      try {
        const res = await hostelApi.getAllHostels();
        if (res.data.success) setHostels(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch hostels:", err);
      } finally {
        setLoading(false);
      }
    };
    loadHostels();
  }, []);

  const features = [
    {
      icon: MapPin,
      title: "Geo-Fenced Attendance",
      desc: "Time-locked daily check-ins verified directly within campus hostel boundaries.",
    },
    {
      icon: ShieldCheck,
      title: "Digital Gate Passes",
      desc: "Instant night-out approvals, parent email alerts, and guard verification IDs.",
    },
    {
      icon: Sparkles,
      title: "Seamless Campus Living",
      desc: "Unified portal for fee receipts, weekly mess menus, feedback, and complaints.",
    },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* === HERO SECTION === */}
      <section className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#c9a24b]/35 bg-[#c9a24b]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9c7822] dark:text-[#e3c375]"
          >
            <Building2 className="h-3.5 w-3.5" />
            IET Lucknow • Residence Management
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-luxury mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-100 sm:text-6xl"
          >
            Refined Campus Living,{" "}
            <span className="text-[#b88e2f] italic dark:text-[#d4af37]">
              Effortlessly Managed.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            A unified digital residence portal connecting students, wardens,
            staff, and administration across Gargi, Apala, and all campus
            hostels.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#b88e2f] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-xl shadow-[#b88e2f]/25 transition hover:bg-[#a17b24] dark:bg-[#d4af37] dark:text-[#090d16] dark:hover:bg-[#e3c375]"
            >
              Student Registration
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="rounded-2xl border border-slate-900/15 bg-white/70 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-slate-800 backdrop-blur-md transition hover:border-[#c9a24b] dark:border-[#d4af37]/30 dark:bg-slate-900/50 dark:text-slate-200"
            >
              Portal Sign In
            </Link>
          </motion.div>
        </div>
      </section>

      {/* === FEATURES GRID === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.1 }}
                className="luxury-card rounded-3xl p-7"
              >
                <div className="mb-4 inline-flex rounded-2xl border border-[#c9a24b]/30 bg-[#c9a24b]/10 p-3 text-[#b88e2f] dark:text-[#d4af37]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-luxury text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* === HOSTELS SHOWCASE === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
              Campus Residences
            </p>
            <h2 className="font-luxury mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">
              Explore Our Hostels
            </h2>
          </div>
          <Link
            to="/notices"
            className="text-xs font-semibold uppercase tracking-widest text-[#b88e2f] hover:underline dark:text-[#d4af37]"
          >
            View Latest Notices →
          </Link>
        </div>

        {loading ? (
          <Loader text="Loading Residences..." />
        ) : hostels.length === 0 ? (
          <div className="luxury-card rounded-3xl p-10 text-center text-sm text-slate-500">
            No hostels have been published yet.
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {hostels.map((hostel, index) => (
              <HostelCard key={hostel._id} hostel={hostel} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
