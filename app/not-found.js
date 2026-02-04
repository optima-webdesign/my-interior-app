"use client";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-bg-main px-6 relative overflow-hidden">
      
      {/* Background Decor (Subtle Glow) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 text-center">
        {/* Massive Editorial Number */}
        <h1 className="text-[10rem] md:text-[18rem] font-serif font-bold text-primary/5 leading-none select-none">
          404
        </h1>
        
        <div className="-mt-12 md:-mt-24">
          <h2 className="text-3xl md:text-5xl font-serif text-text-main mb-6">
            This Room Doesn't Exist
          </h2>
          <p className="text-text-muted text-lg mb-10 max-w-md mx-auto leading-relaxed">
            It seems you've wandered into an unbuilt space. Let's guide you back to the finished interiors.
          </p>
          
          <Link 
            href="/" 
            className="inline-block bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-800 transition-all shadow-xl shadow-primary/20 hover:scale-105 transform duration-300"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}