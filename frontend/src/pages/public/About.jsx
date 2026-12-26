import { motion } from "framer-motion";
import { Shield, Clock, Award } from "lucide-react";

const About = () => {
  const pillars = [
    {
      icon: Shield,
      title: "Safety & Accountability",
      text: "Every leave, night-out, and gate pass is tracked with transparent approval logs and parent notifications.",
    },
    {
      icon: Clock,
      title: "Real-Time Operations",
      text: "Wardens monitor live attendance, fee verifications, and maintenance complaints from a single command center.",
    },
    {
      icon: Award,
      title: "Student-First Design",
      text: "Built to eliminate paperwork so students can focus on academics, community, and well-being.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
          About The Portal
        </p>
        <h1 className="font-luxury mt-3 text-4xl font-bold text-slate-900 dark:text-slate-100 sm:text-5xl">
          Modernizing Hostel Governance
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
          The IET Residences ERP Portal brings together students, hostel
          wardens, matrons, and campus staff inside one secure, role-scoped
          platform engineered for transparency and speed.
        </p>
      </motion.div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="luxury-card rounded-3xl p-7"
            >
              <div className="mb-4 inline-flex rounded-xl border border-[#c9a24b]/30 bg-[#c9a24b]/10 p-2.5 text-[#b88e2f] dark:text-[#d4af37]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-luxury text-xl font-semibold text-slate-900 dark:text-slate-100">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {p.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default About;
