"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation"; 
import { motion, AnimatePresence } from "framer-motion";
import { COMPANY } from "@/lib/data";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  
  const isHome = pathname === "/";

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔒 FIX: Lock Body Scroll when Menu is Open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"; // Scroll Lock
    } else {
      document.body.style.overflow = "auto";   // Unlock
    }
    return () => {
       document.body.style.overflow = "auto"; // Cleanup
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { name: "Projects", href: "/projects" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Furniture", href: "/furniture" },
    { name: "Journal", href: "/journal" },
    { name: "About", href: "/about" },
  ];

  const isTransparent = isHome && !isScrolled && !mobileMenuOpen; // Hide transparent if menu open

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 border-b ${
        isTransparent 
          ? "bg-transparent border-transparent py-6" 
          : "bg-white/95 backdrop-blur-md border-gray-100 py-4 shadow-sm"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* LOGO */}
        <Link href="/" className="z-50 relative group">
          <span className={`text-2xl md:text-3xl font-serif font-bold tracking-tight transition-colors duration-300 ${
            isTransparent || mobileMenuOpen ? (mobileMenuOpen ? "text-text-main" : "text-white") : "text-text-main"
          }`}>
            {COMPANY.name}<span className={(isTransparent && !mobileMenuOpen) ? "text-emerald-400" : "text-primary"}>.</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              href={link.href} 
              className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 relative group ${
                isTransparent ? "text-white hover:text-white/80" : "text-text-main hover:text-primary"
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-2 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full ${
                isTransparent ? 'bg-white' : 'bg-primary'
              }`}></span>
            </Link>
          ))}
          
          <Link 
            href="/consultation" 
            className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-lg hover:-translate-y-0.5 ${
                isTransparent 
                ? "bg-white text-black hover:bg-white/90" 
                : "bg-primary text-white hover:bg-emerald-800"
            }`}
          >
            Book Consultation
          </Link>
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <button 
          className={`lg:hidden text-2xl z-50 focus:outline-none transition-colors duration-300 ${
             (isTransparent && !mobileMenuOpen) ? 'text-white' : 'text-text-main'
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      
      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 lg:hidden h-screen w-screen overflow-hidden" // Force Full Screen
          >
            <div className="flex flex-col items-center gap-8">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em] mb-4">Menu</span>
              
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <Link 
                    href={link.href} 
                    onClick={closeMenu}
                    className="text-3xl font-serif text-text-main hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.4 }}
               className="mt-12 w-full px-12"
            >
                <Link 
                  href="/consultation"
                  onClick={closeMenu}
                  className="block w-full bg-primary text-white py-5 rounded-xl font-bold text-center shadow-xl shadow-primary/20 text-sm uppercase tracking-widest"
                >
                  Start Your Project
                </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}