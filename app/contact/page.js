"use client";
import { COMPANY } from "@/lib/data";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock, FaInstagram, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-bg-main">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* --- 1. HEADER --- */}
        <div className="text-center mb-20 max-w-4xl mx-auto">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-4 block"
           >
             Visit Our Studio
           </motion.span>
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-5xl md:text-7xl font-serif text-text-main mb-8 leading-tight"
           >
             Experience Materiality <br/> <span className="text-text-muted italic">In Person.</span>
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
           >
             Touching a veneer or feeling the mechanism of a drawer changes everything. 
             We invite you to our studio to discuss your vision over coffee.
           </motion.p>
        </div>

        {/* --- 2. MAIN BENTO GRID --- */}
        <motion.div 
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.3, duration: 0.8 }}
           className="grid lg:grid-cols-5 bg-white shadow-2xl rounded-[2.5rem] overflow-hidden min-h-[650px] border border-gray-100"
        >
          
          {/* LEFT: INFO CARD (Dark Luxury Theme) */}
          <div className="lg:col-span-2 bg-[#022c22] text-white p-10 md:p-14 flex flex-col justify-between relative overflow-hidden">
            
            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-3xl font-serif mb-2">Contact Details</h2>
              <p className="text-emerald-200/60 text-sm mb-12">Reach out to our senior architects directly.</p>

              <div className="space-y-10">
                <ContactItem 
                  icon={<FaPhoneAlt />} 
                  label="Call Us" 
                  value={COMPANY?.phone || "+91 98765 43210"} 
                  href={`tel:${COMPANY?.phone}`}
                />
                
                <ContactItem 
                  icon={<FaEnvelope />} 
                  label="Email" 
                  value={COMPANY?.email || "hello@auraspaces.com"} 
                  href={`mailto:${COMPANY?.email}`}
                />
                
                <ContactItem 
                  icon={<FaMapMarkerAlt />} 
                  label="Studio Location" 
                  value={COMPANY?.address || "Titanium Heights, Ahmedabad"} 
                />

                <ContactItem 
                  icon={<FaClock />} 
                  label="Opening Hours" 
                  value="Mon - Sat: 10 AM - 7 PM" 
                />
              </div>
            </div>

            {/* Socials & CTA */}
            <div className="relative z-10 mt-16 pt-10 border-t border-white/10">
               <div className="flex justify-between items-center flex-wrap gap-6">
                  <div className="flex gap-4">
                     <SocialIcon icon={<FaInstagram />} href="#" />
                     <SocialIcon icon={<FaLinkedinIn />} href="#" />
                     <SocialIcon icon={<FaFacebookF />} href="#" />
                  </div>
                  <a 
                     href={`https://wa.me/91${(COMPANY?.phone || "").replace(/[^0-9]/g, "")}`} 
                     target="_blank"
                     className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-emerald-300 transition-colors"
                  >
                     <FaWhatsapp className="text-lg" /> Chat Now
                  </a>
               </div>
            </div>

            {/* Abstract Decorative Blurs */}
            <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-emerald-500 rounded-full opacity-20 blur-3xl pointer-events-none"></div>
            <div className="absolute top-10 right-10 w-32 h-32 bg-emerald-400 rounded-full opacity-10 blur-2xl pointer-events-none"></div>
          </div>

          {/* RIGHT: MAP EMBED */}
          <div className="lg:col-span-3 relative bg-gray-100 min-h-[400px] lg:min-h-full group">
            {/* Overlay Text (Disappears on Hover) */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none z-10 group-hover:opacity-0 transition-opacity duration-700 flex items-center justify-center">
               <span className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                  Interact with Map
               </span>
            </div>

            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.958727402976!2d72.5085!3d23.0258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84cb954a935b%3A0x62953040375a2503!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
            ></iframe>
          </div>

        </motion.div>

        {/* --- 3. BOTTOM FOOTNOTE --- */}
        <div className="mt-20 text-center">
          <p className="text-text-muted mb-6">Can't make it to the studio?</p>
          <Link href="/consultation" className="inline-block border-b-2 border-primary pb-1 text-2xl font-serif text-text-main hover:text-primary transition-colors">
            Book a Virtual Consultation →
          </Link>
        </div>

      </div>
    </div>
  );
}

// --- MODERN SUB-COMPONENTS ---

function ContactItem({ icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-6 group cursor-pointer">
      <div className="p-4 rounded-2xl bg-white/5 text-emerald-200 group-hover:bg-white group-hover:text-[#022c22] transition-all duration-300 border border-white/10">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-[10px] uppercase text-white/40 tracking-widest mb-1 group-hover:text-emerald-200 transition-colors">{label}</h3>
        <p className="text-xl font-serif text-white group-hover:translate-x-1 transition-transform leading-tight">{value}</p>
      </div>
    </div>
  );

  return href ? <a href={href} target={href.startsWith('http') ? "_blank" : "_self"}>{content}</a> : <div>{content}</div>;
}

function SocialIcon({ icon, href }) {
   return (
      <a 
         href={href} 
         className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white hover:text-black hover:scale-110 transition-all duration-300"
      >
         {icon}
      </a>
   )
}