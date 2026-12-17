'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { UnderlinedField } from '@/components/ui/UnderlinedField';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  return (
    <section
      id="contact"
      aria-label="Contact Sunny Software Inc."
      className="bg-[#292929] flex items-center justify-center px-4 sm:px-6 py-16 sm:py-24 font-gilroy"
    >
      <div className="relative max-w-5xl w-full min-h-[540px] sm:min-h-[650px] rounded-[2rem] sm:rounded-[3.5rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.45)] border border-white/10 flex items-center justify-center">
        {/* Clear, Crisp Background Layer matching section dark tone */}
        <div className="absolute inset-0 z-0 bg-[#292929]">
          <Image
            src="/images/portfolio/ims.jpg"
            alt="Sunny Software workspace and healthcare platform"
            fill
            quality={95}
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-[#1E222A]/78" />
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[80%] bg-[#778DA9]/20 rounded-full blur-[140px] pointer-events-none" />
        </div>

        {/* Centered Form Content */}
        <div className="relative z-10 w-full max-w-xl mx-auto p-6 sm:p-12 md:p-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-3 uppercase tracking-wider font-primary leading-none">
                Let’s Talk
              </h2>

              <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto font-medium leading-relaxed">
                Ready to scale with Sunny Software? Send us a message and our team will respond within 24 hours.
              </p>
            </div>

            {isSuccess ? (
              <div aria-live="polite" className="space-y-4 text-white text-center">
                <p className="text-lg font-semibold text-[#7CC4FA]">
                  Request ready for {siteConfig.contact.email}.
                </p>
                <p className="text-sm text-slate-300">
                  Click below to open this inquiry directly in your email client, or call {siteConfig.contact.phone}.
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-2">
                  <a
                    href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                      `Project Inquiry from ${name}`,
                    )}&body=${encodeURIComponent(message)}`}
                    className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#292929] hover:bg-slate-200 transition-colors"
                  >
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSuccess(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-5">
                  <UnderlinedField
                    id="contact-name"
                    name="name"
                    label="Full Name"
                    placeholder="Amira Khan…"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <UnderlinedField
                    id="contact-email"
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="sales@sunnysoftwareinc.com…"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <UnderlinedField
                    id="contact-message"
                    name="message"
                    as="textarea"
                    rows={2}
                    label="Message"
                    placeholder="Tell us about your project…"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <div className="flex items-center justify-center gap-4 sm:gap-5 pt-4">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    aria-label="Send project request"
                    whileHover={{ scale: 1.1, rotate: -10 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white flex items-center justify-center cursor-pointer text-white hover:bg-white hover:text-[#292929] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ArrowDownRight size={32} className="sm:w-10 sm:h-10" strokeWidth={1.4} aria-hidden="true" />
                  </motion.button>

                  <div className="text-white">
                    <p className="text-base sm:text-lg font-bold uppercase font-primary tracking-wider">
                      {isSubmitting ? 'Sending…' : 'Send Request'}
                    </p>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
