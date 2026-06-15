import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/80 backdrop-blur-md border-b border-white/8 shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
          : "bg-slate-950/20 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl m-auto px-6 sm:px-6 lg:px-8">
        <div className=" flex justify-between items-center h-14 sm:h-16 md:h-20">
          <div className="flex items-center space-x-1 group cursor-pointer animate-in slide-in-from-top duration-700">
            <img
              src="logo.png"
              alt="logo"
              className={`w-6 h-6 sm:w-8 sm:h-8 transition-transform duration-500 group-hover:rotate-12 ${
                isScrolled ? "drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]" : ""
              }`}
            />

            <span className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight transition-all duration-300">
              <span className="text-white">Bird</span>
              <span
                className={`transition-all duration-500 ${
                  isScrolled
                    ? "bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                    : "text-blue-400"
                }`}
              >
                Code
              </span>
            </span>
          </div>

          {/* nav links */}
          <div className="hidden  md:flex items-center space-x-6 lg:space-x-8 animate-in slide-in-from-top duration-300">
            <a
              href=""
              className=" text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Features
            </a>
            <a
              href=""
              className=" text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Pricing
            </a>
            <a
              href=""
              className=" text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Testimonials
            </a>
          </div>

          <button
            onClick={() => setMobileMenuIsOpen((prev) => !prev)}
            className="md:hidden text-gray-300 hover:text-white cursor-pointer"
          >
            {mobileMenuIsOpen ? (
              <X className=" w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Menu className=" w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </button>
        </div>
      </div>
      {mobileMenuIsOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col items-center space-y-2 py-4">
            <a
              onClick={() => setMobileMenuIsOpen(false)}
              href="#features"
              className="text-gray-300 hover:text-white text-sm"
            >
              Features
            </a>
            <a
              onClick={() => setMobileMenuIsOpen(false)}
              href="#pricing"
              className="text-gray-300 hover:text-white text-sm"
            >
              Pricing
            </a>
            <a
              onClick={() => setMobileMenuIsOpen(false)}
              href="#testimonials"
              className="text-gray-300 hover:text-white text-sm"
            >
              Testimonials
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
