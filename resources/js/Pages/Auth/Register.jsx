import ShopLayout from '@/Layouts/ShopLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const form = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        form.post(route('register'), {
            onError: (errors) => console.log('Registration errors:', errors),
            onFinish: () => console.log('Registration finished'),
        });
    };

    return (
        <ShopLayout hideFooter>
            <Head title="Register" />
            <div className="auth-page">
                <div className="auth-art">
                    <div className="auth-art-symbol" style={{ fontSize: '9rem', opacity: 0.9 }}>
                        🎶
                    </div>
                </div>
                <div className="auth-form-wrap">
                    <form
                        id="register-form"
                        className="auth-form"
                        onSubmit={submit}
                    >
                        <div className="nav-logo" style={{ marginBottom: '1.5rem' }}>♪ Music Shop</div>
                        <h1 className="auth-title">Create Account</h1>
                        <p className="auth-sub">Join thousands of musicians who trust Music Shop.</p>

                        <div>
                            <label className="form-label">Name</label>
                            <input
                                className="form-input"
                                name="name"
                                value={form.data.name}
                                onChange={(e) => form.setData('name', e.target.value)}
                            />
                            {form.errors.name && <div className="text-red-500 text-sm mt-1">{form.errors.name}</div>}
                        </div>

                        <div style={{ marginTop: '1rem' }}>
                            <label className="form-label">Email Address</label>
                            <input
                                className="form-input"
                                type="email"
                                name="email"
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
                                name="password"
                                value={form.data.password}
                                onChange={(e) => form.setData('password', e.target.value)}
                            />
                            {form.errors.password && <div className="text-red-500 text-sm mt-1">{form.errors.password}</div>}
                        </div>

                        <div style={{ marginTop: '1rem' }}>
                            <label className="form-label">Confirm Password</label>
                            <input
                                className="form-input"
                                type="password"
                                name="password_confirmation"
                                value={form.data.password_confirmation}
                                onChange={(e) => form.setData('password_confirmation', e.target.value)}
                            />
                            {form.errors.password_confirmation && <div className="text-red-500 text-sm mt-1">{form.errors.password_confirmation}</div>}
                        </div>

                        <button
                            className="btn-gold"
                            style={{ marginTop: '1.5rem', width: '100%' }}
                            type="submit"
                            disabled={form.processing}
                        >
                            {form.processing ? 'Creating Account...' : 'Create Account →'}
                        </button>

                        <div className="table-muted" style={{ marginTop: '1.25rem', textAlign: 'center' }}>
                            Already have an account? <Link className="auth-link" href="/login">Sign in</Link>
                        </div>
                    </form>
                </div>
            </div>
        </ShopLayout>
    );
}

