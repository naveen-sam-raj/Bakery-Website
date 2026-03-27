import React from 'react';

const items = [
  'Freshly Baked Daily', 'Custom Celebration Cakes', 'Organic Ingredients',
  'WhatsApp Orders', 'Same-Day Delivery', 'Handcrafted with Love',
  'Artisan Sourdough', 'Flaky Croissants', 'Premium Pastries',
  'Freshly Baked Daily', 'Custom Celebration Cakes', 'Organic Ingredients',
  'WhatsApp Orders', 'Same-Day Delivery', 'Handcrafted with Love',
  'Artisan Sourdough', 'Flaky Croissants', 'Premium Pastries',
];

const Marquee = () => (
  <div className="marquee-wrap">
    <div className="marquee-track">
      {items.map((item, i) => (
        <span className="marquee-item" key={i}>
          <span className="m-dot">◆</span>
          {item}
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
