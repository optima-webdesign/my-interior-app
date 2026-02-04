"use client";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { COMPANY } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = COMPANY.phone.replace(/[^0-9]/g, '');

  return (
    <footer className="bg-[#022c22] text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        
        {/* Top Section: Grid Layout */}
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          
          {/* Column 1: Brand & About */}
          <div className="md:col-span-1">
            <Link href="/" className="text-3xl font-serif font-bold text-white mb-6 block">
              {COMPANY.name}<span className="text-emerald-500">.</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Turning spaces into assets. We are a full-service interior firm bridging the gap between design and factory-finish execution.
            </p>
            <div className="flex gap-4">
              <SocialLink icon={<FaInstagram />} href="#" />
              <SocialLink icon={<FaFacebookF />} href="#" />
              <SocialLink icon={<FaLinkedinIn />} href="#" />
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-8 text-white">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <FooterLink href="/projects">Our Projects</FooterLink>
              <FooterLink href="/gallery">Design Gallery</FooterLink>
              <FooterLink href="/furniture">Furniture Catalog</FooterLink>
              <FooterLink href="/services">Services</FooterLink>
              <FooterLink href="/process">Our Process</FooterLink>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-8 text-white">Company</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <FooterLink href="/about">About Us</FooterLink>
              <FooterLink href="/journal">The Journal</FooterLink>
              <FooterLink href="/testimonials">Client Reviews</FooterLink>
              <FooterLink href="/contact">Contact Us</FooterLink>
              <FooterLink href="/consultation" className="text-emerald-400 font-bold">Book Consultation</FooterLink>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-8 text-white">Visit Us</h4>
            <ul className="space-y-6 text-sm text-gray-400">
              <li className="flex items-start gap-4 group">
                <FaMapMarkerAlt className="mt-1 text-emerald-500 group-hover:text-white transition-colors" />
                <span className="group-hover:text-white transition-colors">{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-4 group">
                <FaPhoneAlt className="text-emerald-500 group-hover:text-white transition-colors" />
                <span className="group-hover:text-white transition-colors">{COMPANY.phone}</span>
              </li>
              <li className="flex items-center gap-4 group">
                <FaEnvelope className="text-emerald-500 group-hover:text-white transition-colors" />
                <span className="group-hover:text-white transition-colors">{COMPANY.email}</span>
              </li>
              <li className="mt-6">
                <a 
                  href={`https://wa.me/${whatsappNumber}`} 
                  target="_blank"
                  className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-900/50 w-fit"
                >
                  <FaWhatsapp className="text-lg" /> Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {currentYear} {COMPANY.name}. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <Link href="/terms" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Engagement</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

// Helper Components for Cleaner Code
function SocialLink({ icon, href }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all duration-300"
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, children, className = "" }) {
  return (
    <li>
      <Link 
        href={href} 
        className={`hover:text-emerald-400 transition-colors flex items-center gap-2 group ${className}`}
      >
        <span className="w-1 h-1 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
        {children}
      </Link>
    </li>
  );
}