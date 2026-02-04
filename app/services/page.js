"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaCouch, FaTools, FaLayerGroup, FaArrowRight, FaRulerCombined, FaCheckCircle } from "react-icons/fa";

const SERVICES_DATA = [
  {
    id: 1,
    title: "Bespoke Furniture",
    category: "Craftsmanship",
    desc: "We don't do 'standard sizes'. We build furniture that fits your corners to the millimeter. Using Marine Grade Plywood (BWP) and premium veneers, every piece is a standalone masterpiece.",
    features: ["100% Custom Dimensions", "Termite-Proof Material", "On-site Carpentry", "500+ Laminate Options"],
    image: "/bespoke-furniture.png",
  },
  {
    id: 2,
    title: "Modular Kitchens",
    category: "Engineering",
    desc: "The heart of your home deserves the best mechanics. We combine Hettich/Hafele soft-close hardware with Boiling Water Proof (BWP) marine ply to ensure your kitchen handles heat and heavy Indian cooking.",
    features: ["Anti-Bubble Acrylic Finish", "Soft-Close Drawers", "Corner Optimization", "15-Year Warranty"],
    image: "/modular-kitchens.png",
  },
  {
    id: 3,
    title: "Turnkey Execution",
    category: "Management",
    desc: "Stop chasing electricians and plumbers. We handle the entire chaotic symphony of civil work, POP, lighting, flooring, and painting. You get a single point of contact and a fixed timeline.",
    features: ["Single Project Manager", "Daily WhatsApp Updates", "Quality Check (QC)", "Post-Handover Support"],
    image: "/turnkey-execution.png",
  },
  {
    id: 4,
    title: "Decor & Styling",
    category: "Aesthetics",
    desc: "The final layer that adds soul to the space. From selecting the right curtains and rugs to placing artifacts and art pieces that tell your story.",
    features: ["Lighting Design", "Soft Furnishing", "Art Curation", "Biophilic Elements"],
    image: "/decor-styling.png",
  }
];

export default function Services() {
  const [activeService, setActiveService] = useState(SERVICES_DATA[0]);

  return (
    <div className="bg-white text-[#1C1C1C] min-h-screen selection:bg-[#1C1C1C] selection:text-white">
      
      {/* 🌟 1. HERO HEADER (Minimalist) */}
      <div className="pt-32 pb-20 container mx-auto px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-8xl font-serif text-[#1C1C1C] mb-6 tracking-tight"
        >
          Design. Build. <span className="text-gray-400 italic">Live.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        >
           From a sketch on a napkin to the final key handover. We handle everything in between.
        </motion.p>
      </div>

      {/* 🌟 2. INTERACTIVE SPLIT SECTION (The "Wow" Factor) */}
      <section className="hidden md:block py-20 px-6 md:px-12 bg-[#FAFAF9]">
         <div className="container mx-auto grid grid-cols-2 gap-20">
            
            {/* LEFT: Text List */}
            <div className="flex flex-col justify-center gap-8">
               {SERVICES_DATA.map((service) => (
                  <div 
                     key={service.id}
                     onMouseEnter={() => setActiveService(service)}
                     className={`cursor-pointer group transition-all duration-300 ${activeService.id === service.id ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                  >
                     <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2 block">{service.category}</span>
                     <h3 className="text-5xl font-serif mb-4 leading-tight">{service.title}</h3>
                     
                     <motion.div 
                        initial={false}
                        animate={{ 
                           height: activeService.id === service.id ? "auto" : 0,
                           opacity: activeService.id === service.id ? 1 : 0
                        }}
                        className="overflow-hidden"
                     >
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">{service.desc}</p>
                        <ul className="grid grid-cols-2 gap-y-2 gap-x-4 mb-6">
                           {service.features.map((f, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm font-medium text-[#1C1C1C]">
                                 <FaCheckCircle className="text-emerald-500 text-xs" /> {f}
                              </li>
                           ))}
                        </ul>
                        <Link href="/consultation" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-emerald-600 hover:border-emerald-600 transition-colors">
                           Start Planning <FaArrowRight />
                        </Link>
                     </motion.div>
                  </div>
               ))}
            </div>

            {/* RIGHT: Sticky Image Display */}
            <div className="relative h-[80vh] w-full rounded-[2rem] overflow-hidden shadow-2xl sticky top-20">
               <AnimatePresence mode="wait">
                  <motion.div
                     key={activeService.id}
                     initial={{ opacity: 0, scale: 1.1 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0 }}
                     transition={{ duration: 0.5 }}
                     className="absolute inset-0"
                  >
                     <Image 
                        src={activeService.image} 
                        alt={activeService.title} 
                        fill 
                        className="object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                     <div className="absolute bottom-10 left-10 text-white">
                        <p className="text-sm font-bold uppercase tracking-widest mb-1">Explore</p>
                        <h4 className="text-3xl font-serif">{activeService.title}</h4>
                     </div>
                  </motion.div>
               </AnimatePresence>
            </div>

         </div>
      </section>

      {/* 🌟 2.5 MOBILE CARD VIEW (Vertical Stack) */}
      <section className="md:hidden py-10 px-4 bg-[#FAFAF9]">
         <div className="flex flex-col gap-12">
            {SERVICES_DATA.map((service) => (
               <div key={service.id} className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-gray-100">
                  <div className="relative h-64 w-full">
                     <Image src={service.image} alt={service.title} fill className="object-cover" />
                  </div>
                  <div className="p-8">
                     <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2 block">{service.category}</span>
                     <h3 className="text-3xl font-serif mb-4 text-[#1C1C1C]">{service.title}</h3>
                     <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.desc}</p>
                     <ul className="space-y-3 mb-8">
                        {service.features.map((f, i) => (
                           <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> {f}
                           </li>
                        ))}
                     </ul>
                     <Link href="/consultation" className="block w-full text-center bg-[#1C1C1C] text-white py-4 rounded-xl font-bold uppercase text-xs tracking-widest">
                        Book Service
                     </Link>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* 🌟 3. PROCESS STRIP (Clean & Graphic) */}
      <section className="py-32 bg-white text-[#1C1C1C]">
         <div className="container mx-auto px-6">
            <h2 className="text-3xl font-serif mb-16 text-center">How We Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {[
                  { num: "01", title: "Consult", desc: "We meet, we measure, we discuss your budget." },
                  { num: "02", title: "Design", desc: "2D Layouts & 3D Renders for your approval." },
                  { num: "03", title: "Execute", desc: "Factory manufacturing & on-site assembly." },
                  { num: "04", title: "Handover", desc: "Deep cleaning, QC check, and keys to you." },
               ].map((step, i) => (
                  <div key={i} className="relative p-8 border-l border-gray-200 hover:border-emerald-500 transition-colors duration-300 group">
                     <span className="text-6xl font-serif text-gray-100 font-bold absolute top-4 right-4 group-hover:text-emerald-50 transition-colors">{step.num}</span>
                     <h3 className="text-xl font-bold mb-2 relative z-10">{step.title}</h3>
                     <p className="text-gray-500 text-sm relative z-10">{step.desc}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* 🌟 4. BOTTOM CTA */}
      <div className="py-24 bg-[#1C1C1C] text-white text-center px-6">
         <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Ready to start?</h2>
            <p className="text-gray-400 mb-10 text-lg">
               Your dream space is just a conversation away. No strings attached.
            </p>
            <Link 
               href="/consultation" 
               className="inline-block bg-white text-black px-12 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform"
            >
               Book Free Consultation
            </Link>
         </div>
      </div>

    </div>
  );
}