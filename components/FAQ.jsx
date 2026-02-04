"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";

const FAQS = [
  {
    question: "Do you charge a design fee?",
    answer: "Yes, we charge a nominal design fee which is 100% adjustable against the final project value if you execute the project with us."
  },
  {
    question: "What is the estimated cost for a 3BHK in Ahmedabad?",
    answer: "For a premium finish (including false ceiling, modular kitchen, and furniture), budgets typically start from ₹12 Lakhs and go up to ₹25 Lakhs depending on material selection."
  },
  {
    question: "Do you provide a warranty?",
    answer: "Absolutely. We provide a 10-year warranty on Hettich/Hafele hardware and a 5-year service warranty on plywood against borer/termite attacks."
  },
  {
    question: "Can I customize the furniture sizes?",
    answer: "Yes! Unlike online stores, we manufacture everything in our own factory. You can customize the length, fabric, and polish of every single item."
  },
  {
    question: "How long does a turnkey project take?",
    answer: "A standard 3BHK takes 45-60 days from design finalization to handover. We pay a penalty of ₹1,000/day if we delay beyond the agreed date."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0); // Open first one by default

  return (
    <section className="py-24 bg-white" data-scroll-section>
      <div className="container mx-auto px-6 max-w-3xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-3 block">Common Questions</span>
          <h2 className="text-3xl md:text-5xl font-serif text-text-main mb-6">Everything you need to know</h2>
          <p className="text-text-muted text-lg">
            Transparency is our core value. Here are answers to what clients ask us most.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div 
                key={index} 
                className={`border border-border-light rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "bg-bg-main shadow-sm border-primary/30" : "bg-white hover:border-primary/20"
                }`}
              >
                <button
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="w-full flex justify-between items-center p-6 text-left cursor-pointer group"
                >
                  <span className={`text-lg font-medium transition-colors duration-300 ${
                    isOpen ? "text-primary" : "text-text-main group-hover:text-primary"
                  }`}>
                    {faq.question}
                  </span>
                  
                  {/* Rotating Icon */}
                  <span className={`p-2 rounded-full border transition-all duration-300 flex items-center justify-center ${
                    isOpen 
                      ? "rotate-45 border-primary text-primary bg-primary/10" 
                      : "border-border-light text-text-muted group-hover:border-primary group-hover:text-primary"
                  }`}>
                    <FaPlus className="text-sm" />
                  </span>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-text-muted leading-relaxed border-t border-border-light/50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}