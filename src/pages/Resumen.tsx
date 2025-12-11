import SectionTitle from '../componentes/SectionTitle';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';

type Data = { nombre: string; email: string; mensaje: string };

export default function Resumen() {
  const { t } = useI18n();
  const nav = useNavigate();
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('contacto');
    if (raw) setData(JSON.parse(raw));
  }, []);

  if (!data) {
    return (
      <>
        <SectionTitle text={t.resume.title} />
        <p>{t.resume.noData}</p>
        <button className="btn" onClick={() => nav('/contacto')}>{t.resume.goToForm}</button>
      </>
    );
  }

  return (
    <>
      <SectionTitle text={t.resume.title} />
      <div className="card">
        <p><strong>{t.contact.nameLabel.replace(' *', '')}:</strong> {data.nombre}</p>
        <p><strong>{t.contact.emailLabel.replace(' *', '')}:</strong> {data.email}</p>
        <p><strong>{t.contact.messageLabel.replace(' *', '')}:</strong> {data.mensaje}</p>
      </div>
      <button className="btn" onClick={() => nav('/contacto')}>{t.resume.edit}</button>
    </>
  );
}