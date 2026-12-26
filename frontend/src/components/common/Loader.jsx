import { motion } from "framer-motion";

// Reusable animated loader — fullScreen ya inline dono mode mein chalega
const Loader = ({ fullScreen = false, text = "Loading..." }) => {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* Rotating luxury gold ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
        className="h-11 w-11 rounded-full border-2 border-[#c9a24b]/25 border-t-[#c9a24b]"
      />
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
        {text}
      </p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#faf9f6]/90 dark:bg-[#090d16]/90 backdrop-blur-md">
        {content}
      </div>
    );
  }

  return <div className="flex w-full justify-center py-12">{content}</div>;
};

export default Loader;
