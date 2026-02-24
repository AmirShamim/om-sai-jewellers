import React from 'react';
import { motion } from 'motion/react';
import { Star, Sparkles, Gem } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export default function JewelryHeroSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury Jewelry"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/90 via-[#0A0A0A]/70 to-[#0A0A0A] pointer-events-none" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-16 pt-20 pb-24">
        {/* Text Content */}
        <motion.div
          className="w-full lg:w-3/5 flex flex-col items-start text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3">
            <div className="h-[1px] w-12 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-xs font-semibold">
              Om Sai Jewellers
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.1] mb-8"
          >
            Masterpieces Crafted <br className="hidden md:block" />
            <span className="italic text-white/90 font-light">for Your Legacy.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-white/70 max-w-2xl mb-12 font-light leading-relaxed"
          >
            Discover our exclusive collection of high-margin bridal jewelry, custom gold pieces, and exquisite diamond engagement rings. Backed by a 5-star reputation for unparalleled craftsmanship and bespoke design services.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-[#0A0A0A] font-medium tracking-wide transition-all duration-300 hover:bg-[#F3E5AB] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              Book a Private Consultation
            </button>
            <button className="w-full sm:w-auto px-8 py-4 text-white font-medium tracking-wide relative group overflow-hidden">
              <span className="relative z-10">View Bridal Collection</span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/30 transition-all duration-300 group-hover:bg-white" />
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-500 ease-out group-hover:w-full" />
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Glassmorphism Card & Badges */}
        <motion.div
          className="w-full lg:w-2/5 flex flex-col items-center lg:items-end gap-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl max-w-sm w-full">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#D4AF37]/20 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex flex-col gap-6 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-white font-medium text-lg">Excellent</span>
                  <span className="text-white/60 text-sm">Based on 150+ reviews</span>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
              </div>

              <div className="h-[1px] w-full bg-white/10" />

              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <img src="https://picsum.photos/seed/user1/100/100" alt="Reviewer" className="w-10 h-10 rounded-full border-2 border-[#0A0A0A] object-cover" referrerPolicy="no-referrer" />
                  <img src="https://picsum.photos/seed/user2/100/100" alt="Reviewer" className="w-10 h-10 rounded-full border-2 border-[#0A0A0A] object-cover" referrerPolicy="no-referrer" />
                  <img src="https://picsum.photos/seed/user3/100/100" alt="Reviewer" className="w-10 h-10 rounded-full border-2 border-[#0A0A0A] object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/90 text-sm font-medium">Google Reviews</span>
                  <span className="text-[#D4AF37] text-xs font-semibold tracking-wider uppercase">5-Star Rating</span>
                </div>
              </div>
              
              <p className="text-white/70 text-sm italic leading-relaxed">
                "Absolutely stunning custom engagement ring. The craftsmanship and attention to detail are unmatched."
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-end max-w-sm w-full">
            <div className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-2 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-white/80 text-[10px] sm:text-xs tracking-widest uppercase font-medium">Custom Design Experts</span>
            </div>
            <div className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-2 shadow-lg">
              <Gem className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-white/80 text-[10px] sm:text-xs tracking-widest uppercase font-medium">Bridal Collection Specialists</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
