import { GraduationCap, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "../data/wisdomData";

interface FooterProps {
  onOpenAdmissions: () => void;
}

export default function Footer({ onOpenAdmissions }: FooterProps) {
  
  const handleScrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900" id="main-footer">
      
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand block (4 Columns) */}
          <div className="lg:col-span-4 text-left space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-amber-500 text-blue-950 p-1.5 rounded-lg">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-extrabold text-lg tracking-wider">
                WISDOM <span className="text-amber-500">TUITION</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-400 font-medium leading-relaxed max-w-sm">
              Established {CONTACT_INFO.since} by <strong className="text-white">Shital Teacher</strong>. Providing concept-focused peer tutoring & rigourous timed mock test series for Pre-Primary to Class 10 (State / CBSE / ICSE) students in Chandivali, Powai, Mumbai.
            </p>

            <div className="pt-2">
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsAppNum}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-md transition-colors"
              >
                <MessageCircle className="h-4 w-4" /> Live WhatsApp Desk
              </a>
            </div>
          </div>

          {/* Quick links block (2 Columns) */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="text-xs font-black text-amber-500 uppercase tracking-widest border-b border-slate-900 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-bold text-slate-300">
              <li><button onClick={() => handleScrollToId("home")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Home Landing</button></li>
              <li><button onClick={() => handleScrollToId("about")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Our Methodology</button></li>
              <li><button onClick={() => handleScrollToId("courses")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Offered Courses</button></li>
              <li><button onClick={() => handleScrollToId("why-choose-us")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Why Choose Us</button></li>
              <li><button onClick={() => handleScrollToId("results")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Success Results</button></li>
              <li><button onClick={() => handleScrollToId("faq")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Faq Advisory</button></li>
            </ul>
          </div>

          {/* Courses block (3 Columns) */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-xs font-black text-amber-500 uppercase tracking-widest border-b border-slate-900 pb-2">
              Expert Courses
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-semibold">
              <li><button onClick={() => handleScrollToId("courses")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Pre-Primary Track (Jr KG / Sr KG)</button></li>
              <li><button onClick={() => handleScrollToId("courses")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Maharashtra State Board (Class 1-10)</button></li>
              <li><button onClick={() => handleScrollToId("courses")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">CBSE Board NCERT Track (Class 1-10)</button></li>
              <li><button onClick={() => handleScrollToId("courses")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">ICSE Board Specialized PCMB (Class 1-10)</button></li>
              <li><button onClick={() => handleScrollToId("courses")} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Signature Signature timed Board mocks</button></li>
            </ul>
          </div>

          {/* Contact Details summary card (3 Columns) */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-xs font-black text-amber-500 uppercase tracking-widest border-b border-slate-900 pb-2">
              Get in Touch
            </h4>
            <div className="space-y-3.5 text-xs text-slate-300">
              <div className="flex gap-2 items-start">
                <MapPin className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                <p className="leading-relaxed font-medium">Abhilash CHS, 12/A/005, MHADA Colony, Chandivali, Powai, Mumbai - 400072</p>
              </div>
              <div className="flex gap-2 items-center">
                <Phone className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                <p className="font-extrabold"><a href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phoneFormatted}</a></p>
              </div>
              <div className="flex gap-2 items-center">
                <Send className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                <p className="hover:underline"><a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a></p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Lower Copyright Row */}
      <div className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500 font-bold">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} {CONTACT_INFO.legalName}. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#about" className="hover:underline">Terms of Service</a>
            <span>•</span>
            <a href="#contact" className="hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#faq" className="hover:underline">Mumbai Admissions Board guidelines</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
