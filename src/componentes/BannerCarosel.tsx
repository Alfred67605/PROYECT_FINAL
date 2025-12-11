import React, { useEffect, useState } from 'react';
import { useI18n } from '../context/I18nContext';

import banner1 from '../assets/imagenes/banner1.jpeg';
import banner2 from '../assets/imagenes/banner2.jpeg';
import banner3 from '../assets/imagenes/banner3.jpeg';
import banner4 from '../assets/imagenes/banner4.jpg';

const images = [banner1, banner2, banner3, banner4];

export default function BannerCarousel() {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % images.length), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="banner">
      {images.map((src, i) => (
        <div key={src} className={`slide ${i === index ? 'active' : ''}`} style={{ backgroundImage: `url(${src})` }}>
          <div className="banner__overlay">
            <h1 className="banner__title"></h1>
          </div>
        </div>
      ))}
      <div className="dots">
        {images.map((_, i) => (
          <button key={i} className={`dot ${i === index ? 'on' : ''}`} onClick={() => setIndex(i)} aria-label={`slide ${i + 1}`} />
        ))}
      </div>
    </section>
  );
}