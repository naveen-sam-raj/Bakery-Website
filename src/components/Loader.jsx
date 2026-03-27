import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const Loader = ({ onComplete }) => {
  useEffect(() => {
    gsap.to('#loaderBar', {
      width: '100%',
      duration: 1.4,
      ease: 'power2.inOut',
      onComplete: () => {
        gsap.to('#loader', {
          yPercent: -100,
          duration: 0.85,
          ease: 'power3.inOut',
          delay: 0.18,
          onComplete: () => {
            document.getElementById('loader').style.display = 'none';
            onComplete();
          }
        });
      }
    });
  }, [onComplete]);

  return (
    <div id="loader">
      <div className="loader-logo">Sweet<span>Crumbs</span></div>
      <div className="loader-bar-wrap">
        <div className="loader-bar" id="loaderBar"></div>
      </div>
      <div className="loader-sub">Baking fresh…</div>
    </div>
  );
};

export default Loader;
