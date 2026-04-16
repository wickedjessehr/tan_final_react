import ProductCard from '@/Components/ProductCard';
import ShopLayout from '@/Layouts/ShopLayout';
import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { formatCurrency } from '@/lib/format';


export default function Landing({ featuredProducts, categories, stats }) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const numSlides = featuredProducts.length;

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % numSlides);
        }, 4000);

        return () => clearInterval(interval);
    }, [numSlides]);

    const goToSlide = (direction) => {
        setCurrentSlide((prev) => direction === 'next' ? (prev + 1) % numSlides : (prev - 1 + numSlides) % numSlides);
    };

    return (
        <ShopLayout>
            <Head title="Music Shop" />


            <section className="hero">
                <div className="hero-bg" />
                <div className="hero-lines" />

    <div className="hero-img-block">
        <div className="hero-slideshow">
            <div className="slideshow-container">
                <div className="slideshow-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                    {featuredProducts.map((product) => (
                        <div className="slideshow-slide" key={product.id}>
                            {product.image_url ? (
                                <img
                                    src={product.image_url}
                                    alt={product.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            ) : (
                                <div style={{ fontSize: '8rem', opacity: 0.15 }}>{product.icon}</div>
                            )}
                        </div>
                    ))}
                </div>
                <button
                    className="slide-btn prev"
                    onClick={() => goToSlide('prev')}
                    aria-label="Previous"
                >‹</button>
                <button
                    className="slide-btn next"
                    onClick={() => goToSlide('next')}
                    aria-label="Next"
                >›</button>
            </div>
        </div>
    </div>

                <div className="hero-content">
                    <div className="hero-tag">Est. 2015 — Music Shop</div>
                    <h1 className="hero-title">
                        Play Your <em>True</em>
                        <br />
                        Sound
                    </h1>
                    <p className="hero-sub">
                        Curated instruments for performers, composers, and collectors. From vintage acoustics to modern electric,
                        every piece tells a story.
                    </p>
                    <div className="hero-actions">
                        <Link className="btn-gold" href="/shop">
                            Shop Now
                        </Link>
                        <Link className="btn-outline" href={`/products/${featuredProducts[0]?.slug}`}>
                            View Featured
                        </Link>
                    </div>
                </div>
                <div className="hero-stat">
                    {stats.map((stat) => (
                        <div key={stat.label} style={{ textAlign: 'right' }}>
                            <div className="stat-num">{stat.value}</div>
                            <div className="table-muted" style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>




            </section>

            <section className="section">
                <div className="listing-header" style={{ marginBottom: '2rem' }}>
                    <div>
                        <div className="section-tag">↗ Curated Selection</div>
                        <h2 className="section-title">
                            Featured <em>Instruments</em>
                        </h2>
                    </div>
                    <Link className="btn-outline" href="/shop">
                        View All
                    </Link>
                </div>
                <div className="products-grid">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            <hr className="divider" />

            <section className="section">
                <div className="section-tag">Browse By Category</div>
                <h2 className="section-title" style={{ marginBottom: '2rem' }}>
                    Explore <em>Every</em> Sound
                </h2>
                <div className="categories-grid">
                    {categories.map((category) => (
                        <Link className="cat-card" href={`/shop?category=${category.slug}`} key={category.id}>
                            <div style={{ fontSize: '3rem' }}>{category.icon}</div>
                            <div className="cat-name">{category.name}</div>
                            <div className="cat-count">{category.count} items</div>
                        </Link>
                    ))}
                </div>
            </section>

            <div className="cta-banner">
                <div>
                    <h2 className="cta-title">
                        Ready to Find Your <em>Perfect</em> Instrument?
                    </h2>
                    <p className="hero-sub">Free shipping on orders above ₱5,000. 30-day return policy.</p>
                </div>
                <Link className="btn-gold" href="/shop">
                    Shop Now →
                </Link>
            </div>
        </ShopLayout>
    );
}
