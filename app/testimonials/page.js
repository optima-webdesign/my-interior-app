"use client";
import { useState } from "react";
import Image from "next/image";
import { FaStar, FaQuoteLeft, FaGoogle } from "react-icons/fa";

// Reviews Data
const REVIEWS = [
  {
    id: 1,
    name: "Dr. Anjali Mehta",
    city: "Ahmedabad",
    text: "I was worried about hidden costs, but Aura Spaces stuck to the quote exactly. The modular kitchen finish is better than what I saw in Italy. Highly professional team.",
    rating: 5,
    image: "/anjali-mehta.jpg",
  },
  {
    id: 2,
    name: "Rajesh Patel",
    city: "Vadodara",
    text: "They handled everything from civil work to curtains. My office looks like a Fortune 500 company headquarters now. The timeline was delayed by 1 week, but they informed me in advance.",
    rating: 4,
    image: "/rajesh-patel.jpg",
  },
  {
    id: 3,
    name: "Sneha & Amit",
    city: "GIFT City",
    text: "We wanted a minimal home, and they respected our taste instead of pushing expensive decor. The 3D designs were 99% accurate to the final result.",
    rating: 5,
    image: "/sneha-amit.jpg",
  },
];

export default function Testimonials() {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-bg-main">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Client Stories</span>
          <h1 className="text-4xl md:text-5xl font-serif text-text-main mb-6">Don't just take our word for it</h1>
          <div className="flex items-center justify-center gap-3">
            <span className="text-3xl font-bold text-text-main">4.9</span>
            <div className="flex text-[#FBBF24] text-xl"><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/></div>
            <span className="text-text-muted text-sm">(120+ Google Reviews)</span>
          </div>
        </div>

        {/* Before / After Showcase */}
        <div className="max-w-6xl mx-auto mb-32">
          <div className="text-center mb-10">
             <h2 className="text-2xl font-serif text-text-main">The Transformation</h2>
             <p className="text-text-muted text-sm">Drag the slider to see the magic.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
             <BeforeAfterCard 
                label="The Sharma Residence - Living Room"
                before="/before-living-room.png"
                after="/after-living-room.png"
             />
             <BeforeAfterCard 
                label="TechSpace Office - Reception"
                before="/before-office.png" 
                after="/after-office.png"
             />
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-border-light hover:shadow-xl transition-all duration-300 relative group">
              <FaQuoteLeft className="absolute top-8 left-8 text-4xl text-primary/10 -z-0 group-hover:text-primary/20 transition-colors" />
              
              <div className="relative z-10 pt-4">
                <p className="text-text-muted mb-8 italic leading-relaxed text-lg">"{review.text}"</p>
                
                <div className="flex items-center gap-4 border-t border-border-light pt-6">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                    <Image src={review.image} alt={review.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main text-sm">{review.name}</h4>
                    <p className="text-xs text-text-muted">{review.city}</p>
                  </div>
                  <div className="ml-auto flex text-[#FBBF24] text-xs">
                      {[...Array(review.rating)].map((_,i) => <FaStar key={i} />)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <a 
            href="#" 
            className="inline-flex items-center gap-2 text-text-muted font-bold hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
          >
            <FaGoogle /> Read all reviews on Google Maps
          </a>
        </div>

      </div>
    </div>
  );
}

// Reusable Component for Before/After Logic
function BeforeAfterCard({ label, before, after }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  return (
    <div>
        <div 
            className="relative w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden cursor-col-resize select-none shadow-lg"
            onMouseMove={handleMove}
            onTouchMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
                setSliderPosition((x / rect.width) * 100);
            }}
        >
            <Image src={after} alt="After" fill className="object-cover" />
            <div className="absolute top-4 right-4 bg-white/80 backdrop-blur text-xs font-bold px-2 py-1 rounded text-text-main">AFTER</div>

            <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPosition}%` }}>
                <Image src={before} alt="Before" fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded">BEFORE</div>
            </div>

            <div className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize z-30 shadow-[0_0_10px_rgba(0,0,0,0.5)]" style={{ left: `${sliderPosition}%` }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <div className="flex gap-0.5">
                        <div className="w-0.5 h-3 bg-gray-400" />
                        <div className="w-0.5 h-3 bg-gray-400" />
                    </div>
                </div>
            </div>
        </div>
        <p className="text-center text-sm font-bold text-text-main mt-4">{label}</p>
    </div>
  );
}