type Props = { title: string; image: string };
export default function CategoryCard({ title, image }: Props) {
  return (
    <div className="category-card" style={{ position: 'relative', cursor: 'pointer' }}>
      <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div className="category-badge">
        {title}
      </div>
    </div>
  );
}