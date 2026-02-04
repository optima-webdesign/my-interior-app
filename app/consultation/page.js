"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { COMPANY, PACKAGES, SERVICES } from "@/lib/data";
import { FaCheckCircle, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaArrowRight, FaClock } from "react-icons/fa";

export default function Consultation() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    propertyType: "",
    area: "",
    interest: "",
    message: ""
  });

  // Dynamic Options (Safe Check)
  const serviceOptions = SERVICES ? SERVICES.map(s => s.title) : [];
  const packageOptions = PACKAGES ? PACKAGES.map(p => `${p.name} (${p.price})`) : [];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // --- SIMULATED SUCCESS ---
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-bg-main px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-[2rem] shadow-2xl text-center max-w-lg w-full border border-gray-100"
        >
          <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8">
             <FaCheckCircle className="text-6xl text-emerald-600" />
          </div>
          <h2 className="text-4xl font-serif text-text-main mb-4">Request Received</h2>
          <p className="text-text-muted mb-10 leading-relaxed text-lg">
            Thank you, <strong>{formData.name}</strong>. <br/>
            Our senior architect will review your requirement and contact you at <strong>{formData.phone}</strong> within 24 hours.
          </p>
          
          <div className="flex flex-col gap-4">
             <a href="/" className="bg-primary text-white py-4 rounded-xl font-bold hover:bg-emerald-800 transition-colors tracking-widest text-sm uppercase">
               Back to Home
             </a>
             <button 
               onClick={() => { setIsSuccess(false); setFormData({ name: "", phone: "", propertyType: "", area: "", interest: "", message: "" }); }}
               className="text-gray-400 font-bold hover:text-primary py-2 text-xs uppercase tracking-widest"
             >
               Submit Another Request
             </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-main pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-7xl">
        
        {/* PAGE HEADER */}
        <div className="mb-16 md:mb-24">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-4 block"
           >
             Consultation
           </motion.span>
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-5xl md:text-7xl font-serif text-text-main mb-6 leading-tight"
           >
             Let's Build <br/> Your Dream.
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="text-text-muted text-lg max-w-2xl leading-relaxed"
           >
             Get a detailed cost estimate, material guidance, and layout ideas from our experts. 
             Site visits are charged at <span className="text-text-main font-bold">₹1,000</span> (fully adjustable in the final bill).
           </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: CONTACT CARD (Sticky on Desktop) */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 order-2 lg:order-1">
             <div className="bg-[#0F172A] text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                {/* Decorative Blur */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500 rounded-full opacity-20 blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                <h3 className="text-2xl font-serif mb-2 relative z-10">Direct Contact</h3>
                <p className="text-gray-400 text-sm mb-10 relative z-10">Skip the form? We are available.</p>
                
                <div className="space-y-8 relative z-10">
                   <ContactItem 
                      icon={<FaPhoneAlt />} 
                      label="Call Support" 
                      value={COMPANY?.phone || "+91 98765 43210"} 
                      href={`tel:${COMPANY?.phone}`} 
                   />
                   <ContactItem 
                      icon={<FaWhatsapp />} 
                      label="WhatsApp Chat" 
                      value="Start Chat" 
                      href={`https://wa.me/${(COMPANY?.phone || "").replace(/[^0-9]/g, "")}`} 
                   />
                   <ContactItem 
                      icon={<FaEnvelope />} 
                      label="Email Us" 
                      value={COMPANY?.email || "hello@aura.com"} 
                      href={`mailto:${COMPANY?.email}`} 
                   />
                   
                   <div className="h-px bg-white/10 my-8"></div>

                   <ContactItem 
                      icon={<FaClock />} 
                      label="Working Hours" 
                      value="Mon - Sat: 10AM - 7PM" 
                   />
                   <ContactItem 
                      icon={<FaMapMarkerAlt />} 
                      label="Studio" 
                      value={COMPANY?.address || "Ahmedabad, Gujarat"} 
                   />
                </div>
             </div>
          </div>

          {/* RIGHT COLUMN: THE FORM */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
               <h3 className="text-2xl font-serif text-text-main mb-8">Project Details</h3>
               
               <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Name & Phone */}
                  <div className="grid md:grid-cols-2 gap-8">
                     <InputGroup label="Full Name" name="name" type="text" placeholder="John Doe" value={formData.name} onChange={handleInputChange} required />
                     <InputGroup label="Phone Number" name="phone" type="tel" placeholder="+91 90000..." value={formData.phone} onChange={handleInputChange} required />
                  </div>

                  {/* Property Details */}
                  <div className="grid md:grid-cols-2 gap-8">
                     <SelectGroup 
                        label="Property Type" 
                        name="propertyType" 
                        value={formData.propertyType} 
                        onChange={handleInputChange}
                        options={["2 BHK Apartment", "3 BHK Apartment", "4 BHK / Villa", "Office Space", "Restaurant / Cafe"]}
                     />
                     <InputGroup label="Carpet Area (sq ft)" name="area" type="number" placeholder="e.g. 1200" value={formData.area} onChange={handleInputChange} />
                  </div>

                  {/* Interest */}
                  <div>
                     <label className="block text-xs font-bold uppercase text-gray-400 mb-3 tracking-wider ml-1">I am interested in</label>
                     <div className="relative">
                        <select 
                           name="interest"
                           value={formData.interest}
                           onChange={handleInputChange}
                           className="w-full bg-bg-main border-0 p-5 rounded-2xl focus:ring-2 focus:ring-primary text-text-main font-medium appearance-none transition-all"
                        >
                           <option value="">Select Service...</option>
                           <optgroup label="Complete Packages">
                              {packageOptions.map((pkg, i) => <option key={i}>{pkg}</option>)}
                           </optgroup>
                           <optgroup label="Individual Services">
                              {serviceOptions.map((svc, i) => <option key={i}>{svc}</option>)}
                           </optgroup>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-primary">
                           <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                     </div>
                  </div>

                  {/* Message */}
                  <div>
                     <label className="block text-xs font-bold uppercase text-gray-400 mb-3 tracking-wider ml-1">Additional Details</label>
                     <textarea 
                        name="message"
                        rows="4" 
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full bg-bg-main border-0 p-5 rounded-2xl focus:ring-2 focus:ring-primary text-text-main font-medium resize-none placeholder:text-gray-400 transition-all" 
                        placeholder="Tell us about your timeline, design preferences, or specific requirements..."
                     ></textarea>
                  </div>

                  {/* Submit */}
                  <div className="pt-4">
                     <motion.button 
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        disabled={isSubmitting}
                        className="w-full bg-primary text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/20 hover:bg-emerald-800 transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3 disabled:opacity-70"
                     >
                        {isSubmitting ? "Processing Request..." : <>Schedule Consultation <FaArrowRight/></>}
                     </motion.button>
                     <p className="text-xs text-gray-400 text-center mt-4 flex items-center justify-center gap-2">
                        <FaCheckCircle className="text-emerald-500"/> Zero Spam Policy. Your data is secure.
                     </p>
                  </div>

               </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- MODERN SUB-COMPONENTS ---

function InputGroup({ label, name, type, placeholder, value, onChange, required }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase text-gray-400 mb-3 tracking-wider ml-1">{label}</label>
      <input 
        required={required} 
        type={type} 
        name={name}
        value={value}
        onChange={onChange}
        className="w-full bg-bg-main border-0 p-5 rounded-2xl focus:ring-2 focus:ring-primary text-text-main font-medium placeholder:text-gray-400 transition-all" 
        placeholder={placeholder} 
      />
    </div>
  );
}

function SelectGroup({ label, name, value, onChange, options }) {
   return (
      <div>
         <label className="block text-xs font-bold uppercase text-gray-400 mb-3 tracking-wider ml-1">{label}</label>
         <div className="relative">
            <select 
               name={name}
               value={value}
               onChange={onChange}
               className="w-full bg-bg-main border-0 p-5 rounded-2xl focus:ring-2 focus:ring-primary text-text-main font-medium appearance-none transition-all"
            >
               <option value="">Select Option</option>
               {options.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-primary">
               <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
         </div>
      </div>
   )
}

function ContactItem({ icon, label, value, href }) {
  const content = (
    <div className="flex items-center gap-5 group cursor-pointer">
      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-emerald-300 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 border border-white/10">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-white/50 uppercase font-bold tracking-widest mb-0.5">{label}</p>
        <p className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors leading-tight">{value}</p>
      </div>
    </div>
  );

  return href ? <a href={href} target={href.startsWith('http') ? "_blank" : "_self"}>{content}</a> : <div>{content}</div>;
}