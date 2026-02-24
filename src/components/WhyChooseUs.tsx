import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Award, Heart, ShieldCheck, Clock } from 'lucide-react';

const stats = [
  { icon: Award, value: 25, suffix: '+', label: 'Years Legacy' },
  { icon: Heart, value: 5000, suffix: '+', label: 'Happy Brides' },
  { icon: ShieldCheck, value: 100, suffix: '%', label: 'BIS Hallmarked Gold' },
  { icon: Clock, value: 7, suffix: ' Days', label: 'Custom Design' },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const increment = end / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h4 className="text-4xl font-serif text-white mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </h4>
                <p className="text-white/60 font-medium uppercase tracking-wider text-sm">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
