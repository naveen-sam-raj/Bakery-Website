import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const WA_LINK = "https://wa.me/919943269660?text=Hi!%20I%20want%20to%20order%20from%20Sweet%20Crumbs%20Bakery%20%F0%9F%A5%90";

const WASvg = () => (
  <svg className="wa-svg" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const Hero = () => {
  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.5 });
    tl.to('#heroBadge',    { opacity: 1, y: 0, duration: 0.6,  ease: 'back.out(1.8)' })
      .to('#heroTitle',    { opacity: 1, y: 0, duration: 0.7,  ease: 'power3.out' },    '-=0.3')
      .to('#heroSub',      { opacity: 1, y: 0, duration: 0.6,  ease: 'power3.out' },    '-=0.38')
      .to('#heroBtns',     { opacity: 1, y: 0, duration: 0.5,  ease: 'power3.out' },    '-=0.32')
      .to('#heroStats',    { opacity: 1, y: 0, duration: 0.5,  ease: 'power3.out' },    '-=0.28')
      .to('#heroImgFrame', { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },    '-=0.55')
      .to(['#fp1','#fp2','#fp3'], { opacity: 1, duration: 0.45, stagger: 0.13, ease: 'back.out(1.6)' }, '-=0.45');

    // Gentle floats
    gsap.to('#heroImgFrame', { y: -16, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2.2 });
    gsap.to('#fp1', { y: 9,  duration: 3.2, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.9 });
    gsap.to('#fp2', { y: -9, duration: 3,   ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.4 });
    gsap.to('#fp3', { y: 7,  duration: 3.5, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 1.3 });
  }, []);

  return (
    <section className="hero">
      <div className="hero-noise"></div>
      <div className="hero-radial"></div>

      <div className="hero-content">
        <div className="hero-badge" id="heroBadge">
          <span className="badge-dot"></span>
          Freshly Baked Daily
        </div>

        <h1 className="hero-title" id="heroTitle">
          Handcrafted Bakes<br />
          Delivered to Your<br />
          <span className="accent">Doorstep</span>
        </h1>

        <p className="hero-subtitle" id="heroSub">
          Fresh breads, flaky croissants & custom cakes made every morning.
          Order directly through WhatsApp — no apps, no hassle. Just delicious. 🧁
        </p>

        <div className="hero-btns" id="heroBtns">
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-wa">
            <WASvg />
            Order on WhatsApp
          </a>
          <a href="#products" className="btn btn-outline">View Full Menu →</a>
        </div>

        <div className="hero-stats" id="heroStats">
          <div className="hstat">
            <div className="hstat-num">500+</div>
            <div className="hstat-lbl">Customers</div>
          </div>
          <div className="hstat">
            <div className="hstat-num">4.9★</div>
            <div className="hstat-lbl">Rating</div>
          </div>
          <div className="hstat">
            <div className="hstat-num">6 AM</div>
            <div className="hstat-lbl">Fresh Daily</div>
          </div>
          <div className="hstat">
            <div className="hstat-num">30+</div>
            <div className="hstat-lbl">Menu Items</div>
          </div>
        </div>
      </div>

      <div className="hero-image-area">
        <div className="hero-img-frame" id="heroImgFrame">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
            alt="Premium bakery pastries"
          />
        </div>
        <div className="floating-pill fp1" id="fp1">
          <div className="fp-icon">🚚</div>
          <div><div className="fp-val">Free Delivery</div><div className="fp-lbl">Orders above ₹300</div></div>
        </div>
        <div className="floating-pill fp2" id="fp2">
          <div className="fp-icon">⭐</div>
          <div><div className="fp-val">4.9 / 5.0</div><div className="fp-lbl">500+ Reviews</div></div>
        </div>
        <div className="floating-pill fp3" id="fp3">
          <div className="fp-icon">⏰</div>
          <div><div className="fp-val">Baked at 6 AM</div><div className="fp-lbl">Every single day</div></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
