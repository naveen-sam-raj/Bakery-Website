import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Features from './components/Features';
import Products from './components/Products';
import About from './components/About';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import Loader from './components/Loader';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fadeUps = setTimeout(() => {
      gsap.utils.toArray('.section-eyebrow, .section-title, .section-sub').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true }
          }
        );
      });
    }, 2000);

    return () => clearTimeout(fadeUps);
  }, []);

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />
      <Navbar />
      <Hero />
      <Marquee />
      <Features />
      <Products />
      <About />
      <Testimonials />
      <CTA />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export default App;
