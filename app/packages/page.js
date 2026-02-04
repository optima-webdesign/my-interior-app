"use client";
import { PACKAGES } from "@/lib/data"; 
import Link from "next/link";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export default function Packages() {
  return (
    <div className="pt-32 pb-20 bg-bg-main min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Offerings</span>
          <h1 className="text-4xl md:text-5xl font-serif text-text-main font-bold mb-4">Transparent Pricing</h1>
          <p className="text-text-muted text-lg">
            No "estimates" that change later. Choose a tier that fits your lifestyle. 
            <br className="hidden md:block" />
            Prices indicative for a standard 3BHK (1200-1500 sq ft).
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto items-start">
          {PACKAGES.map((pkg, index) => {
             // Logic to highlight the middle package (Premium)
             const isPopular = index === 1;

             return (
              <div 
                key={index} 
                className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 ${
                  isPopular 
                    ? 'bg-white shadow-2xl scale-105 z-10 border-2 border-primary' 
                    : 'bg-white shadow-sm border border-border-light hover:shadow-xl'
                }`}
              >
                {isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-6 py-1.5 text-xs font-bold rounded-full uppercase tracking-widest shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="mb-8 text-center md:text-left">
                  <h3 className="text-2xl font-serif font-bold text-text-main">{pkg.name}</h3>
                  <div className="mt-4 flex items-baseline justify-center md:justify-start">
                    <span className={`text-3xl font-bold tracking-tight ${isPopular ? 'text-primary' : 'text-text-main'}`}>
                        {pkg.price}
                    </span>
                  </div>
                  <p className="text-text-muted text-xs mt-2 uppercase tracking-wide">Plus 18% GST</p>
                </div>

                {/* Feature List */}
                <ul className="flex-1 space-y-5 mb-10">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <FaCheckCircle className={`flex-shrink-0 w-5 h-5 mt-0.5 ${isPopular ? 'text-primary' : 'text-text-muted/50'}`} />
                      <span className="ml-3 text-text-main text-sm font-medium leading-relaxed">{feature}</span>
                    </li>
                  ))}
                  
                  {/* FOMO for Essential Package (Index 0) */}
                  {index === 0 && (
                     <>
                       <li className="flex items-start opacity-40">
                          <FaTimesCircle className="flex-shrink-0 w-5 h-5 mt-0.5 text-gray-300" />
                          <span className="ml-3 text-text-muted text-sm line-through">Italian Marble Flooring</span>
                       </li>
                       <li className="flex items-start opacity-40">
                          <FaTimesCircle className="flex-shrink-0 w-5 h-5 mt-0.5 text-gray-300" />
                          <span className="ml-3 text-text-muted text-sm line-through">Smart Automation</span>
                       </li>
                     </>
                  )}
                </ul>

                <Link 
                  href="/consultation"
                  className={`w-full block text-center py-4 rounded-xl font-bold transition-all uppercase tracking-widest text-sm ${
                    isPopular 
                      ? 'bg-primary text-white hover:bg-emerald-800 shadow-lg shadow-primary/30' 
                      : 'bg-bg-main text-text-main hover:bg-text-main hover:text-white'
                  }`}
                >
                  Select {pkg.name}
                </Link>
              </div>
            );
          })}
        </div>

        {/* Custom Quote Section */}
        <div className="mt-20 bg-white p-10 rounded-2xl text-center border border-dashed border-border-light max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif text-text-main mb-3">Need something bespoke?</h3>
            <p className="text-text-muted mb-8 max-w-xl mx-auto">
                Your home is unique. If these packages don't fit your vision, we can create a completely custom Bill of Quantities (BoQ) for you.
            </p>
            <Link href="/consultation" className="text-primary font-bold hover:underline text-lg">
                Book a Custom Consultation &rarr;
            </Link>
        </div>

      </div>
    </div>
  );
}