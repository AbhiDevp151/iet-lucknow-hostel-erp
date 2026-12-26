import { useEffect, useState } from "react";
import { ShieldCheck, Plus } from "lucide-react";
import { hostelApi } from "../../api/hostelApi";
import AuthorityCard from "../../components/public/AuthorityCard";
import Loader from "../../components/common/Loader";

const ManageLeadership = () => {
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedHostelId, setSelectedHostelId] = useState("");
  const [person, setPerson] = useState({
    name: "",
    designation: "",
    email: "",
    phone: "",
    photoUrl: "",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchHostels = async () => {
    try {
      const res = await hostelApi.getAllHostels();
      if (res.data.success) {
        const list = res.data.data || [];
        setHostels(list);
        if (list.length > 0 && !selectedHostelId)
          setSelectedHostelId(list[0]._id);
      }
    } catch (error) {
      console.error("Failed to fetch hostels:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHostels();
  }, []);

  const currentHostel = hostels.find((h) => h._id === selectedHostelId);

  const handleAddLeader = async (e) => {
    e.preventDefault();
    if (!currentHostel) return;
    setMsg("");
    setErr("");
    try {
      const updatedLeadership = [...(currentHostel.leadership || []), person];
      const res = await hostelApi.updateHostel(currentHostel._id, {
        leadership: updatedLeadership,
      });
      if (res.data.success) {
        setMsg("Leadership profile added successfully.");
        setPerson({
          name: "",
          designation: "",
          email: "",
          phone: "",
          photoUrl: "",
        });
        fetchHostels();
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to update leadership.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-5">
        <form
          onSubmit={handleAddLeader}
          className="luxury-card space-y-4 rounded-3xl p-6 lg:col-span-2"
        >
          <h2 className="font-luxury flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
            <ShieldCheck className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
            Add Authority Profile
          </h2>
          {msg && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
              {msg}
            </div>
          )}
          {err && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
              {err}
            </div>
          )}
          <select
            value={selectedHostelId}
            onChange={(e) => setSelectedHostelId(e.target.value)}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          >
            {hostels.map((h) => (
              <option key={h._id} value={h._id}>
                {h.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            required
            placeholder="Full Name"
            value={person.name}
            onChange={(e) => setPerson({ ...person, name: e.target.value })}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
          <input
            type="text"
            required
            placeholder="Designation (e.g., Warden)"
            value={person.designation}
            onChange={(e) =>
              setPerson({ ...person, designation: e.target.value })
            }
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
          <input
            type="email"
            placeholder="Official Email"
            value={person.email}
            onChange={(e) => setPerson({ ...person, email: e.target.value })}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
          <input
            type="url"
            placeholder="Photo URL (optional)"
            value={person.photoUrl}
            onChange={(e) => setPerson({ ...person, photoUrl: e.target.value })}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#a17b24] dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Save Profile
          </button>
        </form>

        <div className="luxury-card rounded-3xl p-6 lg:col-span-3">
          <h3 className="font-luxury mb-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
            {currentHostel?.name || "Hostel"} Leadership
          </h3>
          {loading ? (
            <Loader text="Loading Leadership..." />
          ) : !currentHostel?.leadership?.length ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No leadership profiles added yet.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {currentHostel.leadership.map((l, i) => (
                <AuthorityCard key={i} person={l} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageLeadership;
