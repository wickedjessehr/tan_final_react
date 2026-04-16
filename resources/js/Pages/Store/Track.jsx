import ShopLayout from '@/Layouts/ShopLayout';
import { Head, Link } from '@inertiajs/react';
import { formatCurrency } from '@/lib/format';

export default function Track({ order }) {
    if (!order) {
        return (
            <ShopLayout>
                <Head title="Track Order" />
                <div style={{ padding: '5rem 1rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', opacity: 0.25, marginBottom: '1rem' }}>📦</div>
                    <h1 className="section-title">Order Not Found</h1>
                    <p className="hero-sub">Enter your order number to track.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <Link className="btn-gold" href="/shop">Continue Shopping</Link>
                    </div>
                </div>
            </ShopLayout>
        );
    }

    const statusIcon = {
        'Pending': '⏳',
        'Paid': '💳',
        'Shipped': '🚚',
        'Completed': '✅'
    }[order.status];

    const statusColor = {
        'Pending': { bg: 'rgba(201, 168, 76, 0.15)', text: 'var(--gold2)', border: 'rgba(201, 168, 76, 0.3)' },
        'Paid': { bg: 'rgba(74, 124, 89, 0.2)', text: '#7fc99a', border: 'rgba(74, 124, 89, 0.3)' },
        'Shipped': { bg: 'rgba(100, 149, 237, 0.15)', text: '#91b4f5', border: 'rgba(100, 149, 237, 0.3)' },
        'Completed': { bg: 'rgba(130, 100, 200, 0.15)', text: '#c4adf5', border: 'rgba(130, 100, 200, 0.3)' }
    }[order.status];

    return (
        <ShopLayout breadcrumbs={[
            { label: 'Track Order', current: true }
        ]}>
            <Head title={`Order #${order.order_number}`} />

            <div className="max-w-4xl mx-auto p-6">
                <div className="text-center mb-8">
                    <div className="text-5xl mb-4">{statusIcon}</div>
                    <h1 className="text-2xl font-bold" style={{ color: 'var(--cream)' }}>Order #{order.order_number}</h1>
                    <div className="status-pill" style={{
                        ...statusColor,
                        padding: '12px 24px',
                        fontSize: '1rem',
                        display: 'inline-flex'
                    }}>
                        {order.status}
                    </div>
                    <div className="table-muted" style={{ marginTop: '0.5rem' }}>
                        Placed on {order.created_at.slice(0,10)}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
                        <h3 className="font-semibold mb-4" style={{ color: 'var(--cream)' }}>Shipping Details</h3>
                        <div className="space-y-2 text-sm" style={{ color: 'var(--text2)' }}>
                            <div><strong>{order.customer_name}</strong></div>
                            <div>{order.email}</div>
                            <div>{order.phone}</div>
                            <div>{order.address}</div>
                            <div>{order.city}, {order.province} {order.zip_code}</div>
                            <div>{order.region}</div>
                            {order.notes && (
                                <div className="mt-4 p-3" style={{ background: 'var(--bg2)', borderRadius: '4px', border: '1px solid var(--border)' }}>
                                    <strong style={{ color: 'var(--cream)' }}>Notes:</strong> {order.notes}
                                </div>
                            )}
                        </div>
                    </div>

                    <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
                        <h3 className="font-semibold mb-4" style={{ color: 'var(--cream)' }}>Order Summary</h3>
                        <div className="space-y-2">
                            <div className="flex justify-between"><span>Subtotal</span><span style={{ color: 'var(--gold2)' }}>{formatCurrency(order.subtotal)}</span></div>
                            <div className="flex justify-between"><span>Shipping</span><span style={{ color: 'var(--gold2)' }}>{order.shipping_fee ? formatCurrency(order.shipping_fee) : 'FREE'}</span></div>
                            <div className="flex justify-between"><span>Tax</span><span style={{ color: 'var(--gold2)' }}>{formatCurrency(order.tax)}</span></div>
                            <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2" style={{ borderColor: 'var(--border)', color: 'var(--cream)' }}>
                                <span>Total</span><span>{formatCurrency(order.total)}</span>
                            </div>
                            <div className="flex justify-between text-sm" style={{ color: 'var(--muted)' }}>
                                <span>Payment</span><span>{order.payment_method.toUpperCase()}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold mb-4 text-lg" style={{ color: 'var(--cream)' }}>Order Items</h3>
                    <div className="overflow-x-auto" style={{ background: 'var(--surface)', borderRadius: '8px', border: '1px solid var(--border)', overflow: 'hidden' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead style={{ background: 'var(--bg2)' }}>
                                <tr>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--muted)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'DM Mono, monospace' }}>Item</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--muted)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'DM Mono, monospace' }}>Qty</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--muted)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'DM Mono, monospace' }}>Price</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--muted)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'DM Mono, monospace' }}>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.items.map((item, index) => (
                                    <tr key={index} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <div className="flex items-center gap-3">
                                                <span style={{ fontSize: '1.5rem' }}>{item.product_snapshot?.icon || '📦'}</span>
                                                <div>
                                                    <div style={{ color: 'var(--cream2)', fontWeight: '500' }}>{item.product_name || item.name}</div>
                                                    <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{item.category_name}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem', color: 'var(--text2)' }}>{item.quantity}</td>
                                        <td style={{ padding: '1rem', color: 'var(--text2)' }}>{formatCurrency(item.unit_price)}</td>
                                        <td style={{ padding: '1rem', color: 'var(--gold2)', fontWeight: '500' }}>{formatCurrency(item.line_total)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="text-center mt-12 space-x-4">
                    <Link className="btn-outline" href="/shop">Continue Shopping</Link>
                    <Link className="btn-gold" href="/profile/orders">My Orders</Link>
                </div>
            </div>
        </ShopLayout>
    );
}
