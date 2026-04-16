import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency } from '@/lib/format';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ stats, salesChart, lowStockProducts }) {
    const maxValue = Math.max(...salesChart.map((month) => month.value), 1);

    return (
        <AdminLayout section="dashboard">
            <Head title="Admin Dashboard" />

            <div className="admin-header" style={{ marginBottom: '2rem' }}>
                <div className="admin-title">Dashboard Overview</div>
                <div className="table-muted">Last updated: {new Date().toLocaleString()}</div>
            </div>

            <div className="stats-grid" style={{ marginBottom: '2rem' }}>
                <div className="stat-card">
                    <div className="stat-card-val">{formatCurrency(stats.sales)}</div>
                    <div className="table-muted">Total Sales</div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-val">{stats.orders}</div>
                    <div className="table-muted">Total Orders</div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-val">{stats.customers}</div>
                    <div className="table-muted">Total Customers</div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-val">{stats.low_stock}</div>
                    <div className="table-muted">Low Stock Alerts</div>
                </div>
            </div>

            <div className="chart-wrap">
                <div className="table-label">Monthly Sales — 2026</div>
                <div className="chart-bar-wrap">
                    {salesChart.map((month) => (
                        <div className="chart-bar" key={month.label} style={{ height: `${Math.max(10, (month.value / maxValue) * 100)}%` }} />
                    ))}
                </div>
                <div className="chart-labels">
                    {salesChart.map((month) => (
                        <div className="chart-label" key={month.label}>
                            {month.label}
                        </div>
                    ))}
                </div>
            </div>

            <div className="table-wrap">
                <div className="admin-header" style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
                    <div className="table-label">Low Stock Alerts</div>
                    <Link className="btn-outline" href="/admin/products">
                        Manage Products
                    </Link>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Stock</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lowStockProducts.map((product) => (
                            <tr key={product.id}>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>
                                    <span className="low-stock-badge">{product.stock} left</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}
