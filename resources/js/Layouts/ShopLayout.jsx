import FlashToast from '@/Components/FlashToast';
import { Link, useForm, usePage } from '@inertiajs/react';

function Breadcrumbs({ items = [] }) {
    if (!items.length) {
        return null;
    }

    return (
        <div className="breadcrumb">
            {items.map((item, index) => (
                <span key={`${item.label}-${index}`} className={item.current ? 'current' : ''}>
                    {item.href && !item.current ? <Link href={item.href}>{item.label}</Link> : item.label}
                    {index < items.length - 1 ? <span style={{ opacity: 0.45, marginLeft: '0.8rem' }}>/</span> : null}
                </span>
            ))}
        </div>
    );
}

export default function ShopLayout({ children, breadcrumbs = [], hideFooter = false }) {
    const { auth, cartCount } = usePage().props;
    const logout = useForm({});

    return (
        <div className="page-shell">
            <nav className="shop-nav">
                <Link className="nav-logo" href="/">
                    ♪ Music Shop <span>/ Fine Instruments</span>
                </Link>
                <div className="nav-links">
                    <Link href="/">Home</Link>
                    <Link href="/shop">Shop</Link>
                    {auth.user?.is_admin ? <Link href="/admin/dashboard">Admin</Link> : null}
                </div>
                <div className="nav-actions">

                    {auth.user ? (
                        <>
                            {auth.user.is_admin ? <Link className="btn-outline" href="/admin/dashboard">Admin Panel</Link> : null}
                            <button className="btn-outline" onClick={() => logout.post('/logout')}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="btn-outline px-5 py-2 rounded font-medium hover:bg-surface transition-all" href="/login">
                                Sign In
                            </Link>
                            <Link className="btn-gold px-6 py-2 rounded font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all" href="/register">
                                Get Started
                            </Link>
                        </>
                    )}
{!auth?.user?.is_admin && (
                        <>
                            <Link className="nav-btn" href="/cart" title="Cart">
                                🛒
                                <span className="badge">{cartCount}</span>
                            </Link>
                            <Link className="nav-btn" href="/profile/orders" title="Orders">
                                📦
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            <Breadcrumbs items={breadcrumbs} />
            <div className="screen-page">{children}</div>
            {!hideFooter ? (
                <>
                    <footer className="footer">
                        <div>
                            <div className="footer-brand">♪ Music Shop</div>
                            <div className="footer-tagline">
                                Premium music instruments for every performer. Sourced from the world&apos;s finest makers.
                            </div>
                        </div>
                        <div>
                            <div className="footer-heading">Shop</div>
                            <Link className="footer-link" href="/shop">
                                All Products
                            </Link>
                            <Link className="footer-link" href="/shop?category=guitars">
                                Guitars
                            </Link>
                            <Link className="footer-link" href="/shop?category=keyboards-piano">
                                Pianos
                            </Link>
                            <Link className="footer-link" href="/shop?category=drums-percussion">
                                Drums
                            </Link>
                        </div>
                        <div>
                            <div className="footer-heading">Account</div>
                            <Link className="footer-link" href="/login">
                                Login
                            </Link>
                            <Link className="footer-link" href="/register">
                                Register
                            </Link>
{!auth?.user?.is_admin && (
                                <Link className="footer-link" href="/cart">
                                    Cart
                                </Link>
                            )}
                        </div>
                        <div>
                            <div className="footer-heading">Info</div>
                            <span className="footer-link">About Us</span>
                            <span className="footer-link">Contact</span>
                            <span className="footer-link">Shipping Policy</span>
                            <span className="footer-link">Returns</span>
                        </div>
                    </footer>
                    <div className="footer-copy">© 2026 Music Shop Fine Instruments. All rights reserved.</div>
                </>
            ) : null}
            <FlashToast />
        </div>
    );
}
