import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Megaphone, Calendar } from "lucide-react";
import { hostelApi } from "../../api/hostelApi";
import Loader from "../../components/common/Loader";

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNotices = async () => {
      try {
        const res = await hostelApi.getNotices();
        if (res.data.success) setNotices(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch notices:", err);
      } finally {
        setLoading(false);
      }
    };
    loadNotices();
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
          Official Board
        </p>
        <h1 className="font-luxury mt-2 text-4xl font-bold text-slate-900 dark:text-slate-100">
          Hostel Notices & Circulars
        </h1>
      </div>

      {loading ? (
        <Loader text="Loading Circulars..." />
      ) : notices.length === 0 ? (
        <div className="luxury-card rounded-3xl p-10 text-center text-sm text-slate-500">
          No notices have been posted yet.
        </div>
      ) : (
        <div className="space-y-4">
          {notices.map((notice, i) => (
            <motion.div
              key={notice._id || i}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="luxury-card rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c9a24b]/30 bg-[#c9a24b]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#9c7822] dark:text-[#e3c375]">
                  <Megaphone className="h-3 w-3" />
                  {notice.hostelId?.name || "All Hostels"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  {notice.createdAt
                    ? new Date(notice.createdAt).toLocaleDateString()
                    : "Recent"}
                </span>
              </div>
              <h3 className="font-luxury mt-3 text-xl font-semibold text-slate-900 dark:text-slate-100">
                {notice.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {notice.message || notice.content}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notices;
