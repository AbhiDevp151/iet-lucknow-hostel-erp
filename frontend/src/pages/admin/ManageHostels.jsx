import { useEffect, useState } from "react";
import { Building2, Plus, MapPin } from "lucide-react";
import { hostelApi } from "../../api/hostelApi";
import Loader from "../../components/common/Loader";

const ManageHostels = () => {
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    capacity: "",
    coverImage: "",
    about: "",
    lat: "",
    lng: "",
    radiusMeters: "150",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchHostels = async () => {
    try {
      const res = await hostelApi.getAllHostels();
      if (res.data.success) setHostels(res.data.data || []);
    } catch (error) {
      console.error("Failed to fetch hostels:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHostels();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const payload = {
        name: form.name,
        slug: form.slug.toLowerCase().trim(),
        capacity: Number(form.capacity) || undefined,
        coverImage: form.coverImage,
        about: form.about,
        geoBounds:
          form.lat && form.lng
            ? {
                lat: Number(form.lat),
                lng: Number(form.lng),
                radiusMeters: Number(form.radiusMeters) || 150,
              }
            : undefined,
      };
      const res = await hostelApi.createHostel(payload);
      if (res.data.success) {
        setMsg("Hostel added successfully.");
        setForm({
          name: "",
          slug: "",
          capacity: "",
          coverImage: "",
          about: "",
          lat: "",
          lng: "",
          radiusMeters: "150",
        });
        fetchHostels();
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to create hostel.");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <form
        onSubmit={handleCreate}
        className="luxury-card space-y-4 rounded-3xl p-6 lg:col-span-2"
      >
        <h2 className="font-luxury flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          <Building2 className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          Add New Hostel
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
        <input
          type="text"
          required
          placeholder="Hostel Name (e.g., Gargi Hostel)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Slug (e.g., gargi)"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
          <input
            type="number"
            placeholder="Capacity"
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
        </div>
        <input
          type="url"
          placeholder="Cover Image URL"
          value={form.coverImage}
          onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <textarea
          rows={3}
          placeholder="About this residence..."
          value={form.about}
          onChange={(e) => setForm({ ...form, about: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <div className="grid grid-cols-3 gap-2">
          <input
            type="text"
            placeholder="GPS Lat"
            value={form.lat}
            onChange={(e) => setForm({ ...form, lat: e.target.value })}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2 text-xs dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
          <input
            type="text"
            placeholder="GPS Lng"
            value={form.lng}
            onChange={(e) => setForm({ ...form, lng: e.target.value })}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2 text-xs dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
          <input
            type="number"
            placeholder="Radius (m)"
            value={form.radiusMeters}
            onChange={(e) => setForm({ ...form, radiusMeters: e.target.value })}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2 text-xs dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
        </div>
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#a17b24] dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Create Hostel
        </button>
      </form>

      <div className="luxury-card rounded-3xl p-6 lg:col-span-3">
        <h3 className="font-luxury mb-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
          Registered Hostels
        </h3>
        {loading ? (
          <Loader text="Loading Hostels..." />
        ) : hostels.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No hostels found.
          </p>
        ) : (
          <div className="space-y-3">
            {hostels.map((h) => (
              <div
                key={h._id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-slate-900/40"
              >
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                    {h.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Slug: {h.slug} • Capacity: {h.capacity || "N/A"}
                  </p>
                </div>
                {h.geoBounds?.lat && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#c9a24b]/30 bg-[#c9a24b]/10 px-3 py-1 text-[10px] font-semibold text-[#9c7822] dark:text-[#e3c375]">
                    <MapPin className="h-3 w-3" /> Geo-Fence Active
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageHostels;
