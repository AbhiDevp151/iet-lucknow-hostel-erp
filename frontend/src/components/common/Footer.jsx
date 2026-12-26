import { Link } from "react-router-dom";
import { Building2, MapPin, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-900/10 bg-white/70 transition-colors dark:border-[#d4af37]/15 dark:bg-[#070a12]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Top Multi-Column Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Short About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 text-[#b88e2f] dark:text-[#d4af37]">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="font-luxury text-lg font-semibold leading-none text-slate-900 dark:text-slate-100">
                  IET Residences
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#b88e2f] dark:text-[#d4af37]">
                  Hostel ERP Portal
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Official digital residence management portal for students,
              wardens, and campus staff at IET Lucknow.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b88e2f] dark:text-[#d4af37]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  to="/"
                  className="transition hover:text-[#b88e2f] dark:hover:text-[#d4af37]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="transition hover:text-[#b88e2f] dark:hover:text-[#d4af37]"
                >
                  About Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/notices"
                  className="transition hover:text-[#b88e2f] dark:hover:text-[#d4af37]"
                >
                  Official Notices
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Portals */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b88e2f] dark:text-[#d4af37]">
              Portals
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  to="/login"
                  className="transition hover:text-[#b88e2f] dark:hover:text-[#d4af37]"
                >
                  Student &amp; Staff Sign In
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="transition hover:text-[#b88e2f] dark:hover:text-[#d4af37]"
                >
                  New Student Registration
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/login"
                  className="transition hover:text-[#b88e2f] dark:hover:text-[#d4af37]"
                >
                  Chief Warden Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b88e2f] dark:text-[#d4af37]">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-xs text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b88e2f] dark:text-[#d4af37]" />
                <span>Sitapur Road, Lucknow, Uttar Pradesh 226021</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#b88e2f] dark:text-[#d4af37]" />
                <span>hostel.admin@ietlucknow.ac.in</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#b88e2f] dark:text-[#d4af37]" />
                <span>+91 522 236 1631</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-900/10 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} IET Lucknow Hostel Administration. All
            rights reserved.
          </p>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#b88e2f]/80 dark:text-[#d4af37]/70">
            Luxury Campus ERP
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
