import ShopLayout from '@/Layouts/ShopLayout';
import { formatCurrency } from '@/lib/format';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function Cart({ items, subtotal, shipping_fee, tax, total }) {
    const { auth } = usePage().props;

    return (
        <ShopLayout
            breadcrumbs={[
                { label: 'Home', href: '/' },
                { label: 'Shopping Cart', current: true },
            ]}
        >
            <Head title="Cart" />

            <section className="section">
                <div className="listing-header">
                    <div>
                        <div className="section-tag">Your Cart</div>
                        <h2 className="section-title">
                            Shopping <em>Cart</em>
                        </h2>
                    </div>
                    <div className="table-muted">
                        {items.length} {items.length === 1 ? 'item' : 'items'}
                    </div>
                </div>

                {items.length ? (
                    <div className="cart-items">
                        {items.map((item) => (
                            <div className="cart-item" key={item.product_id}>
                                <div className="cart-item-img">
                                    {item.image_url ? (
                                        <img
                                            src={item.image_url}
                                            alt={item.name}
                                            style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: '6px' }}
                                        />
                                    ) : (
                                        <span style={{ fontSize: '2rem' }}>{item.icon}</span>
                                    )}
                                </div>
                                <div>
                                    <div className="product-cat">{item.category}</div>
                                    <div className="cart-item-name">{item.name}</div>
                                    <div className="product-price">{formatCurrency(item.unit_price)}</div>
                                </div>
                                <div className="cart-item-controls">
                                    <div className="qty-control">
                                        <button className="qty-btn" onClick={() => router.patch(`/cart/${item.product_id}`, { quantity: Math.max(1, item.quantity - 1) })} type="button">
                                            −
                                        </button>
                                        <div className="qty-val">{item.quantity}</div>
                                        <button className="qty-btn" onClick={() => router.patch(`/cart/${item.product_id}`, { quantity: item.quantity + 1 })} type="button">
                                            +
                                        </button>
                                    </div>
                                    <div className="product-price">{formatCurrency(item.line_total)}</div>
                                    <button className="remove-btn" onClick={() => router.delete(`/cart/${item.product_id}`)} type="button">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div style={{ fontSize: '6rem', opacity: 0.25, marginBottom: '1rem' }}>🛒</div>
                        <div className="section-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                            Your cart is empty
                        </div>
                        <p className="hero-sub" style={{ marginBottom: '2rem' }}>
                            You haven't added any items to your cart yet.
                        </p>
                        <Link className="btn-gold" href="/shop">
                            Start Shopping →
                        </Link>
                    </div>
                )}

                {items.length > 0 && (
                    <div className="cart-summary" style={{ marginTop: '3rem', maxWidth: '400px', marginLeft: 'auto' }}>
                        <div className="section-tag" style={{ marginBottom: '1rem' }}>Order Summary</div>
                        <div className="summary-row" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                        <div className="summary-row" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}><span>Shipping</span><span>{shipping_fee ? formatCurrency(shipping_fee) : 'FREE'}</span></div>
                        <div className="summary-row" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}><span>Tax (12%)</span><span>{formatCurrency(tax)}</span></div>
                        <div className="summary-row total" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '700', borderTop: '2px solid var(--cream)', paddingTop: '1rem' }}><span>Total</span><span>{formatCurrency(total)}</span></div>
                        <Link className="btn-gold" href={auth.user ? '/checkout' : '/login'} style={{ display: 'block', textAlign: 'center', marginTop: '1.5rem' }}>
                            Proceed to Checkout →
                        </Link>
                    </div>
                )}
            </section>
        </ShopLayout>
    );
}
