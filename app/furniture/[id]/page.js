"use client";
import { useState, useEffect, use } from "react"; // 'use' import kiya Next.js 15 ke liye
import Image from "next/image";
import Link from "next/link";
import { FURNITURE_ITEMS } from "@/lib/data";
import { FaWhatsapp, FaArrowLeft, FaRulerCombined, FaLayerGroup, FaShieldAlt, FaTruck } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

// Next.js 15 mein params Promise hota hai, isliye hum 'useParams' hook prefer karte hain client components ke liye
import { useParams } from "next/navigation";

export default function FurnitureDetail() {
  const params = useParams(); // Hook use kar rahe hain taaki Promise ka jhanjhat na ho
  const [activeImage, setActiveImage] = useState("");
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // ID se product dhundo
    if (params?.id) {
      const foundProduct = FURNITURE_ITEMS.find((p) => p.id === Number(params.id));
      setProduct(foundProduct);
      if (foundProduct) {
        setActiveImage(foundProduct.images[0]);
      }
    }
  }, [params]);

  // Loading State (Jab tak product na mile)
  if (!product && !params) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }

  // Not Found State
  if (params && !product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4 bg-white">
        <h2 className="text-2xl font-serif text-gray-800">Product Not Found</h2>
        <Link href="/furniture" className="text-emerald-700 underline font-bold">Back to Collection</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumb */}
        <Link href="/furniture" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-emerald-700 mb-8 transition-colors">
          <FaArrowLeft /> Back to Collection
        </Link>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* --- LEFT: INTERACTIVE GALLERY --- */}
          <div>
            {/* Main Image Area */}
            <div className="relative h-[400px] md:h-[550px] w-full rounded-2xl overflow-hidden shadow-lg mb-6 bg-gray-100 border border-gray-100">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-full w-full"
                >
                  {activeImage && (
                    <Image 
                      src={activeImage} 
                      alt={product?.name || "Product"} 
                      fill 
                      className="object-cover"
                      priority
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Thumbnails (CLICKABLE) */}
            <div className="grid grid-cols-4 gap-4">
              {product?.images.map((img, index) => (
                <div 
                  key={index} 
                  onClick={() => setActiveImage(img)} // 👈 YE LINE PHOTO CHANGE KAREGI
                  className={`relative h-20 md:h-24 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 border-2 ${
                    activeImage === img ? "border-emerald-700 opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`View ${index + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* --- RIGHT: PRODUCT INFO --- */}
          <div className="sticky top-32">
             <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs mb-2 block">{product?.category}</span>
             <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4 leading-tight">{product?.name}</h1>
             <p className="text-3xl text-gray-900 font-medium mb-8 border-b border-gray-200 pb-6">
               {product?.price} <span className="text-sm text-gray-400 font-normal align-middle ml-2">+ Taxes</span>
             </p>

             <p className="text-gray-600 leading-relaxed text-lg mb-10">
               {product?.desc}
             </p>

             <div className="bg-gray-50 p-6 rounded-2xl mb-10 border border-gray-100">
               <h4 className="font-bold text-gray-900 mb-4">Why this piece?</h4>
               <ul className="space-y-3">
                 <li className="flex items-center gap-3 text-sm text-gray-600">
                    <FaRulerCombined className="text-emerald-700"/> Customizable Dimensions
                 </li>
                 <li className="flex items-center gap-3 text-sm text-gray-600">
                    <FaLayerGroup className="text-emerald-700"/> Premium Grade Materials
                 </li>
                 <li className="flex items-center gap-3 text-sm text-gray-600">
                    <FaShieldAlt className="text-emerald-700"/> 5-Year Warranty
                 </li>
                 <li className="flex items-center gap-3 text-sm text-gray-600">
                    <FaTruck className="text-emerald-700"/> Pan-India Delivery
                 </li>
               </ul>
             </div>

             {/* CTA Buttons */}
             <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={`https://wa.me/917778881864?text=Hi, I am interested in ${product?.name}`}
                  target="_blank"
                  className="flex-1 bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#1ebc57] transition-colors shadow-lg shadow-green-100"
                >
                  <FaWhatsapp className="text-xl" /> Chat on WhatsApp
                </a>
                <Link 
                  href="/consultation" 
                  className="flex-1 bg-gray-900 text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-black transition-colors"
                >
                  Book Store Visit
                </Link>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}