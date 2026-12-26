import { useEffect, useState } from "react";
import { Users, Search } from "lucide-react";
import axiosClient from "../../api/axiosClient";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const res = await axiosClient.get("/users/students");
        if (res.data.success) setStudents(res.data.data || []);
      } catch (err) {
        console.error("Failed to load students:", err);
      } finally {
        setLoading(false);
      }
    };
    loadStudents();
  }, []);

  const filtered = students.filter(
    (s) =>
      s.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      s.email?.toLowerCase().includes(search.toLowerCase()) ||
      s.studentDetails?.roomNumber
        ?.toLowerCase()
        .includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-luxury flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          <Users className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          Resident Directory
        </h2>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search name, email, or room..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 py-2 pl-10 pr-4 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
        </div>
      </div>

      {loading ? (
        <Loader text="Loading Residents..." />
      ) : filtered.length === 0 ? (
        <div className="luxury-card rounded-3xl p-10 text-center text-sm text-slate-500">
          No residents found.
        </div>
      ) : (
        <div className="luxury-card overflow-x-auto rounded-3xl">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-900/10 text-[11px] uppercase tracking-wider text-slate-500 dark:border-white/10 dark:text-slate-400">
              <tr>
                <th className="px-5 py-4">Name</th>
                <th className="px-5 py-4">Room</th>
                <th className="px-5 py-4">Roll No.</th>
                <th className="px-5 py-4">Course</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/5 dark:divide-white/5">
              {filtered.map((s) => (
                <tr
                  key={s._id}
                  className="hover:bg-slate-900/5 dark:hover:bg-white/5"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {s.fullName}
                    </p>
                    <p className="text-xs text-slate-500">{s.email}</p>
                  </td>
                  <td className="px-5 py-4">
                    {s.studentDetails?.roomNumber || "N/A"}
                  </td>
                  <td className="px-5 py-4">
                    {s.studentDetails?.rollNumber || "N/A"}
                  </td>
                  <td className="px-5 py-4">
                    {s.studentDetails?.course || "N/A"}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={s.status || "approved"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageStudents;
