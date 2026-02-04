"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  FaComments, FaRulerCombined, FaPencilRuler, FaCogs, 
  FaTools, FaFileContract, FaClipboardCheck, FaShieldAlt 
} from "react-icons/fa";

export default function Process() {
  const steps = [
    {
      id: 1,
      title: "Discovery",
      desc: "We meet to understand your lifestyle, budget, and taste. No sales pitch, just a genuine conversation about your needs and vision.",
      icon: <FaComments />,
    },
    {
      id: 2,
      title: "Layout & Budgeting",
      desc: "We create a 2D Furniture Layout and give you a detailed BOQ (Bill of Quantities). We freeze the budget here—no hidden costs later.",
      icon: <FaFileContract />,
    },
    {
      id: 3,
      title: "Design Visualization",
      desc: "See your home before it's built. We provide photorealistic 3D renders and help you select laminates, fabrics, and finishes.",
      icon: <FaPencilRuler />,
    },
    {
      id: 4,
      title: "Technical Drawings",
      desc: "Our architects generate 'Good For Construction' (GFC) drawings for electricians and plumbers to ensure 100% precision.",
      icon: <FaRulerCombined />,
    },
    {
      id: 5,
      title: "Factory Production",
      desc: "While civil work happens on-site, your furniture is manufactured in our Gujarat factory using German machinery.",
      icon: <FaCogs />,
    },
    {
      id: 6,
      title: "Assembly & Install",
      desc: "Our installation team assembles the furniture, handles electrical fittings, and ensures everything is aligned perfectly.",
      icon: <FaTools />,
    },
    {
      id: 7,
      title: "Quality Check (QC)",
      desc: "Before we hand over, our QC engineer checks every hinge, shutter, and switch. We perform a deep industrial cleaning of the site.",
      icon: <FaClipboardCheck />,
    },
    {
      id: 8,
      title: "Warranty & Handover",
      desc: "We hand over the keys along with a Warranty Certificate. Our relationship doesn't end here; we offer 5 years of service support.",
      icon: <FaShieldAlt />,
    },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-bg-main">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
           <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">How We Work</span>
           <h1 className="text-4xl md:text-5xl font-serif text-text-main mb-6">The 8-Step Journey</h1>
           <p className="text-text-muted text-lg">
             A transparent process from "Hello" to "Welcome Home". 
             We follow a strict timeline and keep you updated on WhatsApp every single week.
           </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border-light -translate-x-1/2"></div>

          {steps.map((step, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={step.id} 
              className={`relative flex items-center justify-between mb-16 md:mb-24 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              
              {/* Content Box */}
              <div className="w-full md:w-5/12">
                <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-primary/20 group">
                  <div className="flex justify-between items-start mb-6">
                     <div className="w-14 h-14 bg-bg-main rounded-2xl flex items-center justify-center text-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                       {step.icon}
                     </div>
                     <span className="text-6xl font-serif text-gray-100 group-hover:text-primary/10 transition-colors leading-none -mt-4 -mr-4">0{step.id}</span>
                  </div>
                  
                  <h3 className="text-2xl font-serif font-bold mb-3 text-text-main group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed text-base group-hover:text-text-main transition-colors">
                    {step.desc}
                  </p>
                </div>
              </div>

              {/* Center Dot (Desktop) */}
              <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center w-12 h-12 bg-bg-main border-4 border-white rounded-full z-10 shadow-md">
                 <div className="w-3 h-3 bg-primary rounded-full"></div>
              </div>
              
              {/* Mobile Connector Line (Left side) */}
              <div className="md:hidden absolute left-8 top-0 bottom-0 w-0.5 bg-border-light -z-10"></div>

              {/* Empty Spacer */}
              <div className="hidden md:block w-5/12"></div>

            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center bg-primary text-white py-16 rounded-3xl mx-auto max-w-5xl shadow-2xl shadow-primary/30 relative overflow-hidden">
            <div className="relative z-10">
               <h2 className="text-3xl md:text-4xl font-serif mb-4">Ready to start Step 1?</h2>
               <p className="mb-8 opacity-90 text-lg">Book a free discovery call with our senior architect.</p>
               <Link 
                 href="/consultation"
                 className="inline-block bg-white text-primary px-10 py-4 font-bold rounded-full hover:bg-emerald-50 transition-all transform hover:-translate-y-1 shadow-xl"
               >
                 Start Discovery Call
               </Link>
            </div>
            {/* Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        </div>

      </div>
    </div>
  );
}