import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, PenTool, Hammer, Gift } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Consultation',
    description: 'Discuss your vision, budget, and preferences with our expert designers.'
  },
  {
    icon: PenTool,
    title: 'Design & Sketch',
    description: 'We create detailed 3D CAD models and hand-drawn sketches for your approval.'
  },
  {
    icon: Hammer,
    title: 'Master Crafting',
    description: 'Our artisans bring the design to life using the finest gold and diamonds.'
  },
  {
    icon: Gift,
    title: 'Delivery',
    description: 'Receive your bespoke masterpiece, beautifully packaged and certified.'
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">The Custom Process</h2>
          <div className="h-[1px] w-24 bg-[#D4AF37] mx-auto mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto font-light">
            From imagination to reality, experience our seamless journey of creating your perfect piece.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#D4AF37]/0 via-[#D4AF37]/50 to-[#D4AF37]/0 transform -translate-x-1/2" />

          <div className="flex flex-col gap-12 md:gap-24">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`flex-1 w-full text-center ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                    <h3 className="text-2xl font-serif text-white mb-4">{step.title}</h3>
                    <p className="text-white/60 font-light leading-relaxed">{step.description}</p>
                  </div>

                  <div className="relative z-10 flex-shrink-0 w-20 h-20 rounded-full bg-[#0A0A0A] border-2 border-[#D4AF37] flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                    <Icon className="w-8 h-8 text-[#D4AF37]" />
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
