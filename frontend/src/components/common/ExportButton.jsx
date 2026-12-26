import { useState } from "react";
import { Download } from "lucide-react";
import axiosClient from "../../api/axiosClient";

// Ek click mein CSV ya PDF report download karne ka reusable button
const ExportButton = ({
  endpoint,
  filename = "hostel-report.csv",
  label = "Export CSV",
}) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // Backend se file blob ke roop mein fetch karo
      const res = await axiosClient.get(endpoint, { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export failed:", err);
      alert("Unable to export report right now. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={downloading}
      className="inline-flex items-center gap-2 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#9c7822] transition hover:bg-[#c9a24b] hover:text-white disabled:opacity-50 dark:text-[#e3c375] dark:hover:text-[#090d16] cursor-pointer"
    >
      <Download className="h-3.5 w-3.5" />
      {downloading ? "Exporting..." : label}
    </button>
  );
};

export default ExportButton;
