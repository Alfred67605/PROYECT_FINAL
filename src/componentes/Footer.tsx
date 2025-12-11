import React, { useState, useEffect } from 'react';
import logo from '../assets/imagenes/logo.jpg';
import { useI18n } from '../context/I18nContext';
import {
  FaWhatsapp, FaPhoneAlt, FaMobileAlt, FaGlobe, FaEnvelope,
  FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube, FaMapMarkerAlt,
  FaHandshake, FaBuilding, FaNewspaper, FaAt,
  FaTag, FaStar, FaAsterisk, FaCertificate, FaFlag, FaTh,
  FaInfoCircle, FaQuestion, FaTruck, FaCreditCard, FaFileContract, FaLock,
  FaUser
} from 'react-icons/fa';

export default function Footer() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const { t } = useI18n();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const patternStyle = {
    backgroundColor: '#111',
    backgroundImage: 'radial-gradient(#333 1px, transparent 1px)',
    backgroundSize: '4px 4px'
  };

  const iconStyle = { marginRight: '8px', fontSize: '14px' };
  const headersStyle = { color: '#fff', fontSize: '16px', fontWeight: 'bold', marginBottom: '15px', display: 'flex', flexDirection: 'column' as const, alignItems: isMobile ? 'flex-start' : 'center', gap: '10px' };
  const headerIconStyle = { fontSize: '24px', marginBottom: '5px' };
  const ulStyle = { listStyle: 'none', padding: 0, margin: 0 };
  const liStyle = { marginBottom: '8px', fontSize: '13px', color: '#ccc', display: 'flex', alignItems: 'center' };
  const linkStyle = { color: '#ccc', textDecoration: 'none', transition: 'color 0.2s' };

  return (
    <footer style={{ color: '#fff', fontFamily: 'sans-serif' }}>

      {/* Newsletter Section */}
      <div style={{ background: '#8c3b3b', padding: '15px 0', borderBottom: '1px solid #a04545' }}>
        <div className="container" style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'center', alignItems: 'center', gap: '15px' }}>
          <span style={{ fontSize: '20px', fontWeight: '500' }}>{t.footer.newsletterTitle}</span>
          <input type="email" placeholder={t.footer.newsletterPlaceholder} style={{ padding: '8px 15px', borderRadius: '4px', border: 'none', outline: 'none', width: isMobile ? '100%' : '250px' }} />
          <button style={{ background: '#7a3131', color: '#fff', border: '1px solid #fff', padding: '8px 25px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', width: isMobile ? '100%' : 'auto' }}>{t.footer.register}</button>
        </div>
      </div>

      {/* Socials / Seguinos */}
      <div style={{ ...patternStyle, padding: '15px 0', borderBottom: '1px solid #333' }}>
        <div className="container" style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'center', alignItems: 'center', gap: isMobile ? '15px' : '30px' }}>
          <span style={{ fontSize: '16px', fontWeight: 'bold' }}>{t.footer.followUs}</span>
          <div style={{ display: 'flex', gap: '20px', fontSize: '18px', color: '#fff', flexWrap: 'wrap', justifyContent: 'center' }}>
            <FaWhatsapp /> <FaPhoneAlt /> <FaMobileAlt /> <FaGlobe /> <FaEnvelope /> <FaInstagram /> <FaFacebookF /> <FaLinkedinIn /> <FaYoutube /> <FaMapMarkerAlt />
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div style={{ ...patternStyle, padding: '40px 0 20px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr) 1.5fr', gap: '20px', textAlign: isMobile ? 'left' : 'left' }}>

            {/* Nosotros */}
            <div>
              <div style={headersStyle}>
                <FaHandshake style={headerIconStyle} />
                <span>{t.footer.aboutUs}</span>
              </div>
              <ul style={ulStyle}>
                <li style={liStyle}><FaBuilding style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.company}</a></li>
                <li style={liStyle}><FaMapMarkerAlt style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.location}</a></li>
                <li style={liStyle}><FaNewspaper style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.news}</a></li>
                <li style={liStyle}><FaAt style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.contact}</a></li>
              </ul>
            </div>

            {/* Tienda */}
            <div>
              <div style={headersStyle}>
                <FaTag style={headerIconStyle} />
                <span>{t.footer.store}</span>
              </div>
              <ul style={ulStyle}>
                <li style={liStyle}><FaTag style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.featured}</a></li>
                <li style={liStyle}><FaAsterisk style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.new}</a></li>
                <li style={liStyle}><FaCertificate style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.offers}</a></li>
                <li style={liStyle}><FaFlag style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.brands}</a></li>
                <li style={liStyle}><FaTh style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.wholesale}</a></li>
              </ul>
            </div>

            {/* Ayuda */}
            <div>
              <div style={headersStyle}>
                <FaInfoCircle style={headerIconStyle} />
                <span>{t.footer.help}</span>
              </div>
              <ul style={ulStyle}>
                <li style={liStyle}><FaQuestion style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.questions}</a></li>
                <li style={liStyle}><FaTruck style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.shipping}</a></li>
                <li style={liStyle}><FaCreditCard style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.paymentMethods}</a></li>
                <li style={liStyle}><FaFileContract style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.conditions}</a></li>
                <li style={liStyle}><FaLock style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.privacy}</a></li>
              </ul>
            </div>

            {/* Mi cuenta */}
            <div>
              <div style={headersStyle}>
                <FaUser style={headerIconStyle} />
                <span>{t.footer.myAccount}</span>
              </div>
              <ul style={ulStyle}>
                <li style={liStyle}><FaUser style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.myAccount}</a></li>
                <li style={liStyle}><FaEnvelope style={iconStyle} /> <a href="#" style={linkStyle}>{t.footer.newsletter}</a></li>
              </ul>
            </div>

            {/* Contact Info (Right Column) */}
            <div style={{ marginLeft: isMobile ? '0' : '20px', marginTop: isMobile ? '20px' : '0' }}>
              <h4 style={{ margin: '0 0 15px 0', fontSize: '14px', fontWeight: 'bold' }}>PRO Accesorios - ProHome</h4>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <div style={{ background: '#fff', borderRadius: '50%', overflow: 'hidden', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <img src={logo} alt="ProHome" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px' }}>
                    <FaPhoneAlt style={{ fontSize: '12px' }} /> <span>2900 7264</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <FaMobileAlt style={{ fontSize: '12px' }} /> <span>97 497 597</span> <FaWhatsapp style={{ color: '#25D366' }} /> <span style={{ fontSize: '12px' }}>WhatsApp</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', fontSize: '13px', color: '#ccc', lineHeight: '1.4' }}>
                <FaMapMarkerAlt style={{ marginTop: '3px', flexShrink: 0 }} />
                <span>Cerro Largo 1173 entre Av. Libertador y Cuareim</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}