import FlashToast from '@/Components/FlashToast';
import { Link, useForm } from '@inertiajs/react';

export default function AdminLayout({ children, section, pendingOrdersCount = 0 }) {
    const logout = useForm({});

    return (
        <div className="page-shell">
            <nav className="shop-nav">
                <Link className="nav-logo" href="/">
                    ♪ Music Shop <span>/ Admin</span>
                </Link>
                <div className="nav-actions">
                    <Link className="btn-outline" href="/">
                        Back to Store
                    </Link>
                    <button className="btn-outline" onClick={() => logout.post('/logout')}>
                        Logout
                    </button>
                </div>
            </nav>

            <div className="admin-layout">
                <aside className="admin-sidebar">
                    <div className="admin-sidebar-title">Admin Panel</div>
                    <Link className={`admin-nav-item ${section === 'dashboard' ? 'active' : ''}`} href="/admin/dashboard">
                        📊 Dashboard
                    </Link>
                    <Link className={`admin-nav-item ${section === 'products' ? 'active' : ''}`} href="/admin/products">
                        🎸 Product Management
                    </Link>
                    <Link className={`admin-nav-item ${section === 'orders' ? 'active' : ''}`} href="/admin/orders">
                        📦 Order Management
                        {pendingOrdersCount > 0 && (
                            <span className="admin-badge">{pendingOrdersCount}</span>
                        )}
                    </Link>
                </aside>
                <main className="admin-main">{children}</main>
            </div>
            <FlashToast />
        </div>
    );
}
