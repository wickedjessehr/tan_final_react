import Pagination from '@/Components/Pagination';
import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency, paymentLabel, statusClass } from '@/lib/format';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Orders({ orders, filters }) {
    const [selectedOrder, setSelectedOrder] = useState(null);
    const statusForm = useForm({ status: 'Pending' });

    const submitFilters = (next) => {
        router.get('/admin/orders', next, { preserveState: true, preserveScroll: true });
    };

    const openOrder = (order) => {
        setSelectedOrder(order);
        statusForm.setData('status', order.status);
    };

    return (
        <AdminLayout section="orders">
            <Head title="Admin Orders" />

            <div className="admin-header" style={{ marginBottom: '1.5rem' }}>
                <div className="admin-title">Order Management</div>
                <div className="admin-toolbar">
                    <input
                        className="search-input"
                        defaultValue={filters.search}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                submitFilters({ ...filters, search: event.currentTarget.value });
                            }
                        }}
                        placeholder="Search orders..."
                        style={{ maxWidth: '240px' }}
                    />
                    <select className="sort-select" defaultValue={filters.status || ''} onChange={(event) => submitFilters({ ...filters, status: event.target.value })}>
                        <option value="">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
            </div>

            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Order #</th>
                            <th>Customer</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.data.map((order) => (
                            <tr key={order.id}>
                                <td>{order.order_number}</td>
                                <td>
                                    <div style={{ color: 'var(--cream2)' }}>{order.customer_name}</div>
                                    <div className="table-muted" style={{ fontSize: '0.72rem' }}>{order.email}</div>
                                </td>
                                <td>{order.items_count} items</td>
                                <td>{formatCurrency(order.total)}</td>
                                <td>{order.created_at}</td>
                                <td><span className={statusClass(order.status)}>{order.status}</span></td>
                                <td>
                                    <button className="action-btn" onClick={() => openOrder(order)} type="button">
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Pagination links={orders.links} />

            {selectedOrder ? (
                <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
                    <div className="modal-card" onClick={(event) => event.stopPropagation()}>
                        <div className="modal-header">
                            <div className="modal-title">Order #{selectedOrder.order_number}</div>
                            <button className="btn-outline" onClick={() => setSelectedOrder(null)} type="button">
                                Close
                            </button>
                        </div>

                        <div className="form-row">
                            <div className="spec-item">
                                <div className="table-label">Customer</div>
                                <div>{selectedOrder.customer_name}</div>
                                <div className="table-muted">{selectedOrder.email}</div>
                                <div className="table-muted">{selectedOrder.phone}</div>
                            </div>
                            <div className="spec-item">
                                <div className="table-label">Shipping Address</div>
                                <div>{selectedOrder.address}</div>
                                <div className="table-muted">
                                    {selectedOrder.city}, {selectedOrder.province}, {selectedOrder.zip_code}
                                </div>
                                <div className="table-muted">{selectedOrder.region}</div>
                            </div>
                        </div>

                        <div style={{ marginTop: '1.5rem' }}>
                            <div className="table-label" style={{ marginBottom: '0.75rem' }}>Items Ordered</div>
                            {selectedOrder.items.map((item) => (
                                <div className="confirm-item" key={item.name}>
                                    <span>{item.name} × {item.quantity}</span>
                                    <span>{formatCurrency(item.line_total)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="summary-row" style={{ marginTop: '1rem' }}>
                            <span>Payment Method</span>
                            <span>{paymentLabel(selectedOrder.payment_method)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Total</span>
                            <span>{formatCurrency(selectedOrder.total)}</span>
                        </div>

                        <div style={{ marginTop: '1rem' }}>
                            <label className="form-label">Update Status</label>
                            <select className="form-input" onChange={(event) => statusForm.setData('status', event.target.value)} value={statusForm.data.status}>
                                <option value="Pending">Pending</option>
                                <option value="Paid">Paid</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>

                        <div className="summary-actions" style={{ justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                            <button
                                className="btn-gold"
                                onClick={() => statusForm.patch(`/admin/orders/${selectedOrder.id}/status`, { onSuccess: () => setSelectedOrder(null) })}
                                type="button"
                            >
                                Update Status
                            </button>
                        </div>
                    </div>
                </div>
            ) : null}
        </AdminLayout>
    );
}
