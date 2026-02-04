"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaTimes, FaArrowLeft, FaArrowRight, FaExpand, FaTag, FaPalette } from "react-icons/fa";

// IMAGE DATA
const DESIGNS = [
  { id: 1, room: "Living Room", image: "/Gallerys/modern-beige-living.png", title: "Modern Beige Living", desc: "A minimal beige theme with Italian marble flooring and soft lighting.", size: "tall" },
  { id: 2, room: "Living Room", image: "/Gallerys/luxury-ty-unit.png", title: "Luxury TV Unit Wall", desc: "Floating TV unit with veneer finish and hidden cable management.", size: "wide" },
  { id: 3, room: "Living Room", image: "/Gallerys/contemporary-grey-sofa.png", title: "Contemporary Grey Sofa", desc: "Scandinavian style grey upholstery with contrasting cushions.", size: "square" },
  { id: 4, room: "Living Room", image: "/Gallerys/open-plan-high-ceiling.png", title: "Open Plan High Ceiling", desc: "Double-height ceiling concept for luxury villas.", size: "tall" },
  { id: 18, room: "Living Room", image: "/Gallerys/indian-traditional-touch.png", title: "Indian Traditional Touch", desc: "Wooden rafters and Jali work for a classic Indian vibe.", size: "square" },
  { id: 5, room: "Bedroom", image: "/Gallerys/cozy-master-bed.png", title: "Cozy Master Bed", desc: "Tufted headboard with warm cove lighting.", size: "wide" },
  { id: 6, room: "Bedroom", image: "/Gallerys/kids-study-bunk-bed.png", title: "Kids Study & Bunk Bed", desc: "Space-saving bunk bed design with integrated study table.", size: "tall" },
  { id: 7, room: "Bedroom", image: "/Gallerys/dark-theme-bachelor-pad.png", title: "Dark Theme Bachelor Pad", desc: "Moody grey and black theme with industrial elements.", size: "square" },
  { id: 8, room: "Kitchen", image: "/Gallerys/acrylic-modular-kitchen.png", title: "Acrylic Modular Kitchen", desc: "High-gloss acrylic finish with Hettich soft-close channels.", size: "wide" },
  { id: 10, room: "Kitchen", image: "/Gallerys/island-kitchen-counter.png", title: "Island Kitchen Counter", desc: "Central island with breakfast counter and storage.", size: "tall" },
  { id: 13, room: "Bathroom", image: "/Gallerys/luxury-vanity-unit.png", title: "Luxury Vanity Unit", desc: "Floating vanity with backlit mirror.", size: "tall" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const categories = ["All", "Living Room", "Bedroom", "Kitchen", "Bathroom"];

  const filteredDesigns = activeTab === "All" 
    ? DESIGNS 
    : DESIGNS.filter(d => d.room === activeTab);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === "Escape") setSelectedImage(null);
      if (e.key === "ArrowRight") navigateImage(1);
      if (e.key === "ArrowLeft") navigateImage(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  const navigateImage = (direction) => {
    const currentIndex = filteredDesigns.findIndex(d => d.id === selectedImage.id);
    const nextIndex = (currentIndex + direction + filteredDesigns.length) % filteredDesigns.length;
    setSelectedImage(filteredDesigns[nextIndex]);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1C1C1C]">
      
      {/* 🌟 HERO HEADER */}
      <div className="pt-40 pb-16 container mx-auto px-6 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#0F766E] font-bold uppercase tracking-[0.2em] text-xs mb-4 block"
        >
          Curated Portfolio
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-serif text-[#1C1C1C] mb-6"
        >
          The Design <span className="italic text-[#0F766E]">Archives.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-lg max-w-2xl mx-auto"
        >
           A collection of spaces where engineering meets emotion.
        </motion.p>
      </div>

      {/* 🌟 STICKY FILTER BAR */}
      <div className="sticky top-20 z-40 bg-[#F9F8F6]/80 backdrop-blur-md border-y border-[#1C1C1C]/5 py-4 mb-12">
        <div className="container mx-auto px-6 flex overflow-x-auto gap-4 justify-start md:justify-center scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                activeTab === cat 
                  ? "bg-[#1C1C1C] text-white shadow-lg scale-105" 
                  : "bg-white border border-[#1C1C1C]/10 text-gray-500 hover:border-[#0F766E] hover:text-[#0F766E]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 🌟 MASONRY GRID */}
      <div className="container mx-auto px-6 pb-24">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredDesigns.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className={`relative group overflow-hidden rounded-[1.5rem] cursor-pointer bg-gray-200 ${
                   item.size === 'tall' ? 'row-span-2' : 
                   item.size === 'wide' ? 'md:col-span-2' : ''
                }`}
              >
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Minimal Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-[#0F766E] font-bold uppercase tracking-widest text-xs mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {item.room}
                  </span>
                  <div className="flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-serif text-2xl">{item.title}</h3>
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                        <FaExpand className="text-xs" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 🌟 ULTRA-PREMIUM MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-[#1C1C1C]/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all z-50">
               <FaTimes />
            </button>

            {/* Modal Card */}
            <motion.div 
               initial={{ scale: 0.9, y: 20 }}
               animate={{ scale: 1, y: 0 }}
               exit={{ scale: 0.9, y: 20 }}
               className="bg-white w-full max-w-6xl max-h-[90vh] rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-2xl"
               onClick={(e) => e.stopPropagation()}
            >
               {/* Left: Image (70%) */}
               <div className="relative w-full md:w-[70%] h-[40vh] md:h-auto bg-gray-100 group">
                  <Image 
                     src={selectedImage.image} 
                     alt={selectedImage.title} 
                     fill 
                     className="object-cover"
                  />
                  {/* Navigation Arrows */}
                  <button onClick={(e) => {e.stopPropagation(); navigateImage(-1)}} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100">
                     <FaArrowLeft />
                  </button>
                  <button onClick={(e) => {e.stopPropagation(); navigateImage(1)}} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100">
                     <FaArrowRight />
                  </button>
               </div>

               {/* Right: Info (30%) */}
               <div className="w-full md:w-[30%] p-8 md:p-10 flex flex-col justify-between bg-white overflow-y-auto">
                  <div>
                     <div className="flex items-center gap-2 mb-4">
                        <span className="px-3 py-1 bg-[#0F766E]/10 text-[#0F766E] text-[10px] font-bold uppercase tracking-widest rounded-full">
                           {selectedImage.room}
                        </span>
                     </div>
                     <h2 className="text-3xl md:text-4xl font-serif text-[#1C1C1C] mb-6 leading-tight">
                        {selectedImage.title}
                     </h2>
                     <p className="text-gray-500 leading-relaxed text-sm mb-8">
                        {selectedImage.desc}
                     </p>

                     <div className="space-y-4 border-t border-gray-100 pt-6">
                        <div className="flex items-center gap-3 text-sm text-[#1C1C1C]">
                           <FaPalette className="text-[#0F766E]" />
                           <span className="font-bold">Finish:</span> Matte / High Gloss PU
                        </div>
                        <div className="flex items-center gap-3 text-sm text-[#1C1C1C]">
                           <FaTag className="text-[#0F766E]" />
                           <span className="font-bold">Material:</span> HDHMR (Greenply)
                        </div>
                     </div>
                  </div>

                  <div className="mt-8">
                     <button 
                        onClick={() => window.location.href = "/consultation"}
                        className="w-full py-4 bg-[#1C1C1C] text-white rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-[#0F766E] transition-colors shadow-lg"
                     >
                        Get This Look
                     </button>
                     <p className="text-[10px] text-center text-gray-400 mt-3 uppercase tracking-wider">
                        Customizable to your floor plan
                     </p>
                  </div>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}