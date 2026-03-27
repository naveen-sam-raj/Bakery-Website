import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    stars: 5,
    text: "The sourdough is absolutely divine! I order every week — it's become a Sunday morning ritual. Nothing beats fresh bread delivered home!",
    name: 'Priya Sharma',
    loc: 'Ordered via WhatsApp',
    emoji: '😊',
  },
  {
    stars: 5,
    text: "Ordered a custom birthday cake and everyone at the party was blown away. Beautiful design, tasted even better. Will order again!",
    name: 'Karthik Rajan',
    loc: 'Ordered via WhatsApp',
    emoji: '🎂',
  },
  {
    stars: 5,
    text: "The croissants are the real deal — flaky, buttery, perfect. I've tried many bakeries but Sweet Crumbs is by far the best in the city!",
    name: 'Ananya Krishnan',
    loc: 'Ordered via WhatsApp',
    emoji: '🥐',
  },
];

const Testimonials = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((c, i) => {
      if (!c) return;
      gsap.fromTo(c,
        { opacity: 0, y: 32 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          delay: i * 0.15,
          scrollTrigger: { trigger: c, start: 'top 88%', once: true }
        }
      );
    });
  }, []);

  return (
    <section className="testimonials" id="reviews">
      <div style={{ textAlign: 'center' }}>
        <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Reviews</div>
        <h2 className="section-title">What Our Customers Say</h2>
      </div>
      <div className="tgrid">
        {reviews.map((r, i) => (
          <div className="tcard" key={i} ref={el => cardsRef.current[i] = el}>
            <div className="stars">{'★'.repeat(r.stars)}</div>
            <p>{r.text}</p>
            <div className="tcard-user">
              <div className="tcard-avatar">{r.emoji}</div>
              <div>
                <div className="tcard-name">{r.name}</div>
                <div className="tcard-loc">{r.loc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
