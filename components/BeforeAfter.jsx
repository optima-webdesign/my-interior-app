"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { FaArrowsAltH } from "react-icons/fa";

export default function BeforeAfter({ before, after, label }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  // Handle Mouse Move
  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e) => handleMove(e.clientX);
  const handleTouchMove = (e) => handleMove(e.touches[0].clientX);

  return (
    <div className="mb-12">
      {label && <h3 className="text-2xl font-serif font-bold mb-6 text-center text-text-main">{label}</h3>}
      
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative w-full h-[300px] md:h-[500px] cursor-col-resize overflow-hidden rounded-2xl shadow-2xl group select-none"
      >
        {/* Background Image (AFTER) */}
        <Image 
          src={after} 
          alt="After Design" 
          fill 
          className="object-cover" 
          priority 
        />
        
        {/* Foreground Image (BEFORE) - Clipped */}
        <div 
          className="absolute inset-0 w-full h-full overflow-hidden" 
          style={{ width: `${sliderPosition}%` }}
        >
          <Image 
            src={before} 
            alt="Before Site" 
            fill 
            className="object-cover" 
          />
          {/* Right Border Line */}
          <div className="absolute top-0 right-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-transparent z-20 flex items-center justify-center"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-xl border-2 border-white transform hover:scale-110 transition-transform">
            <FaArrowsAltH />
          </div>
        </div>

        {/* Labels (Emerald Theme) */}
        <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md text-white px-4 py-1.5 text-xs font-bold rounded-full uppercase tracking-widest pointer-events-none border border-white/20">
          Before
        </div>
        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md text-primary px-4 py-1.5 text-xs font-bold rounded-full uppercase tracking-widest shadow-lg pointer-events-none">
          After
        </div>
      </div>
    </div>
  );
}