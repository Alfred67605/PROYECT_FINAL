import React, { useState } from 'react';
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';
import logo from '../assets/imagenes/logo.jpg';
import { useI18n } from '../context/I18nContext';

export default function Contacto() {
  const { t } = useI18n();
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    email: '',
    pais: 'Bolivia',
    asunto: '',
    mensaje: '',
    boletin: true
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t.contact.simulated);
  };

  const inputStyle = {
    width: '100%',
    padding: '8px 0',
    border: 'none',
    borderBottom: '1px solid var(--border-color)',
    outline: 'none',
    fontSize: '14px',
    marginBottom: '20px',
    color: 'var(--text-dark)',
    background: 'transparent'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '14px',
    color: 'var(--text-light)',
    fontWeight: 'bold',
    marginBottom: '5px'
  };

  return (
    <div className="container" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif', color: 'var(--text-dark)' }}>

      {/* Page Title */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', color: 'var(--text-dark)', marginBottom: '10px' }}>{t.contact.title}</h1>
        <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>
          {t.contact.subtitle}<br />
          {t.contact.thanks}
        </p>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', marginBottom: '40px' }} />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>

        {/* Left Column: Info */}
        <div style={{ flex: '1 1 250px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: 'var(--text-dark)', marginBottom: '20px' }}>
            'PRO Accesorios - ProHome
          </h3>

          {/* Large P Logo Representation */}
          <div style={{ marginBottom: '30px' }}>
            {/* Using the full logo but large, or strictly sticking to image which has a specific 'P' 
                 Since we don't have the 'P' asset, we'll display the main logo 
             */}
            <img src={logo} alt="ProHome" style={{ height: '80px', objectFit: 'contain' }} />
          </div>

          <div style={{ fontSize: '13px', color: 'var(--text-dark)', fontWeight: 'bold', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaPhoneAlt /> <span>2900 7264</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaPhoneAlt /> <span>97 497 597</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaWhatsapp style={{ fontSize: '16px' }} /> <span>WhatsApp</span>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <FaMapMarkerAlt style={{ marginTop: '3px' }} />
              <span style={{ lineHeight: '1.4' }}>
                Cerro Largo 1173 entre Av.<br />
                Libertador y Cuareim<br />
                Centro, Montevideo Uruguay
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div style={{ flex: '1 1 600px', border: '1px solid var(--border-color)', borderRadius: '4px', overflow: 'hidden', background: 'var(--white)' }}>

          {/* Form Header */}
          <div style={{ background: 'var(--background-light)', padding: '15px', textAlign: 'center', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ margin: 0, fontSize: '14px', color: 'var(--text-dark)' }}>{t.contact.formTitle}</h3>
          </div>

          <div style={{ padding: '30px' }}>
            <form onSubmit={onSubmit}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>

                {/* Column 1 of Form */}
                <div style={{ flex: '1 1 250px' }}>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={labelStyle}>{t.contact.nameLabel}</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={form.nombre}
                      onChange={e => setForm({ ...form, nombre: e.target.value })}
                      required
                    />
                  </div>

                  <div style={{ marginBottom: '15px' }}>
                    <label style={labelStyle}>{t.contact.phoneLabel}</label>
                    <input
                      type="tel"
                      style={inputStyle}
                      value={form.telefono}
                      onChange={e => setForm({ ...form, telefono: e.target.value })}
                      required
                    />
                  </div>

                  <div style={{ marginBottom: '15px' }}>
                    <label style={labelStyle}>{t.contact.emailLabel}</label>
                    <input
                      type="email"
                      style={inputStyle}
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>

                  <div style={{ marginBottom: '15px' }}>
                    <select
                      style={{ ...inputStyle, background: 'var(--background-light)', padding: '10px', border: 'none', borderRadius: '4px', color: 'var(--text-dark)' }}
                      value={form.pais}
                      onChange={e => setForm({ ...form, pais: e.target.value })}
                    >
                      <option value="Bolivia">Bolivia</option>
                      <option value="Uruguay">Uruguay</option>
                      <option value="Argentina">Argentina</option>
                    </select>
                  </div>

                  <div style={{ marginTop: '20px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--text-light)' }}>
                      <input
                        type="checkbox"
                        checked={form.boletin}
                        onChange={e => setForm({ ...form, boletin: e.target.checked })}
                        style={{ accentColor: '#007bff' }}
                      />
                      <span style={{ color: '#D15B5B' }}>{t.contact.newsletterLabel}</span>
                    </label>
                  </div>
                </div>

                {/* Column 2 of Form */}
                <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={labelStyle}>{t.contact.subjectLabel}</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={form.asunto}
                      onChange={e => setForm({ ...form, asunto: e.target.value })}
                    />
                  </div>

                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <label style={labelStyle}>{t.contact.messageLabel}</label>
                    <textarea
                      style={{ ...inputStyle, borderBottom: '1px solid var(--border-color)', resize: 'none', height: '100px' }}
                      value={form.mensaje}
                      onChange={e => setForm({ ...form, mensaje: e.target.value })}
                      required
                    />
                    <div style={{ textAlign: 'right', color: 'var(--text-light)', fontSize: '12px' }}>//</div>
                  </div>
                </div>

              </div>

              {/* Submit Button & Footer */}
              <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <button
                  type="submit"
                  style={{
                    background: '#FF4500',
                    color: 'var(--white)',
                    border: 'none',
                    padding: '10px 40px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}
                >
                  {t.contact.send}
                </button>
                <div style={{ marginTop: '15px', fontSize: '11px', color: 'var(--text-light)' }}>
                  {t.contact.privacyNote}
                </div>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}