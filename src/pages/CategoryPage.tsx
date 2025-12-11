import React from 'react';
import { useParams } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';

export default function CategoryPage() {
    const { categoryName } = useParams();
    const { t } = useI18n();

    const PRODUCTS = [
        { id: 1, name: t.products.example1, price: "200", img: "https://via.placeholder.com/200" },
        { id: 2, name: t.products.example2, price: "145", img: "https://via.placeholder.com/200" },
        { id: 3, name: t.products.example3, price: "495", img: "https://via.placeholder.com/200" },
        { id: 4, name: t.products.example4, price: "1.650", img: "https://via.placeholder.com/200" },
        { id: 5, name: t.products.example5, price: "800", img: "https://via.placeholder.com/200" },
    ];

    return (
        <div className="container" style={{ padding: '60px 0' }}>
            <h1 style={{ textTransform: 'capitalize', color: 'var(--secondary-color)', marginBottom: '40px', borderBottom: '2px solid var(--primary-color)', display: 'inline-block' }}>
                {categoryName?.replace('-', ' ')}
            </h1>

            <div className="product-grid">
                {PRODUCTS.map(prod => (
                    <div key={prod.id} className="product-card" style={{ background: 'var(--white)', border: '1px solid transparent' }}>
                        <div className="product-image">
                            <img src={prod.img} alt={prod.name} style={{ opacity: 0.5 }} />
                        </div>
                        <h3 className="product-name" style={{ color: 'var(--text-dark)' }}>{prod.name}</h3>
                        <div className="product-price" style={{ color: 'var(--text-dark)' }}>$U {prod.price}</div>
                        <button className="btn-add">{t.home.buy}</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
