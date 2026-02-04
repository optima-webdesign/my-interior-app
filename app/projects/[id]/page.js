"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import { FaRulerCombined, FaRupeeSign, FaCalendarAlt, FaLayerGroup, FaArrowLeft, FaCheck } from "react-icons/fa";
import { motion } from "framer-motion"; // Make sure this is imported

export default function ProjectDetail() {
  const params = useParams();
  const project = PROJECTS.find((p) => p.id === Number(params.id));

  if (!project) {
    return (
      <div className="h-screen flex items-center justify-center bg-bg-main">
        <div className="text-center">
           <h2 className="text-3xl font-serif text-text-main mb-4">Project Not Found</h2>
           <Link href="/projects" className="text-primary underline font-bold">Return to Portfolio</Link>
        </div>
      </div>
    );
  }

  const heroImage = project.images[0];
  const galleryImages = project.images.slice(1);

  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. IMMERSIVE HERO */}
      <div className="relative h-[70vh] w-full">
        <Image 
          src={heroImage} 
          alt={project.title} 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="container mx-auto px-6 pb-16">
            <Link href="/projects" className="text-white/80 hover:text-white flex items-center gap-2 mb-6 text-xs font-bold uppercase tracking-widest transition-colors w-fit">
              <FaArrowLeft /> Back to Projects
            </Link>
            
            {/* ✅ FIXED: Used motion.h1 directly */}
            <motion.h1 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               className="text-5xl md:text-7xl text-white font-serif font-medium mb-4"
            >
              {project.title}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-white/90 text-xl font-light flex items-center gap-2"
            >
              <span className="bg-white text-black px-3 py-1 text-xs font-bold uppercase tracking-wider">{project.category}</span>
              <span>•</span>
              <span>{project.location}</span>
            </motion.p>
          </div>
        </div>
      </div>

      {/* 2. STATS BAR */}
      <div className="relative -mt-10 container mx-auto px-6 z-10">
         <div className="bg-white shadow-2xl rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 border-b-4 border-primary">
            <StatBox icon={<FaRulerCombined />} label="Area" value={project.area} />
            <StatBox icon={<FaRupeeSign />} label="Budget" value={project.budget} />
            <StatBox icon={<FaCalendarAlt />} label="Duration" value="6 Months" />
            <StatBox icon={<FaLayerGroup />} label="Scope" value="Turnkey" />
         </div>
      </div>

      {/* 3. NARRATIVE & DETAILS */}
      <div className="container mx-auto px-6 py-24">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-7">
            <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">The Narrative</h3>
            <h2 className="text-4xl font-serif text-text-main mb-8">Designing for Silence & Light</h2>
            <div className="prose prose-lg text-text-muted leading-relaxed">
               <p>{project.desc || "A masterpiece of modern design tailored to the client's unique lifestyle. We focused on open layouts, natural light, and premium material selection to create a home that feels both expansive and intimate."}</p>
               <p className="mt-4">The challenge was to integrate functional storage without compromising the aesthetic minimalism. Using hidden joinery and fluted glass partitions, we achieved a seamless flow.</p>
            </div>

            <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-6 mt-12">Key Materials</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {["Italian Statuario Marble", "Burma Teak Wood", "Saint-Gobain Glass", "Hettich Hardware", "Asian Paints Royale"].map((item, i)=>(
                 <li key={i} className="flex items-center gap-3 text-text-main font-medium p-4 bg-bg-main rounded-xl">
                   <span className="text-primary"><FaCheck /></span> {item}
                 </li>
               ))}
            </ul>
          </div>

          <div className="md:col-span-5 sticky top-32 h-fit">
             <div className="bg-bg-main p-10 rounded-3xl text-center">
                <h3 className="text-2xl font-serif text-text-main mb-4">Love this aesthetic?</h3>
                <p className="text-text-muted mb-8">We can recreate this style for your home, customized to your budget.</p>
                <Link href="/consultation" className="block w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-emerald-800 transition-colors shadow-lg shadow-primary/20">
                   Get a Cost Estimate
                </Link>
                <p className="text-xs text-text-muted mt-4">100% Free Consultation. No obligations.</p>
             </div>
          </div>
        </div>
      </div>

      {/* 4. VISUAL TOUR */}
      <div className="bg-bg-main py-24">
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-serif text-text-main">Visual Tour</h2>
               <div className="w-20 h-1 bg-primary mx-auto mt-6"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               {galleryImages.map((img, index) => (
                 <div key={index} className={`relative rounded-2xl overflow-hidden shadow-lg group ${index === 0 ? 'md:row-span-2 h-[600px]' : 'h-[300px]'}`}>
                    <Image 
                      src={img} 
                      alt={`Detail ${index}`} 
                      fill 
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 </div>
               ))}
            </div>
         </div>
      </div>

    </div>
  );
}

function StatBox({ icon, label, value }) {
  return (
    <div className="text-center">
       <div className="text-primary text-2xl mb-2 flex justify-center">{icon}</div>
       <p className="text-xs text-text-muted uppercase font-bold tracking-widest">{label}</p>
       <p className="text-lg md:text-xl font-serif text-text-main font-bold mt-1">{value}</p>
    </div>
  );
}