"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { SERVICES, PROJECTS, PACKAGES } from "@/lib/data";
import { FaArrowRight, FaStar, FaQuoteLeft } from "react-icons/fa";
import FAQ from "@/components/FAQ";

export default function Home() {
  const containerRef = useRef(null);

  return (
    // ✨ Theme: Alabaster White & Deep Charcoal (Very Premium)
    <div ref={containerRef} className="bg-[#F9F8F6] text-[#1C1C1C] selection:bg-[#1C1C1C] selection:text-white overflow-x-hidden">
      
      {/* 🌟 1. HERO SECTION (Classic & Grand) */}
      <section className="relative h-screen w-full flex items-center justify-center px-6 overflow-hidden">
        {/* Parallax Background Image */}
        <div className="absolute inset-0 z-0">
           <Image
             src="/luxury-interior.png"
             alt="Luxury Interior"
             fill
             className="object-cover brightness-[0.85]"
             priority
           />
           {/* Soft Overlay */}
           <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mt-20">
           <motion.p 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ duration: 0.8 }}
             className="text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-6"
           >
             Est. 2012 • Gujarat
           </motion.p>
           
           <motion.h1 
             initial={{ y: 30, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="text-5xl md:text-8xl font-serif font-medium leading-tight mb-8"
           >
             Living in <br/> <span className="italic font-light">Masterpiece.</span>
           </motion.h1>

           <motion.div 
             initial={{ y: 30, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="flex flex-col md:flex-row gap-4 justify-center items-center"
           >
              <Link href="/consultation" className="bg-white text-[#1C1C1C] px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform duration-300">
                 Start Your Project
              </Link>
              <Link href="/projects" className="px-10 py-4 text-white border border-white/30 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
                 View Portfolio
              </Link>
           </motion.div>
        </div>
      </section>

      {/* 🌟 2. INTRO / PHILOSOPHY (Clean Typography) */}
      <section className="py-24 md:py-32 px-6">
         <div className="container mx-auto max-w-5xl text-center">
            <span className="text-[#8B7E74] text-xs font-bold uppercase tracking-widest mb-6 block">The Aura Philosophy</span>
            <h2 className="text-3xl md:text-5xl font-serif leading-snug text-[#1C1C1C] mb-10">
               "We don't just fill rooms with furniture. We curate the backdrop of your life. 
               <span className="text-[#8B7E74] italic"> From factory precision to the final touch.</span>"
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[#1C1C1C]/10 pt-10">
               {[
                  { num: "350+", label: "Projects" },
                  { num: "14", label: "Years Exp." },
                  { num: "45", label: "Days Delivery" },
                  { num: "4.9", label: "Rating" }
               ].map((stat, i) => (
                  <div key={i}>
                     <h4 className="text-4xl font-serif mb-2">{stat.num}</h4>
                     <p className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* 🌟 3. SELECTED WORKS (Vertical Parallax Grid) */}
      <section className="py-20 px-6 bg-white">
         <div className="container mx-auto">
            <div className="flex justify-between items-end mb-16">
               <h2 className="text-4xl md:text-6xl font-serif text-[#1C1C1C]">Selected Works</h2>
               <Link href="/projects" className="hidden md:block text-sm font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-[#8B7E74] transition-colors">
                  View All Projects
               </Link>
            </div>

            {/* Standard Vertical Grid (No Horizontal Scroll) */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-20">
               {PROJECTS.slice(0, 4).map((project, i) => (
                  <ParallaxCard key={project.id} project={project} index={i} />
               ))}
            </div>

            <div className="mt-16 text-center md:hidden">
               <Link href="/projects" className="inline-block text-sm font-bold uppercase tracking-widest border-b border-black pb-1">
                  View All Projects
               </Link>
            </div>
         </div>
      </section>

      {/* 🌟 4. SERVICES (Elegant List) */}
      <section className="py-24 px-6 bg-[#F9F8F6]">
         <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-20">
               <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Expertise</h2>
               <p className="text-gray-500">Everything you need, under one roof.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
               {SERVICES.slice(0, 4).map((service, i) => (
                  <div key={i} className="group bg-white p-10 rounded-2xl hover:shadow-xl transition-all duration-500 border border-gray-100 flex items-start gap-6">
                     <div className="text-3xl text-[#8B7E74] group-hover:scale-110 transition-transform">
                        {service.icon}
                     </div>
                     <div>
                        <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-[#8B7E74] transition-colors">{service.title}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-4">{service.desc}</p>
                        <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                           Learn More <FaArrowRight />
                        </span>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* 🌟 5. PRICING (Clean Cards) */}
      <section className="py-24 px-6 bg-[#1C1C1C] text-white">
         <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-5xl font-serif text-center mb-16">Transparent Pricing</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
               {PACKAGES.map((pkg, i) => (
                  <div key={i} className={`p-10 rounded-[2rem] border transition-all duration-300 ${i===1 ? 'bg-white text-[#1C1C1C] scale-105 shadow-2xl' : 'border-white/20 hover:border-white'}`}>
                     <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                     <p className="text-sm opacity-60 mb-6 uppercase tracking-wider">{i===1 ? 'Best Value' : 'Standard'}</p>
                     <p className="text-4xl font-serif mb-8">{pkg.price}</p>
                     
                     <ul className="space-y-4 mb-10 text-sm">
                        {pkg.features.slice(0, 4).map((f, idx) => (
                           <li key={idx} className="flex gap-3 items-center">
                              <div className={`w-1.5 h-1.5 rounded-full ${i===1 ? 'bg-[#8B7E74]' : 'bg-white'}`}></div>
                              <span className="opacity-80">{f}</span>
                           </li>
                        ))}
                     </ul>
                     
                     <Link href="/consultation" className={`block w-full py-4 rounded-full text-center font-bold text-xs uppercase tracking-widest transition-colors ${i===1 ? 'bg-[#1C1C1C] text-white hover:bg-[#8B7E74]' : 'bg-white/10 hover:bg-white hover:text-black'}`}>
                        Get Quote
                     </Link>
                  </div>
               ))}
            </div>
         </div>
      </section>

      <FAQ />

      {/* 🌟 6. GRAND FOOTER CTA */}
      <section className="py-40 px-6 bg-white text-center">
         <div className="container mx-auto">
            <h2 className="text-5xl md:text-9xl font-serif text-[#1C1C1C] mb-12 tracking-tight">
               Let's Build <br/> <span className="italic text-[#8B7E74]">Legacy.</span>
            </h2>
            <Link 
               href="/consultation" 
               className="inline-block bg-[#1C1C1C] text-white px-12 py-6 rounded-full font-bold text-lg uppercase tracking-widest hover:bg-[#8B7E74] transition-colors shadow-2xl hover:scale-105 transform duration-300"
            >
               Book Consultation
            </Link>
         </div>
      </section>

    </div>
  );
}

// --- ✨ SUB-COMPONENT: PARALLAX CARD (Clean Vertical) ---
function ParallaxCard({ project, index }) {
   return (
      <Link href={`/projects/${project.id}`} className={`group block ${index % 2 !== 0 ? 'md:mt-24' : ''}`}>
         <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] mb-6 shadow-lg">
            <Image 
               src={project.images[0]} 
               alt={project.title} 
               fill 
               className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
            
            {/* Hover Badge */}
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
               View Case
            </div>
         </div>
         
         <div className="px-2">
            <div className="flex justify-between items-end border-b border-black/10 pb-4 mb-2">
               <h3 className="text-3xl font-serif text-[#1C1C1C] group-hover:text-[#8B7E74] transition-colors">{project.title}</h3>
               <span className="text-4xl font-serif text-gray-200">0{index + 1}</span>
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">{project.category} • {project.location}</p>
         </div>
      </Link>
   )
}