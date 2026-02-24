import React from 'react';
import { Instagram, Facebook, Twitter, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <a href="#" className="text-2xl font-serif text-white tracking-wider">
              OM SAI<span className="text-[#D4AF37]">.</span>
            </a>
            <p className="text-white/60 font-light leading-relaxed text-sm">
              Crafting timeless masterpieces and preserving legacies since 1998. We specialize in high-margin bridal jewelry, custom gold pieces, and exquisite diamond engagement rings.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-medium uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {['Collections', 'About Us', 'Custom Design', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-medium uppercase tracking-widest text-sm">Customer Care</h4>
            <ul className="flex flex-col gap-3">
              {['Jewelry Care', 'Ring Sizing Guide', 'Shipping & Returns', 'FAQ', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-medium uppercase tracking-widest text-sm">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:border-[#D4AF37] transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:border-[#D4AF37] transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:border-[#D4AF37] transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
            <div className="mt-4">
              <h4 className="text-white font-medium uppercase tracking-widest text-sm mb-4">Newsletter</h4>
              <div className="flex">
                <input type="email" placeholder="Email Address" className="bg-transparent border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-white/30 w-full text-sm" />
                <button className="text-[#D4AF37] uppercase tracking-wider text-xs font-medium border-b border-[#D4AF37] py-2 ml-4 hover:text-white hover:border-white transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs font-light">
            &copy; {new Date().getFullYear()} Om Sai Jewellers. All rights reserved.
          </p>
          <p className="text-white/40 text-xs font-light flex items-center gap-1">
            Designed with <span className="text-[#D4AF37]">♥</span> for Luxury
          </p>
        </div>
      </div>
    </footer>
  );
}
