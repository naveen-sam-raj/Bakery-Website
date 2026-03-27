import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PHONE = '919943269660';

/* ─── WhatsApp message builder ─────────────────────────────── */
const buildWALink = (product) => {
  const imageNote = product.waImg
    ? `🔗 *Image:* ${product.waImg}`
    : `🖼️ *Item:* ${product.name}`;

  const message =
    `Hi! I would like to place an order from *Sweet Crumbs Bakery* 🥐\n\n` +
    `🛒 *Product:* ${product.name}\n` +
    `💰 *Price:* ${product.price} (${product.unit})\n` +
    `${imageNote}\n\n` +
    `Please confirm my order. Thank you! 😊`;

  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
};

/* ─── WhatsApp SVG Icon ─────────────────────────────────────── */
const WASvg = ({ size = 14 }) => (
  <svg style={{ width: size, height: size, fill: 'white', flexShrink: 0 }} viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

/* ─── Products Data ─────────────────────────────────────────── */
const productsData = [
  {
    id: 1, tag: 'Bestseller', name: 'Classic Sourdough', price: '₹180', unit: 'per loaf',
    desc: 'Crispy crust, chewy crumb — slow-fermented 24 hours with pure love.',
    img:   'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80',
    waImg: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
  },
  {
    id: 2, tag: 'Morning Fav', name: 'Butter Croissants', price: '₹60', unit: 'each',
    desc: 'Flaky, golden layers of pure buttery perfection — baked fresh at dawn.',
    img:   'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80',
    waImg: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80',
  },
  {
    id: 3, tag: 'Custom', name: 'Celebration Cake', price: '₹650', unit: 'from / kg',
    desc: 'Your dream cake, made to order for birthdays & special occasions.',
    img:   'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&q=80',
    waImg: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&q=80',
  },
  {
    id: 4, tag: 'New', name: 'Choco Chip Cookies', price: '₹120', unit: 'pack of 6',
    desc: 'Thick, chewy cookies loaded with gooey chocolate chips.',
    img:   'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80',
    waImg: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80',
  },
  {
    id: 5, tag: 'Fan Fav', name: 'Frosted Cupcakes', price: '₹80', unit: 'each',
    desc: 'Fluffy vanilla & chocolate cupcakes with dreamy swirled frosting.',
    img:   'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&q=80',
    waImg: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400&q=80',
  },
  {
    id: 6, tag: 'Warm Pick', name: 'Cinnamon Rolls', price: '₹95', unit: 'each',
    desc: 'Soft, gooey rolls with cinnamon sugar & cream cheese icing drizzle.',
    img:   'https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=600&q=80',
    waImg: 'https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=400&q=80',
  },
  {
    id: 7, tag: 'Choco Lover', name: 'Fudgy Brownies', price: '₹50', unit: 'each',
    desc: 'Rich, dense & intensely chocolatey brownies with a crinkle top.',
    img:   '/fudgy-brownies.png',
    waImg: null, // local image — no URL for WA message
  },
  {
    id: 8, tag: 'Premium', name: 'French Macarons', price: '₹280', unit: 'box of 6',
    desc: 'Delicate almond shells with silky ganache. Assorted flavours.',
    img:   'https://images.unsplash.com/photo-1604413191066-4dd20bedf486?w=600&q=80',
    waImg: 'https://images.unsplash.com/photo-1604413191066-4dd20bedf486?w=400&q=80',
  },
  {
    id: 9, tag: 'Wholesome', name: 'Banana Walnut Bread', price: '₹220', unit: 'per loaf',
    desc: 'Moist, wholesome banana bread loaded with crunchy walnut pieces.',
    img:   'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=600&q=80',
    waImg: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=400&q=80',
  },
];

/* ─── Products Component ────────────────────────────────────── */
const Products = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(card,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          delay: (i % 3) * 0.12,
          scrollTrigger: { trigger: card, start: 'top 88%', once: true }
        }
      );
    });
  }, []);

  return (
    <section className="products" id="products">
      <div className="products-header">
        <div>
          <div className="section-eyebrow">Our Menu</div>
          <h2 className="section-title">Freshly Baked,<br />Just For You</h2>
        </div>
        <div>
          <p className="section-sub" style={{ marginBottom: '16px' }}>
            Every item baked fresh each morning. Tap <strong>Order</strong> to chat on WhatsApp instantly.
          </p>
          <a
            href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hi! Can I see the full menu please? 🥐')}`}
            target="_blank" rel="noreferrer"
            className="view-all"
          >
            See full menu →
          </a>
        </div>
      </div>

      <div className="products-grid" id="productsGrid">
        {productsData.map((item, index) => {
          const waLink = buildWALink(item);
          return (
            <div
              className="product-card"
              key={item.id}
              ref={el => cardsRef.current[index] = el}
            >
              {/* Clickable image → WhatsApp */}
              <a href={waLink} target="_blank" rel="noreferrer" className="product-img-link">
                <div className="product-img-wrap">
                  <img src={item.img} alt={item.name} loading="lazy" />
                  <span className="product-tag">{item.tag}</span>
                  {/* Hover overlay on image */}
                  <div className="product-img-overlay">
                    <div className="product-img-overlay-inner">
                      <WASvg size={20} />
                      <span>Order Now</span>
                    </div>
                  </div>
                </div>
              </a>

              <div className="product-body">
                <div className="product-name">{item.name}</div>
                <div className="product-desc">{item.desc}</div>

                <div className="product-footer">
                  <div className="product-price">
                    {item.price}
                    <small>{item.unit}</small>
                  </div>

                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    className="order-btn"
                    title={`Order ${item.name} via WhatsApp`}
                  >
                    <WASvg size={15} />
                    Order
                  </a>
                </div>

                {/* Full-width WhatsApp CTA below footer */}
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="order-btn-full"
                >
                  <WASvg size={16} />
                  Order via WhatsApp
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Products;
