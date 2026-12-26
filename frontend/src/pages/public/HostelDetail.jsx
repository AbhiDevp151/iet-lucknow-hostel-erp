import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Users } from "lucide-react";
import { hostelApi } from "../../api/hostelApi";
import AuthorityCard from "../../components/public/AuthorityCard";
import Loader from "../../components/common/Loader";

const HostelDetail = () => {
  const { slug } = useParams();
  const [hostel, setHostel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDetail = async () => {
      try {
        const res = await hostelApi.getHostelBySlug(slug);
        if (res.data.success) setHostel(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Residence not found.");
      } finally {
        setLoading(false);
      }
    };
    loadDetail();
  }, [slug]);

  if (loading) return <Loader text="Loading Residence Profile..." />;

  if (error || !hostel) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="font-luxury text-2xl text-slate-900 dark:text-slate-100">
          {error || "Residence not found"}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#b88e2f] dark:text-[#d4af37]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-600 hover:text-[#b88e2f] dark:text-slate-400 dark:hover:text-[#d4af37]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to All Residences
      </Link>

      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="luxury-card overflow-hidden rounded-3xl"
      >
        <div className="relative h-64 w-full bg-slate-200 dark:bg-slate-800 sm:h-80">
          {hostel.coverImage && (
            <img
              src={hostel.coverImage}
              alt={hostel.name}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="rounded-full border border-[#d4af37]/40 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e3c375] backdrop-blur-md">
              {hostel.slug}
            </span>
            <h1 className="font-luxury mt-3 text-3xl font-bold text-white sm:text-5xl">
              {hostel.name}
            </h1>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-6 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#b88e2f] dark:text-[#d4af37]" />
              IET Lucknow Campus
            </span>
            {hostel.capacity && (
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#b88e2f] dark:text-[#d4af37]" />
                Capacity: {hostel.capacity} Residents
              </span>
            )}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {hostel.about ||
              "Dedicated residence offering structured academic discipline, round-the-clock security, hygienic dining, and digital resident support."}
          </p>
        </div>
      </motion.div>

      {/* Leadership Section */}
      {hostel.leadership?.length > 0 && (
        <section>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
            Administration
          </p>
          <h2 className="font-luxury mt-1 text-3xl font-bold text-slate-900 dark:text-slate-100">
            Hostel Leadership
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hostel.leadership.map((person, i) => (
              <AuthorityCard key={i} person={person} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HostelDetail;
