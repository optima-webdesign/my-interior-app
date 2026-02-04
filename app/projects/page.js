"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS } from "@/lib/data"; 
import { FaArrowRight } from "react-icons/fa";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  
  const categories = ["All", "Residential", "Commercial"];
  const filteredProjects = filter === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-20 min-h-screen bg-bg-main">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-border-light pb-8">
          <div className="max-w-2xl">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Portfolio</span>
            <h1 className="text-4xl md:text-6xl font-serif text-text-main mb-4">Selected Works</h1>
            <p className="text-text-muted text-lg">
              A curation of our finest residential and commercial projects across India. 
              Explore how we translate vision into reality.
            </p>
          </div>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mt-8 md:mt-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border ${
                  filter === cat 
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/30" 
                    : "bg-white text-text-muted border-transparent hover:border-primary/30 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group cursor-pointer"
              >
                <Link href={`/projects/${project.id}`} className="block h-full">
                  
                  {/* Image Container */}
                  <div className="relative h-[400px] w-full overflow-hidden rounded-2xl mb-6 bg-gray-100 shadow-sm group-hover:shadow-xl transition-all duration-500">
                    <Image
                      src={project.images[0]} 
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                       <div className="bg-white/90 backdrop-blur text-primary px-6 py-3 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2">
                         View Project <FaArrowRight />
                       </div>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="flex justify-between items-start border-b border-border-light pb-4 group-hover:border-primary transition-colors">
                    <div>
                      <h3 className="text-2xl font-serif font-medium text-text-main group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-text-muted mt-1 flex items-center gap-2">
                        {project.location}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 text-text-muted px-3 py-1 rounded-full mt-1">
                      {project.category}
                    </span>
                  </div>

                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Empty State */}
        {filteredProjects.length === 0 && (
            <div className="py-20 text-center">
                <p className="text-text-muted">No projects found in this category.</p>
                <button onClick={() => setFilter("All")} className="text-primary font-bold mt-2 hover:underline">Clear Filter</button>
            </div>
        )}

      </div>
    </div>
  );
}