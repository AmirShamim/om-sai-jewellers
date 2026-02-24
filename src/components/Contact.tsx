import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Loader2, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Book a Consultation</h2>
          <div className="h-[1px] w-24 bg-[#D4AF37] mx-auto mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto font-light">
            Schedule a private viewing or discuss your custom design ideas with our experts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-2xl relative overflow-hidden"
          >
            {isSuccess && (
              <div className="absolute inset-0 bg-[#0A0A0A]/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-8">
                <CheckCircle2 className="w-16 h-16 text-[#D4AF37] mb-4" />
                <h3 className="text-2xl font-serif text-white mb-2">Thank You!</h3>
                <p className="text-white/70">Your request has been received. We will contact you shortly to confirm your appointment.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm text-white/80 font-medium uppercase tracking-wider">Full Name</label>
                  <input required type="text" id="name" className="bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-white/30" placeholder="Jane Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm text-white/80 font-medium uppercase tracking-wider">Phone Number</label>
                  <input required type="tel" id="phone" className="bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-white/30" placeholder="+1 (555) 000-0000" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="occasion" className="text-sm text-white/80 font-medium uppercase tracking-wider">Occasion / Interest</label>
                <select required id="occasion" className="bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none cursor-pointer">
                  <option value="" disabled selected className="text-black">Select an option</option>
                  <option value="bridal" className="text-black">Bridal Jewelry</option>
                  <option value="engagement" className="text-black">Engagement Ring</option>
                  <option value="custom" className="text-black">Custom Design</option>
                  <option value="general" className="text-black">General Inquiry</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm text-white/80 font-medium uppercase tracking-wider">Message (Optional)</label>
                <textarea id="message" rows={4} className="bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-white/30 resize-none" placeholder="Tell us more about what you're looking for..." />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="mt-4 w-full py-4 bg-[#D4AF37] text-[#0A0A0A] font-medium tracking-widest uppercase hover:bg-[#F3E5AB] transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Request'}
              </button>
            </form>
          </motion.div>

          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-12"
          >
            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 relative bg-white/5">
              {/* Placeholder for Google Maps */}
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-4 text-white/40">
                <MapPin className="w-12 h-12" />
                <span className="font-medium tracking-widest uppercase text-sm">Interactive Map</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
                <div>
                  <h4 className="text-white font-medium mb-2 uppercase tracking-wider text-sm">Visit Us</h4>
                  <p className="text-white/60 font-light leading-relaxed">
                    123 Luxury Avenue, Suite 400<br />
                    Jewelry District<br />
                    New York, NY 10036
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
                <div>
                  <h4 className="text-white font-medium mb-2 uppercase tracking-wider text-sm">Hours</h4>
                  <p className="text-white/60 font-light leading-relaxed">
                    Mon - Sat: 10:00 AM - 7:00 PM<br />
                    Sunday: By Appointment Only
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
                <div>
                  <h4 className="text-white font-medium mb-2 uppercase tracking-wider text-sm">Call Us</h4>
                  <p className="text-white/60 font-light leading-relaxed">
                    +1 (555) 123-4567<br />
                    +1 (555) 987-6543
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
                <div>
                  <h4 className="text-white font-medium mb-2 uppercase tracking-wider text-sm">Email</h4>
                  <p className="text-white/60 font-light leading-relaxed">
                    hello@omsaijewellers.com<br />
                    design@omsaijewellers.com
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
