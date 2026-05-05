'use client'
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, MoveDownRight } from 'lucide-react';

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <section className="bg-[#0a0a0a] flex items-center justify-center px-6 py-12 font-gilroy">
      <div className="relative max-w-5xl w-full h-[650px] rounded-[3.5rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">

        {/* --- BACKGROUND LAYER --- */}
        <div className="absolute inset-0 z-0 bg-[#0a0a0a]">
          
          {/* Blurred Image */}
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop" 
            alt="Minimalist Workspace" 
            className="w-full h-full object-cover scale-110 blur-sm opacity-70"
          />

          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Softer Glow Effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-[20%] -left-[10%] w-[80%] h-[90%] bg-[#778DA9]/20 rounded-full blur-[140px]" />
            <div className="absolute top-[40%] right-[0%] w-[50%] h-[60%] bg-[#4A5D74]/15 rounded-full blur-[120px]" />
          </div>

          {/* Grain */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay">
            <svg width="100%" height="100%">
              <filter id="grain">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect width="100%" height="100%" filter="url(#grain)" />
            </svg>
          </div>

          {/* Subtle gradient for text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        </div>

        {/* --- FORM CONTENT --- */}
        <div className="relative z-10 h-full grid grid-cols-12 items-center p-8 md:p-16">
          <div className="col-span-12 md:col-span-7 lg:col-span-6">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-4xl md:text-6xl font-black text-white mb-3 uppercase tracking-wider font-quantify leading-none">
                Let's Talk
              </h2>

              <p className="text-slate-400 mb-10 text-base max-w-sm font-medium opacity-90 leading-relaxed">
                Ready to elevate your digital presence? Send us a message and we'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="space-y-5">
                  <UnderlinedInput label="Full Name" placeholder="Mason Reed" />
                  <UnderlinedInput label="Email Address" placeholder="mason@elevatex.com" type="email" />

                  {/* Message */}
                  <div className="relative border-b border-white/10 pb-2 group">
                    <label className="text-[10px] uppercase tracking-widest text-[#778DA9] font-bold block mb-1">
                      Message
                    </label>
                    <textarea 
                      rows={2}
                      placeholder="Project details..."
                      className="w-full bg-transparent text-white outline-none pt-1 placeholder:text-white/20 resize-none focus:placeholder:text-white/40"
                    />
                    <motion.div 
                      className="absolute bottom-0 left-0 h-[2px] bg-[#778DA9] w-0 group-focus-within:w-full transition-all duration-500 shadow-[0_0_8px_#778DA9]"
                    />
                  </div>
                </div>

                {/* Submit */}
               <div className="flex items-center gap-5 pt-4">
  <button 
    type="submit"
    disabled={isSubmitting}
    className="w-18 h-18 rounded-full border border-white/20 flex items-center justify-center 
    text-white transition-all duration-300 cursor-pointer
    hover:border-[#778DA9] hover:text-[#778DA9]"
  >
    <AnimatePresence mode="wait">
      {isSuccess ? (
        <motion.div
          key="success"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          <Check size={26} strokeWidth={3} />
        </motion.div>
      ) : (
        <motion.div
          key="arrow"
          animate={isSubmitting ? { rotate: 360 } : { rotate: 0 }}
          transition={isSubmitting ? { repeat: Infinity, duration: 1, ease: "linear" } : {}}
        >
          <MoveDownRight size={26} strokeWidth={1.5} />
        </motion.div>
      )}
    </AnimatePresence>
  </button>

  <div className="text-white">
    <p className="text-lg font-bold uppercase font-quantify tracking-wider">
      Send Request
    </p>
  </div>
</div>

              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const UnderlinedInput = ({ label, placeholder, type = "text" }) => (
  <div className="relative border-b border-white/10 pb-2 group">
    <label className="text-[10px] uppercase tracking-widest text-[#778DA9] font-bold block mb-1">
      {label}
    </label>
    <input 
      type={type}
      placeholder={placeholder}
      className="w-full bg-transparent text-white outline-none pt-1 placeholder:text-white/10 focus:placeholder:text-white/30"
    />
    <motion.div 
      className="absolute bottom-0 left-0 h-[2px] bg-[#778DA9] w-0 group-focus-within:w-full transition-all duration-500 shadow-[0_0_8px_#778DA9]"
    />
  </div>
);

export default ContactForm;