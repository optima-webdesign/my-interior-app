"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaPenNib, FaDraftingCompass, FaHandHoldingHeart, FaAward } from "react-icons/fa";

const STATS = [
  { label: "Years of Mastery", value: "14" },
  { label: "Projects Delivered", value: "350+" },
  { label: "In-House Craftsmen", value: "45" },
  { label: "Repeat Patrons", value: "85%" },
];

export default function About() {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="bg-[#F9F8F6] text-[#1C1C1C] selection:bg-[#1C1C1C] selection:text-white min-h-screen">
      
      {/* 🌟 1. HERO: THE MANIFESTO */}
      <section className="pt-40 pb-20 px-6 container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
           <span className="text-[#0F766E] font-bold uppercase tracking-[0.3em] text-xs mb-6 block">The Studio</span>
           <h1 className="text-5xl md:text-8xl font-serif text-[#1C1C1C] mb-8 leading-[1.1]">
             We don't just design. <br/>
             <span className="italic text-gray-400">We curate lifestyles.</span>
           </h1>
           <div className="h-[1px] w-24 bg-[#1C1C1C] mx-auto mb-8"></div>
           <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
             True luxury is the absence of friction. It is the seamless integration of aesthetics and utility, executed with surgical precision.
           </p>
        </motion.div>
      </section>

      {/* 🌟 2. STICKY STORYTELLING (The "Wow" Section) */}
      <section className="py-20 px-6">
         <div className="container mx-auto">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
               
               {/* LEFT: Sticky Image */}
               <div className="lg:w-1/2 h-[60vh] lg:h-[80vh] relative rounded-[2rem] overflow-hidden sticky top-24 shadow-2xl">
                  <Image 
                     src="/studio-architecture.png" 
                     alt="Studio Architecture"
                     fill
                     className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
               </div>

               {/* RIGHT: Scrolling Text */}
               <div className="lg:w-1/2 flex flex-col justify-center py-10 lg:py-20">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] mb-4">Our Origin</span>
                  <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Bridging the Gap between <br/> Dream & Reality.</h2>
                  
                  <div className="space-y-8 text-gray-600 text-lg leading-relaxed">
                     <p>
                        Founded in 2012, Aura Spaces was born from a frustration with the disconnected nature of Indian interior design. Architects drew dreams; contractors built compromises.
                     </p>
                     <p className="text-[#1C1C1C] font-medium border-l-2 border-[#0F766E] pl-6">
                        "We realized that without controlling the manufacturing, we couldn't control the finish. So, we built our own factory."
                     </p>
                     <p>
                        Today, we are a vertical stack. From the first pencil sketch to the final polish of the veneer, everything happens under our watch. No middlemen. No excuses.
                     </p>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-[#1C1C1C]/10">
                     {STATS.map((stat, i) => (
                        <div key={i}>
                           <h3 className="text-4xl font-serif text-[#1C1C1C] mb-1">{stat.value}</h3>
                           <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{stat.label}</p>
                        </div>
                     ))}
                  </div>
               </div>

            </div>
         </div>
      </section>

      {/* 🌟 3. VALUES (Minimalist Grid) */}
      <section className="py-32 px-6 bg-white">
         <div className="container mx-auto">
            <h2 className="text-center text-3xl md:text-5xl font-serif mb-20">The Aura Standard</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
               <ValueCard 
                  icon={<FaDraftingCompass />} 
                  title="Function First" 
                  desc="We reject 'Instagram-only' design. Every corner is engineered for durability, maintenance, and real life." 
               />
               <ValueCard 
                  icon={<FaHandHoldingHeart />} 
                  title="Radical Transparency" 
                  desc="Our Bill of Quantities (BoQ) is final. No hidden costs. No 'miscellaneous' surprises mid-project." 
               />
               <ValueCard 
                  icon={<FaAward />} 
                  title="Single Point Ownership" 
                  desc="You get one Project Manager. You never have to chase a plumber, electrician, or carpenter again." 
               />
            </div>
         </div>
      </section>

      {/* 🌟 4. THE FOUNDER (Editorial Style) */}
      <section className="py-32 px-6 bg-[#F9F8F6]">
         <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-center gap-12 md:gap-20">
            <div className="w-full md:w-1/3 relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl grayscale hover:grayscale-0 transition-all duration-700">
               <Image 
                  src="/nikhil.png" 
                  alt="Founder" 
                  fill 
                  className="object-cover" 
               />
            </div>
            <div className="w-full md:w-2/3 text-center md:text-left">
               <FaPenNib className="text-4xl text-[#0F766E] mb-6 mx-auto md:mx-0 opacity-50" />
               <blockquote className="text-2xl md:text-4xl font-serif leading-snug mb-8 text-[#1C1C1C]">
                  "Your home is the only place where you can be unapologetically yourself. Our job is simply to build the stage for that performance."
               </blockquote>
               <div>
                  <h4 className="text-xl font-bold uppercase tracking-wide">Nikhil Kumar</h4>
                  <p className="text-sm text-gray-500 uppercase tracking-widest mt-1">Principal Architect</p>
               </div>
            </div>
         </div>
      </section>

      {/* 🌟 5. CTA */}
      <div className="py-24 bg-[#1C1C1C] text-white text-center px-6">
         <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Visit the Studio</h2>
            <p className="text-gray-400 mb-10 text-lg">
               See the materials, meet the team, and feel the vibe.
            </p>
            <Link 
               href="/contact" 
               className="inline-block bg-white text-black px-12 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform"
            >
               Get Directions
            </Link>
         </div>
      </div>

    </div>
  );
}

// --- SUB-COMPONENT ---
function ValueCard({ icon, title, desc }) {
  return (
    <div className="p-10 border border-[#1C1C1C]/5 rounded-[2rem] hover:bg-[#F9F8F6] hover:border-[#1C1C1C]/10 transition-all duration-300 group">
      <div className="text-4xl text-[#0F766E] mb-6 group-hover:scale-110 transition-transform origin-left">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#1C1C1C] mb-4 font-serif">{title}</h3>
      <p className="text-gray-500 leading-relaxed text-sm">{desc}</p>
    </div>
  );
}