import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Gem, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Experience", href: "/experience" },
    { name: "Cuisine", href: "/cuisine" },
    { name: "Process", href: "/process" },
    { name: "Locations", href: "/locations" },
    { name: "Pricing", href: "/pricing" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled || location !== "/" ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/">
            <div className="flex-shrink-0 flex items-center gap-2 group cursor-pointer">
              <Gem className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-500" />
              <span className="font-heading font-bold text-xl tracking-wider text-white">
                LUX<span className="text-primary font-light">CHEF</span><span className="text-xs ml-1 opacity-50 tracking-widest font-sans">CPT</span>
              </span>
            </div>
          </Link>

          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <a className={`font-sans text-xs font-semibold transition-colors duration-300 uppercase tracking-[0.2em] ${location === link.href ? "text-primary" : "text-white/70 hover:text-primary"}`}>
                    {link.name}
                  </a>
                </Link>
              ))}
            </div>
          </div>

          <Link href="/contact">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-black font-sans uppercase tracking-widest text-xs px-6 py-5 rounded-none transition-all duration-500" asChild>
              <a href="/contact">Book Exclusive</a>
            </Button>
          </Link>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 text-white hover:text-primary focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <a
                    className={`block px-3 py-4 text-center text-sm font-sans font-medium hover:text-primary border-b border-white/5 uppercase tracking-widest ${location === link.href ? "text-primary" : "text-white"}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                </Link>
              ))}
              <div className="mt-8 px-3">
                <Link href="/contact">
                  <Button className="w-full bg-primary text-black hover:bg-white font-sans uppercase tracking-widest rounded-none" asChild>
                    <a href="/contact">Book Exclusive</a>
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
