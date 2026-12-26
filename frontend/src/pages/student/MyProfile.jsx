import { User, Mail, Building2, Home, Hash } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const MyProfile = () => {
  const { user } = useAuth();

  const fields = [
    { label: "Full Name", value: user?.fullName, icon: User },
    { label: "Email Address", value: user?.email, icon: Mail },
    {
      label: "Hostel",
      value: user?.hostelId?.name || "Assigned Hostel",
      icon: Building2,
    },
    {
      label: "Room Number",
      value: user?.studentDetails?.roomNumber || "N/A",
      icon: Home,
    },
    {
      label: "Roll Number",
      value: user?.studentDetails?.rollNumber || "N/A",
      icon: Hash,
    },
  ];

  return (
    <div className="luxury-card mx-auto max-w-2xl rounded-3xl p-8">
      <div className="flex flex-col items-center border-b border-slate-900/10 pb-6 text-center dark:border-white/10">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#c9a24b]/50 bg-[#c9a24b]/10 font-luxury text-3xl font-bold text-[#b88e2f] dark:text-[#d4af37]">
          {user?.fullName?.charAt(0)?.toUpperCase() || "S"}
        </div>
        <h2 className="font-luxury mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100">
          {user?.fullName}
        </h2>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#b88e2f] dark:text-[#d4af37]">
          {user?.studentDetails?.course || "Resident Student"}
        </p>
      </div>

      <div className="mt-6 space-y-4">
        {fields.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.label}
              className="flex items-center justify-between rounded-2xl border border-slate-900/10 bg-white/40 px-4 py-3.5 dark:border-white/10 dark:bg-slate-900/40"
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Icon className="h-4 w-4 text-[#b88e2f] dark:text-[#d4af37]" />
                {f.label}
              </span>
              <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {f.value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyProfile;
