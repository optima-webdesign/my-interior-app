"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BLOG_POSTS } from "@/lib/data"; // Data import
import { FiArrowUpRight, FiCalendar } from "react-icons/fi";

export default function Journal() {
  return (
    <main className="bg-bg-main min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-20 border-b border-border-light pb-8 flex flex-col md:flex-row justify-between items-end">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">The Journal</span>
            <h1 className="text-5xl md:text-7xl font-serif text-text-main">Insights</h1>
          </div>
          <p className="text-text-muted max-w-md text-right mt-4 md:mt-0">
            Expert advice on cost, materials, and design trends for the Indian homeowner.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {BLOG_POSTS.map((post, index) => (
            <JournalCard key={post.id} post={post} index={index} />
          ))}
        </div>

      </div>
    </main>
  );
}

function JournalCard({ post, index }) {
  // First article will be bigger (Featured)
  const isFeatured = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`group cursor-pointer flex flex-col ${isFeatured ? "lg:col-span-2 md:col-span-2" : "col-span-1"}`}
    >
      <Link href={`/journal/${post.id}`} className="block w-full h-full">
        {/* Image Container */}
        <div className={`relative w-full rounded-2xl overflow-hidden mb-6 ${isFeatured ? "h-[450px]" : "h-[300px]"}`}>
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
          
          {/* Floating Icon */}
          <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
            <FiArrowUpRight className="text-text-main" />
          </div>
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-text-muted">
            <span className="flex items-center gap-1"><FiCalendar className="text-primary"/> {post.date}</span>
          </div>
          
          <h2 className={`font-serif text-text-main group-hover:text-primary transition-colors leading-tight ${isFeatured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"}`}>
            {post.title}
          </h2>
          
          <p className="text-text-muted line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>
          
          <span className="text-primary font-bold text-sm mt-2 border-b border-primary w-max pb-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            Read Full Article
          </span>
        </div>
      </Link>
    </motion.div>
  );
}