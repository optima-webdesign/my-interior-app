"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FURNITURE_ITEMS } from "@/lib/data"; 
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";

export default function Furniture() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Sofas", "Beds", "Dining", "Wardrobes"];

  const filteredItems = filter === "All" 
    ? FURNITURE_ITEMS 
    : FURNITURE_ITEMS.filter(item => item.category === filter);

  return (
    <div className="pt-32 pb-20 min-h-screen bg-bg-main">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">The Collection</span>
          <h1 className="text-4xl md:text-6xl font-serif font-medium text-text-main mb-6">
            Furniture that Defines You
          </h1>
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed">
            Handcrafted in our Gujarat facility using premium teak, Italian leather, and Hettich hardware. 
            Customized to your exact dimensions.
          </p>
        </div>

        {/* --- FILTERS --- */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                filter === cat 
                  ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105" 
                  : "bg-white text-text-muted hover:bg-white hover:text-primary border border-transparent hover:border-primary/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* --- PRODUCT GRID --- */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 border border-border-light/50"
              >
                
                {/* Clickable Image Area */}
                <Link href={`/furniture/${item.id}`} className="block relative h-[350px] overflow-hidden cursor-pointer">
                  <Image 
                    src={item.images[0]} 
                    alt={item.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1.5 rounded uppercase tracking-wider text-text-main z-10">
                    {item.category}
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white text-text-main px-6 py-3 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      View Details
                    </span>
                  </div>
                </Link>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <Link href={`/furniture/${item.id}`}>
                      <h3 className="text-2xl font-serif text-text-main hover:text-primary transition-colors cursor-pointer">
                        {item.name}
                      </h3>
                    </Link>
                  </div>
                  <p className="text-text-muted text-sm mb-6 line-clamp-2 leading-relaxed">
                    {item.desc}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border-light">
                    <div>
                      <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Starting From</p>
                      <p className="text-primary font-bold text-xl">{item.price}</p>
                    </div>
                    
                    <a 
                      href={`https://wa.me/917778881864?text=Hi, I want to know more about ${item.name}`}
                      target="_blank"
                      className="text-text-main hover:text-green-600 transition-colors flex items-center gap-2 text-sm font-bold"
                    >
                      <FaWhatsapp className="text-lg" /> Enquire
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- CUSTOM CTA --- */}
        <div className="mt-24 bg-primary text-white rounded-3xl p-10 md:p-20 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif mb-6">Have a specific design in mind?</h2>
            <p className="text-xl mb-10 text-primary-soft/90">
              We specialize in 100% bespoke furniture. Show us a Pinterest photo, and we will build it for you with better materials.
            </p>
            <Link href="/consultation" className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 font-bold rounded-full hover:bg-primary-soft transition-colors">
              Get a Quote <FaArrowRight />
            </Link>
          </div>
          {/* Abstract Circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        </div>

      </div>
    </div>
  );
}