import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import logo from '../assets/imagenes/logo.jpg';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import {
  FaEnvelope, FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube, FaTiktok, FaMapMarkerAlt, FaAt,
  FaBed, FaWrench, FaLightbulb, FaPaw, FaPen, FaTshirt, FaPlusSquare, FaTags, FaSearch,
  FaToiletPaper, FaHorse, FaCouch, FaGlassCheers, FaUtensils, FaLeaf, FaGift, FaBars,
  FaMoon, FaSun
} from 'react-icons/fa';

const CATEGORIES_KEYS = [
  { key: "cotillon", icon: <FaGlassCheers /> },
  { key: "bano", icon: <FaToiletPaper /> },
  { key: "infantes", icon: <FaHorse /> },
  { key: "cocina", icon: <FaUtensils /> },
  { key: "decoracion", icon: <FaBed /> },
  { key: "dormitorio", icon: <FaBed /> },
  { key: "ferreteria", icon: <FaWrench /> },
  { key: "iluminacion", icon: <FaLightbulb /> },
  { key: "jardin", icon: <FaLeaf /> },
  { key: "living", icon: <FaCouch /> },
  { key: "mascotas", icon: <FaPaw /> },
  { key: "oficina", icon: <FaPen /> },
  { key: "indumentaria", icon: <FaTshirt /> },
  { key: "salud", icon: <FaPlusSquare /> },
  { key: "ofertas", icon: <FaTags /> },
  { key: "contacto", icon: <FaEnvelope /> }
] as const;

export default function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [menuOpen, setMenuOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const { lang, switchLang, t } = useI18n();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className="header" style={{ background: theme === 'dark' ? '#333' : '#fff', borderBottom: '1px solid #eee' }}>

      {/* Top Main Area */}
      <div className="container header__top" style={{ padding: '15px 0' }}>

        {/* Logo */}
        <Link to="/" className="logo" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img src={logo} alt="PRO HOME" style={{ height: '40px' }} />
          <span style={{ fontSize: '10px', letterSpacing: '8px', color: theme === 'dark' ? '#fff' : '#333', fontWeight: 'bold', marginLeft: '5px' }}>HOME</span>
        </Link>

        {/* Search & Mobile Toggle Wrapper - Adjusted for Mobile Layout */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px', maxWidth: isMobile ? '100%' : '600px', margin: isMobile ? '10px 0' : '0 40px' }}>

          {/* Mobile Nav Toggle Button */}
          {isMobile && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: '#D15B5B',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                padding: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontWeight: 'bold',
                fontSize: '14px',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              <FaBars /> {t.menu.products}
            </button>
          )}

          {/* Search Bar */}
          <div className="search-bar" style={{ flex: 1, margin: 0, maxWidth: 'none' }}>
            <div style={{ position: 'relative', width: '100%' }}>
              <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#999', fontSize: '18px' }}><FaSearch /></span>
              <input
                type="text"
                placeholder={t.menu.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 10px 10px 45px',
                  borderRadius: '30px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--background-light)',
                  color: 'var(--text-dark)',
                  outline: 'none',
                  fontSize: '16px'
                }}
              />
            </div>
          </div>
        </div>

        {/* Social Icons Bar (Right) */}
        <div className="header__icons" style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '20px', color: theme === 'dark' ? '#fff' : '#000' }}>

          {/* Controls: Theme & Lang */}
          <button onClick={toggleTheme} style={{ background: 'none', border: 'none', color: 'inherit', fontSize: '18px', cursor: 'pointer' }} title="Change Theme">
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>
          <button onClick={switchLang} style={{ background: 'none', color: 'inherit', fontSize: '14px', fontWeight: 'bold', border: '1px solid currentColor', padding: '2px 5px', borderRadius: '4px', cursor: 'pointer' }} title="Change Language">
            {lang.toUpperCase()}
          </button>

          {!isMobile && (
            <>
              <FaAt style={{ cursor: 'pointer' }} />
              <Link to="/contacto" style={{ color: 'inherit' }}><FaEnvelope style={{ cursor: 'pointer' }} /></Link>
            </>
          )}
          <FaInstagram style={{ cursor: 'pointer' }} />
          <FaFacebookF style={{ cursor: 'pointer' }} />
          <FaLinkedinIn style={{ cursor: 'pointer' }} />
          {!isMobile && (
            <>
              <FaYoutube style={{ cursor: 'pointer' }} />
              <FaTiktok style={{ cursor: 'pointer' }} />
              <FaMapMarkerAlt style={{ cursor: 'pointer' }} />
            </>
          )}
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="nav-bar" style={{ background: '#CD5C5C', display: (isMobile && !menuOpen) ? 'none' : 'block' }}>
        <div className="container" style={{ position: 'relative' }}>

          {/* Desktop Left/Right Fade/Controls can be added here if strictly needed, but native scroll is best for responsiveness */}

          <nav className="nav-links" style={{
            display: 'flex',
            // Reverted to nowrap to keep horizontal on desktop. Adjusted width constraints to fit all.
            justifyContent: isMobile ? 'flex-start' : 'space-between',
            flexWrap: isMobile ? 'wrap' : 'nowrap',
            overflowX: isMobile ? 'visible' : 'visible', // Ensure no hidden overflow clipping if possible
            padding: isMobile ? '10px' : '0',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: 'center',
            gap: isMobile ? '10px' : '0', // Zero gap, rely on padding/space-between
            width: '100%'
          }}>
            {CATEGORIES_KEYS.map(cat => {
              // @ts-ignore - dynamic key access
              const name = t.menu[cat.key];
              return (
                <Link key={cat.key} to={cat.key === "contacto" ? "/contacto" : `/categoria/${name.toLowerCase().replace(/ /g, '-')}`} className="nav-link-item" style={{
                  display: 'flex',
                  flexDirection: isMobile ? 'row' : 'column',
                  alignItems: 'center',
                  justifyContent: isMobile ? 'flex-start' : 'center',
                  padding: isMobile ? '10px' : '10px 5px', // Reduce desktop padding
                  minWidth: isMobile ? '100%' : 'auto', // Allow shrinkage on desktop
                  flex: isMobile ? 'none' : '1', // Distribute space evenly on desktop
                  color: '#fff',
                  fontSize: isMobile ? '14px' : '9px', // Small font to fit horizontal
                  textAlign: isMobile ? 'left' : 'center',
                  textDecoration: 'none',
                  height: 'auto',
                  width: isMobile ? '100%' : 'auto',
                  gap: isMobile ? '15px' : '4px'
                }} onClick={() => isMobile && setMenuOpen(false)}>
                  <div style={{ fontSize: isMobile ? '20px' : '18px' }}>{cat.icon}</div>
                  <span style={{ fontWeight: 'bold', lineHeight: '1.1', textTransform: 'uppercase', whiteSpace: isMobile ? 'normal' : 'nowrap' }}>{name}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}