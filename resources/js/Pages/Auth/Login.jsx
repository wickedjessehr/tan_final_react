import ShopLayout from '@/Layouts/ShopLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status }) {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        form.post(route('login'));
    };

    return (
        <ShopLayout hideFooter>
            <Head title="Login" />
            <div className="auth-page">
                <div className="auth-art">
                    <div className="auth-art-symbol" style={{ fontSize: '9rem', opacity: 0.9 }}>
                        🎵
                    </div>
                </div>
                <div className="auth-form-wrap">
                    <form className="auth-form" onSubmit={submit}>
                        <div className="nav-logo" style={{ marginBottom: '1.5rem' }}>♪ Music Shop</div>
                        <h1 className="auth-title">Welcome Back</h1>
                        <p className="auth-sub">Sign in to access your account and orders.</p>

                        {status && (
                            <div className="alert alert-success">{status}</div>
                        )}

                        <div>
                            <label className="form-label">Email</label>
                            <input
                                className="form-input"
                                type="email"
                                value={form.data.email}
                                onChange={(e) => form.setData('email', e.target.value)}
                            />
                            {form.errors.email && <div className="text-red-500 text-sm mt-1">{form.errors.email}</div>}
                        </div>

                        <div style={{ marginTop: '1rem' }}>
                            <label className="form-label">Password</label>
                            <input
                                className="form-input"
                                type="password"
                                value={form.data.password}
                                onChange={(e) => form.setData('password', e.target.value)}
                            />
                            {form.errors.password && <div className="text-red-500 text-sm mt-1">{form.errors.password}</div>}
                        </div>

                        <div className="form-row" style={{ marginTop: '1rem', alignItems: 'center' }}>
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={form.data.remember}
                                    onChange={(e) => form.setData('remember', e.target.checked)}
                                />
                                <span>Remember me</span>
                            </label>
                        </div>

                        <button className="btn-gold" style={{ marginTop: '1.5rem', width: '100%' }} disabled={form.processing}>
                            {form.processing ? 'Signing In...' : 'Sign In →'}
                        </button>

                        <div className="table-muted" style={{ marginTop: '1.25rem', textAlign: 'center' }}>
                            Don&apos;t have an account? <Link className="auth-link" href="/register">Create one</Link>
                        </div>
                    </form>
                </div>
            </div>
        </ShopLayout>
    );
}
