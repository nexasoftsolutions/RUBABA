import { useRouteId } from "../hooks/useRouteId";
import { Link } from "react-router";

const Footer = () => {

  const routeId = useRouteId();

  return (
    <>
      <footer className="bg-gradient-to-r from-[#062B20] via-[#0D3D25] to-[#1B5E20] border-t border-white/10 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col gap-3">
              <Link to="/" className="flex items-center gap-2.5 self-start">
                <span className="w-8 h-8 rounded-md overflow-hidden shrink-0">
                  <img src="/public/logo.jpeg" alt="RUBABA Logo" className="w-full h-full object-contain" />
                </span>
                <span className="font-headline text-base font-bold text-white">
                  RUBABA
                </span>
              </Link>
              <p className="font-body text-sm text-white/70 text-pretty max-w-xs">
                Transparent neighbourhood tree plantation across local Union
                Councils.
              </p>
            </div>

            <nav aria-label="Explore all routes" className="flex flex-col gap-3">
              <h2 className="font-label text-xs font-bold text-white/50 uppercase tracking-wider">
                Explore
              </h2>
              <ul className="flex flex-col gap-2">
                {[
                  { label: 'Homepage',         to: '/' },
                  { label: 'Donate a Tree',    to: `/donate-tree/${routeId}` },
                  { label: 'My Planted Trees', to: `/dashboard/${routeId}` },
                  { label: 'Log In',           to: `/auth/login/${routeId}` },
                  { label: 'Sign Up',          to: `/auth/signup/${routeId}` },
                ].map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="font-body text-sm text-white/70 hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal and policies" className="flex flex-col gap-3">
              <h2 className="font-label text-xs font-bold text-white/50 uppercase tracking-wider">
                Policies
              </h2>
              <ul className="flex flex-col gap-2">
                {[
                  { label: 'Terms & Conditions',     to: '/terms' },
                  { label: 'Privacy Policy',         to: '/privacy' },
                  { label: 'Refund & Return Policy', to: '/refund-policy' },
                ].map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="font-body text-sm text-white/70 hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-2.5">
              <h2 className="font-label text-xs font-bold text-white/50 uppercase tracking-wider">
                Contact Us
              </h2>
              <a href="mailto:hello@sabzcivic.org" className="font-body text-sm text-white/70 hover:text-white break-all transition-colors">
                hello@sabzcivic.org
              </a>
              <a href="tel:+923004829104" className="font-body text-sm text-white/70 hover:text-white tabular-nums transition-colors">
                +92 300 4829104
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-start">
            <p className="font-label text-xs font-medium text-white/50">
              © 2026 RUBABA. All rights reserved.
            </p>
            <p className="font-label text-xs font-semibold text-white/70">
              Designed and developed by Nexasoft Solutions
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
