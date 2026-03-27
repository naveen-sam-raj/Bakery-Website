import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useEffect(() => {
    ScrollTrigger.create({
      trigger: '.about',
      start: 'top 72%',
      once: true,
      onEnter: () => {
        gsap.to('#aboutImgMain', { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' });
        gsap.to('#aboutImgSec',  { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.18 });
        gsap.to('#aboutBadge',   { opacity: 1, duration: 0.6, ease: 'back.out(1.5)',     delay: 0.42 });
      }
    });
  }, []);

  return (
    <section className="about" id="about">
      <div className="about-imgs">
        <img
          src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=700&q=80"
          alt="Baker crafting bread"
          className="about-img-main"
          id="aboutImgMain"
        />
        <img
          src="https://images.unsplash.com/photo-1568051243858-533a607809a5?w=600&q=80"
          alt="Bakery display"
          className="about-img-sec"
          id="aboutImgSec"
        />
        <div className="about-badge-float" id="aboutBadge">
          <div className="num">12+</div>
          <div className="lbl">Years<br/>Baking</div>
        </div>
      </div>

      <div>
        <div className="section-eyebrow">Our Story</div>
        <h2 className="section-title">Baked with Heart,<br />Served with Love</h2>
        <p className="section-sub" style={{ marginBottom: '16px' }}>
          Sweet Crumbs started in a small home kitchen in 2012 with one simple belief —
          every bite should feel like a warm hug. Today, we still bake by hand, fresh every morning.
        </p>
        <p className="section-sub">
          We deliver straight to your door through WhatsApp — no apps, no fuss.
          Just fresh, handcrafted bakes and a friendly message away. 🧡
        </p>
        <div className="about-stats">
          <div className="stat-card">
            <div className="stat-num">500+</div>
            <div className="stat-lbl">Happy Customers</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">30+</div>
            <div className="stat-lbl">Menu Items</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">4.9★</div>
            <div className="stat-lbl">Average Rating</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">6 AM</div>
            <div className="stat-lbl">Fresh Every Day</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
