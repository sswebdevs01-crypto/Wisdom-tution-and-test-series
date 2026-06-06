import { useState, useEffect } from "react";
import { Menu, X, Phone, GraduationCap, Flame } from "lucide-react";
import { CONTACT_INFO } from "../data/wisdomData";

interface NavbarProps {
  onOpenAdmissions: () => void;
}

export default function Navbar({ onOpenAdmissions }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Links definitions
  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "courses", label: "Courses" },
    { id: "why-choose-us", label: "Why Us" },
    { id: "results", label: "Results" },
    { id: "gallery", label: "Gallery" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const offset = 125; // Header offset buffer
      let currentSection = "home";

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          const height = el.getBoundingClientRect().height;
          const scrollPos = window.scrollY;
          if (scrollPos >= top && scrollPos < top + height) {
            currentSection = link.id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky bar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-amber-500/20"
          : "bg-blue-950 text-white py-4"
      }`}
      id="main-navigation-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <div
            onClick={() => handleLinkClick("home")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="bg-amber-500 text-blue-950 p-2 rounded-xl group-hover:bg-amber-600 transition-colors shadow-inner flex items-center justify-center">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className={`font-bold tracking-tight text-lg sm:text-xl transition-colors ${isScrolled ? "text-blue-950" : "text-white"}`}>
                  WISDOM
                </span>
                <span className="text-amber-500 font-extrabold text-lg sm:text-xl">ACADEMY</span>
              </div>
              <p className={`text-[9px] font-bold tracking-widest uppercase -mt-1 block transition-colors ${isScrolled ? "text-slate-500" : "text-slate-300"}`}>
                Tuition & Test Series • Powai
              </p>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-semibold transition-all relative py-1.5 cursor-pointer ${
                  activeSection === link.id
                    ? isScrolled
                      ? "text-blue-950"
                      : "text-amber-400"
                    : isScrolled
                    ? "text-slate-600 hover:text-blue-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Action buttons on Right */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${
                isScrolled
                  ? "border-slate-200 text-slate-700 hover:bg-slate-50"
                  : "border-white/20 text-white hover:bg-white/10"
              }`}
            >
              <Phone className="h-3.5 w-3.5 text-amber-500" />
              <span>+91 97735 57183</span>
            </a>
            
            <button
              onClick={onOpenAdmissions}
              className="bg-amber-500 hover:bg-amber-600 text-blue-950 px-4 py-2 text-xs font-bold rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
              id="header-nav-demo-btn"
            >
              <Flame className="h-3.5 w-3.5 animate-pulse" /> Free Demo Class
            </button>
          </div>

          {/* Mobile Menu Trigger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden rounded-lg p-2 focus:outline-none cursor-pointer ${
              isScrolled ? "text-slate-800 hover:bg-slate-100" : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle Menu"
            id="mobile-menu-trigger"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-blue-950 border-t border-slate-800 shadow-xl" id="nav-mobile-menu">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`w-full text-left py-2.5 px-4 font-semibold text-sm rounded-lg transition-colors flex items-center justify-between ${
                  activeSection === link.id
                    ? "bg-amber-500 text-blue-950"
                    : "text-slate-300 hover:bg-slate-900/60 hover:text-white"
                }`}
              >
                <span>{link.label}</span>
                {activeSection === link.id && <span className="h-1.5 w-1.5 bg-blue-950 rounded-full" />}
              </button>
            ))}

            {/* Helpline and quick action in mobile slide */}
            <div className="pt-4 border-t border-slate-800 space-y-3 px-3">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="flex items-center gap-2.5 text-xs text-slate-300 font-bold"
              >
                <Phone className="h-4 w-4 text-amber-500" />
                <span>Call Center: +91 97735 57183</span>
              </a>
              <button
                onClick={onOpenAdmissions}
                className="w-full bg-amber-500 hover:bg-amber-600 text-blue-950 p-3 text-xs font-extrabold rounded-lg shadow-inner text-center block cursor-pointer transition-colors"
                id="mobile-nav-demo-btn"
              >
                BOOK FREE DEMO CLASS
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
