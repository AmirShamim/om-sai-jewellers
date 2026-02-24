import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Priya Sharma",
    quote: "The custom bridal set they designed for my wedding was beyond my wildest dreams. The attention to detail is truly unmatched.",
    avatar: "https://picsum.photos/seed/t1/100/100"
  },
  {
    name: "Anjali Desai",
    quote: "I've been buying jewelry from Om Sai for 10 years. Their diamond quality and transparency keep me coming back.",
    avatar: "https://picsum.photos/seed/t2/100/100"
  },
  {
    name: "Rohan Patel",
    quote: "Found the perfect engagement ring here. The staff was incredibly patient and helped me customize the exact design I wanted.",
    avatar: "https://picsum.photos/seed/t3/100/100"
  },
  {
    name: "Meera Reddy",
    quote: "Their heritage collection is stunning. Every piece feels like a work of art that can be passed down for generations.",
    avatar: "https://picsum.photos/seed/t4/100/100"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Words of Trust</h2>
          <div className="h-[1px] w-24 bg-[#D4AF37] mx-auto mb-6" />
        </motion.div>
      </div>

      <div className="relative w-full flex overflow-x-hidden">
        <motion.div 
          className="flex gap-6 px-6 sm:px-12"
          animate={{ x: [0, -1035] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {/* Double the items for seamless looping */}
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div 
              key={index} 
              className="w-[350px] flex-shrink-0 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="text-white/80 italic mb-8 text-lg leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]/50"
                  referrerPolicy="no-referrer"
                />
                <span className="text-white font-medium">{testimonial.name}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
