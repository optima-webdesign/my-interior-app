"use client";
import Link from "next/link";
import { FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";

export default function ThankYou() {
  return (
    <div className="h-screen flex items-center justify-center bg-bg-main px-6 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full bg-white p-12 rounded-3xl shadow-2xl border border-border-light"
      >
        <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <FaCheckCircle className="text-6xl text-[#25D366]" />
        </div>
        
        <h1 className="text-4xl font-serif text-text-main mb-4">Request Received!</h1>
        
        <p className="text-text-muted mb-10 leading-relaxed text-lg">
          Thank you for trusting Aura Spaces. Our senior architect will review your requirements and call you within <strong className="text-text-main">24 hours</strong>.
        </p>
        
        <div className="flex flex-col gap-4">
          <Link 
            href="/" 
            className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all shadow-lg shadow-primary/20 uppercase tracking-widest text-sm"
          >
            Back to Home
          </Link>
          
          <Link 
            href="/gallery" 
            className="text-text-muted font-medium hover:text-primary transition-colors text-sm"
          >
            Browse Design Ideas while you wait →
          </Link>
        </div>
      </motion.div>
    </div>
  );
}