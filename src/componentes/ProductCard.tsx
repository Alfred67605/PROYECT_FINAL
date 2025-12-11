import { useI18n } from '../context/I18nContext';

type Props = { title: string; price: number; image: string };
export default function ProductCard({ title, price, image }: Props) {
  const { t, lang } = useI18n();
  const currency = lang === 'es' ? '$u' : '$u';
  return (
    <article className="product-card">
      <img src={image} alt={title} />
      <div className="product-card__info">
        <h4>{title}</h4>
        <p>{t.home.now} {currency} {price}</p>
      </div>
    </article>
  );
}