import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, ChevronDown, Home, Building2, Users, Sun, Zap, Battery, Gauge, Shield, Fan, Droplets, ChefHat } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import logoFull from "@/assets/Logo.png";

interface NavChild {
  to: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavLink {
  to: string;
  labelKey: string;
  children?: NavChild[];
}

const navLinks: NavLink[] = [
  { to: "/", labelKey: "nav.home" },
  {
    to: "/solar-solutions",
    labelKey: "nav.solar_solutions",
    children: [
      { to: "/residential-solar", labelKey: "nav.residential", icon: Home },
      { to: "/commercial-solar", labelKey: "nav.commercial", icon: Building2 },
      { to: "/housing-societies", labelKey: "nav.societies", icon: Users },
    ],
  },
  {
    to: "/products",
    labelKey: "nav.products",
    children: [
      { to: "/products/solar-systems", labelKey: "products.solar", icon: Sun },
      { to: "/products/inverters", labelKey: "products.inverters", icon: Zap },
      { to: "/products/batteries", labelKey: "products.batteries", icon: Battery },
      { to: "/products/ups", labelKey: "products.ups", icon: Gauge },
      { to: "/products/stabilizers", labelKey: "products.stabilizers", icon: Shield },
      { to: "/products/fans", labelKey: "products.fans", icon: Fan },
      { to: "/products/water-heaters", labelKey: "products.heaters", icon: Droplets },
      { to: "/products/chimneys", labelKey: "products.chimneys", icon: ChefHat },
      { to: "/products/purifiers", labelKey: "products.purifiers", icon: Droplets },
      { to: "/products/home-protection", labelKey: "products.protection", icon: Shield },
    ],
  },
  { to: "/blog", labelKey: "nav.blog" },
  { to: "/about", labelKey: "nav.about" },
  { to: "/contact", labelKey: "nav.contact" },
];

const solarPaths = ["/solar-solutions", "/residential-solar", "/commercial-solar", "/housing-societies"];
const productPaths = ["/products", "/products/solar-systems", "/products/inverters", "/products/batteries", "/products/ups", "/products/stabilizers", "/products/fans", "/products/water-heaters", "/products/chimneys", "/products/purifiers", "/products/home-protection"];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSubOpen, setMobileSubOpen] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isActive = (link: NavLink) => {
    if (link.labelKey === "nav.solar_solutions") return solarPaths.includes(location.pathname);
    if (link.labelKey === "nav.products") return productPaths.includes(location.pathname);
    return location.pathname === link.to;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/60 backdrop-blur-2xl border-b border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.05)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container-max flex items-center justify-between h-16 md:h-20 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoFull} alt="Prompt Solar" className="h-9 md:h-11 transition-all duration-300" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1" ref={dropdownRef}>
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.to} className="relative">
                <button
                  onClick={() => setOpenDropdown(openDropdown === link.to ? null : link.to)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1 ${
                    isActive(link)
                      ? "bg-foreground text-background"
                      : scrolled
                      ? "text-foreground/70 hover:text-foreground hover:bg-muted"
                      : "text-foreground/70 hover:text-foreground hover:bg-foreground/10"
                  }`}
                >
                  {t(link.labelKey)}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === link.to ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {openDropdown === link.to && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-background/95 backdrop-blur-xl border border-border rounded-2xl shadow-xl overflow-hidden z-50 max-h-[70vh] overflow-y-auto"
                    >
                      <Link
                        to={link.to}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-3 text-sm font-medium text-foreground/70 hover:bg-muted hover:text-foreground border-b border-border transition-colors"
                      >
                        {link.labelKey === "nav.products" ? t("nav.all_products") : t("nav.all_solutions")}
                      </Link>
                      {link.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          onClick={() => setOpenDropdown(null)}
                          className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                            location.pathname === child.to
                              ? "bg-secondary/10 text-secondary"
                              : "text-foreground/70 hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <child.icon className="w-4 h-4" />
                          {t(child.labelKey)}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.to
                    ? "bg-foreground text-background"
                    : scrolled
                    ? "text-foreground/70 hover:text-foreground hover:bg-muted"
                    : "text-foreground/70 hover:text-foreground hover:bg-foreground/10"
                }`}
              >
                {t(link.labelKey)}
              </Link>
            )
          )}
        </div>

        <div className="hidden md:flex items-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 btn-pill text-sm bg-secondary text-secondary-foreground hover:bg-lime-light"
          >
            {t("nav.get_quote")} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-full transition-colors text-foreground"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
          >
            <div className="px-4 py-6 space-y-1 max-h-[80vh] overflow-y-auto">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.to}>
                    <button
                      onClick={() => setMobileSubOpen(mobileSubOpen === link.to ? null : link.to)}
                      className={`w-full flex items-center justify-between py-3 px-4 rounded-xl font-medium text-sm transition-colors ${
                        isActive(link)
                          ? "bg-foreground text-background"
                          : "text-foreground/70 hover:bg-muted"
                      }`}
                    >
                      {t(link.labelKey)}
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileSubOpen === link.to ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {mobileSubOpen === link.to && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden ml-4 mt-1 space-y-1"
                        >
                          <Link
                            to={link.to}
                            onClick={() => { setMobileOpen(false); setMobileSubOpen(null); }}
                            className="block py-2 px-4 rounded-lg text-sm text-foreground/60 hover:bg-muted"
                          >
                            {link.labelKey === "nav.products" ? t("nav.all_products") : t("nav.all_solutions")}
                          </Link>
                          {link.children.map((child) => (
                            <Link
                              key={child.to}
                              to={child.to}
                              onClick={() => { setMobileOpen(false); setMobileSubOpen(null); }}
                              className={`flex items-center gap-3 py-2 px-4 rounded-lg text-sm ${
                                location.pathname === child.to
                                  ? "text-secondary font-semibold"
                                  : "text-foreground/60 hover:bg-muted"
                              }`}
                            >
                              <child.icon className="w-4 h-4" />
                              {t(child.labelKey)}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-3 px-4 rounded-xl font-medium text-sm transition-colors ${
                      location.pathname === link.to
                        ? "bg-foreground text-background"
                        : "text-foreground/70 hover:bg-muted"
                    }`}
                  >
                    {t(link.labelKey)}
                  </Link>
                )
              )}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="block mt-4 text-center btn-primary"
              >
                {t("nav.get_quote")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
