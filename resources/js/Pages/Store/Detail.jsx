 import ProductCard from '@/Components/ProductCard';
import ShopLayout from '@/Layouts/ShopLayout';
import { formatCurrency } from '@/lib/format';
import { Head, useForm, usePage, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Detail({ product, relatedProducts }) {
    const [quantity, setQuantity] = useState(1);
    const { auth } = usePage().props;
    const form = useForm({
        product_id: product.id,
        quantity: 1,
    });

    return (
        <ShopLayout
            breadcrumbs={[
                { label: 'Home', href: '/' },
                { label: 'Shop', href: '/shop' },
                { label: product.name, current: true },
            ]}
        >
            <Head title={product.name} />

            <div className="detail-layout">
                <div className="detail-gallery">
                    <div className="detail-main-icon" style={{ fontSize: '11rem' }}>
                        {product.image_url ? (
                            <img
                                src={product.image_url}
                                alt={product.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        ) : (
                            product.icon
                        )}
                    </div>

                </div>

                <div className="detail-info">
                    <div className="detail-cat">
                        {product.category} — {product.brand}
                    </div>
                    <h1 className="detail-title">{product.name}</h1>
                    <div className="detail-price">{formatCurrency(product.price)}</div>
                    <div className={`stock-badge ${product.stock > 5 ? 'in-stock' : 'low-stock'}`}>
                        <span className="stock-dot" />
                        {product.stock_label} — {product.stock} units
                    </div>
                    <div className="detail-desc">{product.description}</div>

                    <div className="specs-grid">
                        {product.specs.map((spec) => (
                            <div className="spec-item" key={spec.label}>
                                <div className="table-label">{spec.label}</div>
                                <div>{spec.value}</div>
                            </div>
                        ))}
                    </div>

                    {!auth?.user?.is_admin ? (
                        <>
                            <div className="hero-actions" style={{ alignItems: 'flex-end' }}>
                                <div>
                                    <div className="form-label">Quantity</div>
                                    <div className="qty-control">
                                        <button className="qty-btn" onClick={() => setQuantity((current) => Math.max(1, current - 1))} type="button">
                                            −
                                        </button>
                                        <div className="qty-val">{quantity}</div>
                                        <button className="qty-btn" onClick={() => setQuantity((current) => current + 1)} type="button">
                                            +
                                        </button>
                                    </div>
                                </div>
                                <button
                                    className="btn-gold"
                                    onClick={() => {
                                        form.quantity = quantity;
                                        form.post('/cart');
                                    }}

                                    style={{ flex: 1, padding: '12px' }}
                                    disabled={form.processing}
                                >
                                    {form.processing ? 'Adding...' : 'Add to Cart 🛒'}
                                </button>
                            </div>
                        </>
                    ) : (
                        <div style={{ padding: '1.5rem', backgroundColor: 'rgba(251, 241, 199, 0.3)', borderRadius: '8px', border: '1px solid var(--cream)', display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1rem' }}>
                            <span style={{ fontSize: '1.25rem' }}>ℹ️</span>
                            <div>
                                As an admin, manage orders directly from the <Link href="/admin/dashboard" className="font-medium text-gold hover:underline">admin panel</Link>.
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <section className="section">
                <div className="section-tag">You May Also Like</div>
                <h2 className="section-title" style={{ marginBottom: '2rem' }}>
                    Related <em>Selections</em>
                </h2>
                <div className="products-grid">
                    {relatedProducts.map((related) => (
                        <ProductCard key={related.id} product={related} />
                    ))}
                </div>
            </section>
        </ShopLayout>
    );
}
