import React from 'react';
import { motion } from 'motion/react';

const collections = [
  {
    title: 'Bridal Sets',
    image: 'https://images.unsplash.com/photo-1599643478514-46b123891780?q=80&w=1000&auto=format&fit=crop',
    className: 'md:col-span-2 md:row-span-2',
  },
  {
    title: 'Diamond Rings',
    image: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=800&auto=format&fit=crop',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    title: 'Gold Necklaces',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    title: 'Custom Design',
    image: 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?q=80&w=800&auto=format&fit=crop',
    className: 'md:col-span-1 md:row-span-2',
  },
  {
    title: 'Bangles',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop', // Placeholder
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    title: 'Earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
    className: 'md:col-span-1 md:row-span-1',
  },
];

export default function Collections() {
  return (
    <section id="collections" className="py-24 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Curated Collections</h2>
          <div className="h-[1px] w-24 bg-[#D4AF37] mx-auto mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto font-light">
            Explore our masterpieces, from timeless bridal sets to bespoke diamond creations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[300px]">
          {collections.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative overflow-hidden group rounded-xl ${item.className}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-2xl font-serif text-white mb-2 relative inline-block">
                  {item.title}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#D4AF37] transition-all duration-500 group-hover:w-full" />
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
