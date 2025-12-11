import React, { useState, useEffect } from 'react';
import BannerCarousel from '../componentes/BannerCarosel';
import { useI18n } from '../context/I18nContext';

// Category Images
import imgPlantas from '../assets/imagenes/plantas_artificiales.png';
import imgFerreteria from '../assets/imagenes/ferreteria.png';
import imgCocina from '../assets/imagenes/cocina.png';

// Feature Images
import mopaImg from '../assets/imagenes/mopa_trapeador.webp';
import panelImg from '../assets/imagenes/panelWpc_decorativo.webp';

// Bottom Category Images
import catJardin from '../assets/imagenes/jardin_exterior.png';
import catBano from '../assets/imagenes/articulos_de_baño.png';
import catInfantil from '../assets/imagenes/zona_infantil.png';

// Products Imports
import prod1 from '../assets/imagenes/productos31_5098.webp'; // Lamp Solar
import prod2 from '../assets/imagenes/productos31_6202.webp';
import prod3 from '../assets/imagenes/productos31_6547.webp';
import prod4 from '../assets/imagenes/productos31_4764.webp';
import prod5 from '../assets/imagenes/50_luces_led.webp'; // Lights
import prod6 from '../assets/imagenes/lampara_del_himalaya.webp'; // Lamp
import prod7 from '../assets/imagenes/lampara.webp'; // Lamp
import prod8 from '../assets/imagenes/productos31_4791.webp';
import prod9 from '../assets/imagenes/productos33_8921.webp';
import prod10 from '../assets/imagenes/productos31_5050.webp';
import prod11 from '../assets/imagenes/productos31_4652.webp';
import prod12 from '../assets/imagenes/productos31_4743.webp';
import prod13 from '../assets/imagenes/productos31_4756.webp';
import prod14 from '../assets/imagenes/productos31_4805.webp';
import prod15 from '../assets/imagenes/productos31_4933.webp';
import prod16 from '../assets/imagenes/productos33_4854.webp';


// Interface for Product
interface Product {
    id: string | number;
    name: string;
    price: string;
    img: string;
}

// Reusable Carousel Component
const ProductCarousel = ({ products }: { products: Product[] }) => {
    const [startIndex, setStartIndex] = useState(0);
    const [itemsToShow, setItemsToShow] = useState(4);
    const { t } = useI18n();

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) setItemsToShow(1);
            else if (window.innerWidth < 1024) setItemsToShow(2);
            else setItemsToShow(4);
        };
        handleResize(); // Init
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const nextSlide = () => {
        setStartIndex((prev) => (prev + 1) % (Math.max(1, products.length - itemsToShow + 1)));
    };

    const prevSlide = () => {
        setStartIndex((prev) => (prev - 1 < 0 ? Math.max(0, products.length - itemsToShow) : prev - 1));
    };

    const displayProducts = [];
    for (let i = 0; i < itemsToShow; i++) {
        displayProducts.push(products[(startIndex + i) % products.length]);
    }

    return (
        <div className="product-carousel-container" style={{ position: 'relative', overflow: 'hidden', padding: '0 40px' }}>
            <button onClick={prevSlide} style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', zIndex: 10, background: 'var(--white)', border: '1px solid var(--border-color)', color: 'var(--text-dark)', padding: '10px', borderRadius: '50%', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}>◀</button>

            <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${itemsToShow}, 1fr)`, gap: '20px' }}>
                {displayProducts.map((prod, idx) => (
                    <div key={`${prod.id}-${idx}`} className="product-card" style={{ position: 'relative', border: '1px solid transparent', boxShadow: 'none', background: 'var(--white)', borderRadius: '8px', padding: '10px' }}>
                        <div style={{ position: 'absolute', right: 0, top: 0, color: 'var(--text-light)', cursor: 'pointer' }}>♥</div>

                        <div className="product-image" style={{ height: '200px', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img src={prod.img} alt={prod.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>

                        <h3 className="product-name" style={{ fontSize: '13px', color: 'var(--text-dark)', marginBottom: '5px', minHeight: '2.5em' }}>{prod.name}</h3>
                        <div className="product-price" style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px', color: 'var(--text-dark)' }}>$U {prod.price}</div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            <input type="number" defaultValue="1" style={{ width: '40px', padding: '5px', textAlign: 'center', border: '1px solid var(--border-color)', background: 'var(--background-light)', color: 'var(--text-dark)' }} />
                            <button className="btn-add" style={{ background: '#FF4500', width: 'auto', flex: 1, textTransform: 'uppercase', color: '#fff', border: 'none', padding: '8px', cursor: 'pointer', borderRadius: '4px' }}>{t.home.buy}</button>
                        </div>
                    </div>
                ))}
            </div>

            <button onClick={nextSlide} style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', zIndex: 10, background: 'var(--white)', border: '1px solid var(--border-color)', color: 'var(--text-dark)', padding: '10px', borderRadius: '50%', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}>▶</button>
        </div>
    );
};

// Component for Category Cards (top)
const CategoryCard = ({ title, img }: { title: string, img: string }) => (
    <div className="category-card" style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', background: 'var(--white)' }}>
        <img src={img} alt={title} style={{ width: '100%', height: 'auto', display: 'block' }} />
    </div>
);

// Component for Bottom Category Cards (Real Size)
const BottomCategoryCard = ({ title, img }: { title: string, img: string }) => (
    <div className="bottom-category-card" style={{ position: 'relative', marginBottom: '20px' }}>
        <img src={img} alt={title} style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} />
    </div>
);

export default function Home() {
    const { t } = useI18n();

    // Reconstruct lists with translations inside the component
    const MAIN_CATEGORIES = [
        { title: t.home.artificialPlants, img: imgPlantas },
        { title: t.home.hardware, img: imgFerreteria },
        { title: t.home.kitchen, img: imgCocina },
    ];

    const BOTTOM_CATEGORIES = [
        { title: t.home.gardenExterior, img: catJardin },
        { title: t.home.bathroomArticles, img: catBano },
        { title: t.home.kidsZone, img: catInfantil },
    ];

    // LIGHTING PRODUCTS (Exclusive + Related Tools)
    const LIGHTING_PRODUCTS = [
        { id: 'l1', name: t.products.solarLamp, price: "200", img: prod1 },
        { id: 'l2', name: t.products.ledLights, price: "145", img: prod5 },
        { id: 'l3', name: t.products.himalayanLamp, price: "495", img: prod6 },
        { id: 'l4', name: t.products.aluLamp, price: "1.650", img: prod7 },
        { id: 'l5', name: t.products.spare, price: "90", img: prod15 },
        { id: 'l6', name: t.products.tool, price: "190", img: prod4 },
        { id: 'l7', name: t.products.toolSet, price: "450", img: prod11 },
    ];

    // GENERAL PRODUCTS (All others excluding Lighting/Tools)
    const GENERAL_PRODUCTS = [
        { id: 'g1', name: t.products.decoProd, price: "850", img: prod2 },
        { id: 'g2', name: t.products.kitchenAcc, price: "320", img: prod3 },
        { id: 'g4', name: t.products.lintRemover, price: "1.200", img: prod8 },
        { id: 'g5', name: t.products.shoeStorage, price: "2.500", img: prod9 },
        { id: 'g6', name: t.products.kibbleContainer, price: "550", img: prod10 },
        { id: 'g8', name: t.products.dogToy, price: "150", img: prod12 },
        { id: 'g9', name: t.products.hairRemover, price: "280", img: prod13 },
        { id: 'g10', name: t.products.machine, price: "350", img: prod14 },
        { id: 'g12', name: t.products.basket, price: "3.500", img: prod16 },
    ];

    return (
        <div>
            {/* Hero Carousel */}
            <BannerCarousel />

            {/* Main Categories */}
            <section className="container" style={{ marginTop: '20px', marginBottom: '40px' }}>
                <div className="category-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                    {MAIN_CATEGORIES.map((cat, idx) => (
                        <CategoryCard key={idx} title={cat.title} img={cat.img} />
                    ))}
                </div>
            </section>

            {/* Featured Promo Section */}
            <section className="container" style={{ marginBottom: '60px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px' }}>

                    {/* Left: Mopa */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: '1 1 400px', background: 'var(--white)', padding: '20px', borderRadius: '10px' }}>
                        <div style={{ flex: 1 }}>
                            <img src={mopaImg} alt="Mopa" style={{ width: '100%', maxWidth: '300px', objectFit: 'contain' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px', color: 'var(--text-dark)' }}>{t.home.promoMopaTitle}</h2>
                            <div style={{ background: '#D15B5B', color: 'white', display: 'inline-block', padding: '5px 10px', borderRadius: '4px', fontSize: '12px', marginBottom: '5px' }}>{t.home.now}</div>
                            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#D15B5B' }}>$U 290</div>
                        </div>
                    </div>

                    {/* Right: Panel */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', position: 'relative', flex: '1 1 400px', background: 'var(--white)', padding: '20px', borderRadius: '10px' }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, background: '#E87E7E', color: 'white', padding: '5px 10px', fontSize: '10px', fontWeight: 'bold', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span>★</span> {t.home.featured}
                        </div>
                        <div style={{ flex: 1 }}>
                            <img src={panelImg} alt="Panel" style={{ width: '100%', maxWidth: '300px', objectFit: 'contain' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px', color: 'var(--text-dark)' }}>{t.home.promoPanelTitle}</h2>
                            <div style={{ background: '#D15B5B', color: 'white', display: 'inline-block', padding: '5px 10px', borderRadius: '4px', fontSize: '12px', marginBottom: '5px' }}>{t.home.now}</div>
                            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#D15B5B' }}>$U 1.750</div>
                        </div>
                    </div>

                </div>
            </section>

            {/* General Products Carousel (Destacados/Top) */}
            <section className="container">
                <ProductCarousel products={GENERAL_PRODUCTS} />
            </section>

            {/* Illumination Section (Red Bar) */}
            <section style={{ background: '#D15B5B', padding: '10px 0', margin: '40px 0 20px 0' }}>
                <div className="container">
                    <h2 style={{ color: 'white', margin: 0, textAlign: 'center', fontSize: '16px', textTransform: 'uppercase' }}>{t.home.illumination}</h2>
                </div>
            </section>

            {/* Lighting Carousel */}
            <section className="container" style={{ marginBottom: '60px' }}>
                <ProductCarousel products={LIGHTING_PRODUCTS} />
            </section>

            {/* Bottom Categories (Real Size) */}
            <section className="container" style={{ marginBottom: '60px' }}>
                {/* Replaced fixed grid with auto-fit logic */}
                <div className="category-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                    {BOTTOM_CATEGORIES.map((cat, idx) => (
                        <BottomCategoryCard key={idx} title={cat.title} img={cat.img} />
                    ))}
                </div>
            </section>

            {/* Footer space to match image */}
            <div style={{ height: '50px' }}></div>
        </div>
    );
}
