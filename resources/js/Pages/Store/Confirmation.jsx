    import ShopLayout from '@/Layouts/ShopLayout';
import { formatCurrency } from '@/lib/format';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Confirmation({ order }) {
    const { auth } = usePage().props;

    return (
        <ShopLayout hideFooter>
            <Head title="Order Confirmation" />

            <div className="confirm-page">
                <div className="confirm-card">
                    <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🎉</div>
                    <h1 className="confirm-thanks">Thank You for Your Order!</h1>
                    <p className="confirm-sub">Your order has been placed and is being processed. You will receive a confirmation update shortly.</p>
                    <div className="order-num">
                        <div className="table-label">Order Number</div>
                        <div className="order-num-val">#{order.order_number}</div>
                        <div className={`status-pill status-${order.status}`} style={{ marginTop: '0.5rem', justifyContent: 'center' }}>{order.status}</div>
                    </div>

                    <div style={{ marginTop: '2rem', textAlign: 'left' }}>
                        <div className="section-tag">Order Summary</div>
                        {order.items.map((item) => (
                            <div className="confirm-item" key={item.name}>
                                <span>{item.name} × {item.quantity}</span>
                                <span>{formatCurrency(item.line_total)}</span>
                            </div>
                        ))}
                        <div className="confirm-item" style={{ borderTop: '2px solid var(--border)', marginTop: '0.5rem', paddingTop: '1rem' }}>
                            <strong>Total Paid</strong>
                            <strong>{formatCurrency(order.total)}</strong>
                        </div>
                    </div>

                    <div className="confirm-actions" style={{ justifyContent: 'center', marginTop: '2rem' }}>
                        <Link className="btn-outline" href="/">
                            ← Continue Shopping
                        </Link>
                        <Link className="btn-gold" href="/profile/orders">
                            View Orders
                        </Link>
                    </div>
                </div>
            </div>
        </ShopLayout>
    );
}
