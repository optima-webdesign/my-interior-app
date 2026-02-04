"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { BLOG_POSTS } from "@/lib/data";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowLeft, FiClock, FiUser } from "react-icons/fi";

export default function JournalPost() {
  const params = useParams();
  
  // Find Post by ID
  const post = BLOG_POSTS.find((p) => p.id === Number(params.id));

  // 404 Handling if post not found
  if (!post) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-bg-main px-4 text-center">
        <h1 className="text-4xl font-serif text-text-main mb-4">Article Not Found</h1>
        <Link href="/journal" className="text-primary underline font-bold">Back to Journal</Link>
      </div>
    );
  }

  // Scroll Progress Bar Logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <article className="bg-white min-h-screen">
      
      {/* 🟢 Sticky Reading Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1.5 bg-primary origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <div className="pt-32 pb-10 px-6 max-w-4xl mx-auto text-center">
        <Link href="/journal" className="inline-flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest mb-8">
          <FiArrowLeft /> Back to Journal
        </Link>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-serif text-text-main leading-tight mb-8"
        >
          {post.title}
        </motion.h1>

        {/* Metadata */}
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 text-sm text-text-muted border-t border-b border-border-light py-4">
          <span className="flex items-center gap-2"><FiUser className="text-primary"/> Aura Editorial</span>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span className="flex items-center gap-2"><FiClock className="text-primary"/> 5 min read</span>
        </div>
      </div>

      {/* Main Image */}
      <div className="w-full h-[40vh] md:h-[60vh] relative overflow-hidden mb-16">
        <Image 
          src={post.image} 
          alt={post.title} 
          fill 
          className="object-cover"
          priority
        />
      </div>

      {/* Content Area */}
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-12 gap-12 pb-20">
        
        {/* Sticky Sidebar (Share Buttons) */}
        <div className="md:col-span-2 hidden md:block">
          <div className="sticky top-32 flex flex-col gap-6 items-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Share</span>
            <SocialButton icon={<FaWhatsapp />} />
            <SocialButton icon={<FaLinkedinIn />} />
            <SocialButton icon={<FaFacebookF />} />
          </div>
        </div>

        {/* Main Article Text */}
        <div className="md:col-span-8">
          <div className="prose prose-lg prose-slate max-w-none 
            prose-headings:font-serif prose-headings:text-text-main 
            prose-p:text-text-muted prose-p:leading-loose
            prose-a:text-primary hover:prose-a:text-emerald-800
            prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-gray-50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:italic
            prose-img:rounded-xl prose-img:shadow-lg"
          >
            {/* Excerpt as Intro */}
            <p className="lead text-xl md:text-2xl font-serif text-text-main italic mb-8">
              {post.excerpt}
            </p>

            {/* --- AUTO GENERATED CONTENT (Since your data only has excerpts) --- */}
            {/* Real project mein aap 'post.content' use karenge */}
            
            <p>
              When designing a home, most people focus on the aesthetics—the colors, the fabrics, and the finishes. However, the true essence of a luxury home lies in its functionality and the quality of the unseen materials.
            </p>
            
            <h3>The Science of Space</h3>
            <p>
              Space planning is the backbone of interior design. Whether it is a compact <strong>2BHK in Mumbai</strong> or a sprawling <strong>Villa in Ahmedabad</strong>, the placement of furniture dictates the flow of energy.
            </p>

            <blockquote>
              "Design is not just what it looks like and feels like. Design is how it works." — Steve Jobs
            </blockquote>

            <h3>Material Matters</h3>
            <p>
              We always recommend investing in core materials. Using <strong>Boiling Water Proof (BWP)</strong> plywood for kitchens and bathrooms is non-negotiable. It ensures longevity and protects your investment from termite attacks and water damage.
            </p>
            
            <ul>
              <li><strong>Lighting:</strong> Layer your lighting with ambient, task, and accent lights.</li>
              <li><strong>Flooring:</strong> Italian marble adds value, but high-end vitrified tiles are easier to maintain.</li>
              <li><strong>Hardware:</strong> Soft-close hinges are a small detail that screams luxury.</li>
            </ul>

            <div className="my-10 p-6 bg-primary-soft/30 rounded-xl border border-primary/20">
               <h4 className="text-primary font-bold mb-2 m-0">Pro Tip:</h4>
               <p className="text-sm m-0 text-text-main">
                 Always keep a 15% buffer in your budget for unforeseen civil changes during renovation.
               </p>
            </div>

            <p>
              Ready to transform your space? Contact our design team for a consultation.
            </p>
          </div>
          
          {/* Author Box */}
          <div className="mt-16 p-8 bg-gray-50 rounded-2xl flex items-center gap-6 border border-gray-100">
             <div className="w-16 h-16 rounded-full bg-gray-300 overflow-hidden relative shrink-0">
               {/* Placeholder Avatar */}
               <Image src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" fill className="object-cover" alt="Author"/>
             </div>
             <div>
               <h4 className="font-serif font-bold text-lg text-text-main">Aura Design Team</h4>
               <p className="text-sm text-text-muted">Curating timeless spaces for the modern Indian family.</p>
             </div>
          </div>
        </div>

      </div>
    </article>
  );
}

function SocialButton({ icon }) {
  return (
    <button className="w-10 h-10 rounded-full border border-border-light text-text-muted flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
      {icon}
    </button>
  );
}