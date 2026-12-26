import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

// Public pages (Home, About, HostelDetail, Notices) ke liye common wrapper
const PublicLayout = () => {
  return (
    <div className="luxury-bg-mesh flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
