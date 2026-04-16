import ShopLayout from '@/Layouts/ShopLayout';
import { Head, Link } from '@inertiajs/react';
import { formatCurrency } from '@/lib/format';

export default function Orders({ orders }) {
    return (
        <ShopLayout
            breadcrumbs={[
                { label: 'Home', href: '/' },
                { label: 'Orders', current: true },
            ]}
        >
            <Head title="Orders" />

            <div className="py-8">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <section className="section">
                        <div className="listing-header">
                            <div>
                                <div className="section-tag">Your Orders</div>
                                <h2 className="section-title">
                                    Order <em>History</em>
                                </h2>
                            </div>
                            <div className="table-muted">
                                Showing <strong>{orders.data.length}</strong> orders
                            </div>
                        </div>

                        {orders.data.length ? (
                            <div className="cart-items">

                                {orders.data.map((order) => (
                                    <div key={order.id} className="cart-item">
                                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-6">
                                            <div>
                                                <div className="text-3xl font-bold" style={{ color: 'var(--gold)' }}>
                                                    #{order.order_number}
                                                </div>
                                                <div className="table-muted" style={{ fontSize: '0.9rem' }}>
                                                    Placed on {order.created_at}
                                                </div>
                                            </div>

                                        </div>

                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div>
                                                <h4 className="font-semibold mb-4 text-lg">Items ({order.items_count})</h4>
                                                <div className="space-y-3">
                                                    {order.items.map((item, index) => (
                                                        <div key={index} className="flex items-center gap-4 p-3" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                                                            <span style={{ fontSize: '1.2rem' }}>{item.icon || '📦'}</span>
                                                            <div className="flex-1">
                                                                <div className="font-medium" style={{ color: 'var(--cream2)' }}>{item.name}</div>
                                                                <div className="table-muted">{item.category_name}</div>
                                                            </div>
                                                            <div className="text-right">
                                                                <div style={{ fontWeight: '600' }}>{formatCurrency(item.unit_price)} × {item.quantity}</div>
                                                                <div className="product-price">{formatCurrency(item.line_total)}</div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold mb-4 text-lg">Order Details</h4>
                                                <div className="space-y-3 text-sm">
                                                    <div><span className="font-medium">Payment:</span> {order.payment_method.toUpperCase()}</div>
                                                    <div>
                                                        <span className="font-medium">Track:</span>
                                                        <Link href={`/track/${order.order_number}`} className="ml-2 text-blue-600 hover:text-blue-800">
                                                            Track Order →
                                                        </Link>
                                                    </div>
                                                    <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center mt-4 pt-4 border-t border-border">
                                                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                                                            order.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                                                            order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                                                            order.status === 'Paid' ? 'bg-amber-100 text-amber-800' :
                                                            'bg-gray-100 text-gray-800'
                                                        }`}>
                                                            {order.status}
                                                        </span>
                                                        <div className="text-xl font-bold" style={{ color: 'var(--gold)' }}>
                                                            {formatCurrency(order.total)}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div style={{ fontSize: '6rem', opacity: 0.15, marginBottom: '2rem' }}>📦</div>
                                <div className="section-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                                    No orders yet
                                </div>
                                <p className="hero-sub" style={{ fontSize: '1.1rem', marginBottom: '2.5rem', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto' }}>
                                    Your order history will appear here once you complete your first purchase.
                                </p>
                                <Link className="btn-gold" href="/shop" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                                    Start Shopping →
                                </Link>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </ShopLayout>
    );
}

