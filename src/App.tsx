/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import JewelryHeroSection from './components/JewelryHeroSection';
import Collections from './components/Collections';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import InstagramGallery from './components/InstagramGallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#D4AF37] selection:text-[#0A0A0A]">
      <Navbar />
      <JewelryHeroSection />
      <Collections />
      <WhyChooseUs />
      <Testimonials />
      <Process />
      <InstagramGallery />
      <Contact />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
