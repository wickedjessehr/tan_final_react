import ShopLayout from '@/Layouts/ShopLayout';
import { formatCurrency } from '@/lib/format';
import { Head, useForm, usePage } from '@inertiajs/react';

export default function Checkout({ checkout }) {
    const { auth } = usePage().props;
    const { items = [], subtotal = 0, shipping_fee = 0, tax = 0, total = 0 } = checkout || {};
    const form = useForm({
        shipping_name: auth.user?.name || '',
        shipping_address: '',
        shipping_city: '',
        shipping_zipcode: '',
        payment_method: 'cash',
    });

    return (
        <ShopLayout
            breadcrumbs={[
                { label: 'Home', href: '/' },
                { label: 'Cart', href: '/cart' },
                { label: 'Checkout', current: true },
            ]}
        >
            <Head title="Checkout" />

            <div className="checkout-layout">
                <form className="checkout-form" onSubmit={(event) => {
                    event.preventDefault();
                    form.post('/checkout');
                }}>
                    <h1 className="cart-page-title" style={{ fontSize: '2rem' }}>Checkout</h1>
                    <div className="checkout-section">
                        <div className="checkout-section-title"><span className="step-num">1</span> Shipping Information</div>
                        <div className="form-row">
                            <div>
                                <label className="form-label">Full Name</label>
                                <input className="form-input" onChange={(event) => form.setData('shipping_name', event.target.value)} value={form.data.shipping_name} />
                            </div>
                            <div>
                                <label className="form-label">City / Municipality</label>
                                <input className="form-input" onChange={(event) => form.setData('shipping_city', event.target.value)} value={form.data.shipping_city} />
                            </div>
                        </div>
                        <div style={{ marginTop: '1rem' }}>
                            <label className="form-label">Street Address</label>
                            <input className="form-input" onChange={(event) => form.setData('shipping_address', event.target.value)} value={form.data.shipping_address} />
                        </div>
                        <div className="form-row" style={{ marginTop: '1rem' }}>
                            <div>
                                <label className="form-label">ZIP Code</label>
                                <input className="form-input" onChange={(event) => form.setData('shipping_zipcode', event.target.value)} value={form.data.shipping_zipcode} />
                            </div>
                        </div>
                    </div>

                    <div className="checkout-section">
                        <div className="checkout-section-title"><span className="step-num">2</span> Payment Method</div>
                        <div className="payment-options">
                            <label className={`payment-option ${form.data.payment_method === 'cash' ? 'selected' : ''}`}>
                                <input checked={form.data.payment_method === 'cash'} name="payment" onChange={() => form.setData('payment_method', 'cash')} type="radio" />
                                <div><div>💵 Cash on Delivery</div><div className="table-muted">Pay when delivered</div></div>
                            </label>
                            <label className={`payment-option ${form.data.payment_method === 'card' ? 'selected' : ''}`}>
                                <input checked={form.data.payment_method === 'card'} name="payment" onChange={() => form.setData('payment_method', 'card')} type="radio" />
                                <div><div>💳 Credit/Debit Card</div><div className="table-muted">Secure card payment</div></div>
                            </label>
                        </div>
                    </div>

                    <button className="btn-gold" style={{ width: '100%' }} type="submit">
                        Place Order →
                    </button>
                </form>

                <div className="checkout-summary">
                    <div className="summary-title">Order Summary</div>
{items?.map((item) => (
                        <div className="checkout-item" key={item.product_id}>
                            <div className="checkout-item-icon">{item.image_url ? (
                                    <img
                                        src={item.image_url}
                                        alt={item.name}
style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: '6px', marginRight: '12px' }}
                                    />
                                ) : (
                                    <span style={{ fontSize: '1.5rem', marginRight: '12px' }}>{item.icon}</span>
                                )}</div>
                                <div>
                                    <div>{item.name}</div>
                                    <div className="table-muted">Qty: {item.quantity}</div>
                                </div>
                            <div>{formatCurrency(item.line_total)}</div>
                        </div>
                    ))}
                    <div style={{ marginTop: '1.5rem' }}>
                        <div className="summary-row"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                        <div className="summary-row"><span>Shipping</span><span>{shipping_fee ? formatCurrency(shipping_fee) : 'FREE'}</span></div>
                        <div className="summary-row"><span>Tax (12% VAT)</span><span>{formatCurrency(tax)}</span></div>
                        <div className="summary-row total"><span>Total</span><span className="val">{formatCurrency(total)}</span></div>
                    </div>
                </div>
            </div>
        </ShopLayout>
    );
}
