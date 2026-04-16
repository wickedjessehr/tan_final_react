import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

import ShopLayout from '@/Layouts/ShopLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Edit({ mustVerifyEmail, status, user }) {
    const updateProfile = useForm({
        name: user.name,
        email: user.email,
    });

    const updatePassword = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    return (
        <ShopLayout breadcrumbs={[{ label: 'Profile', current: true }]}>
            <Head title="Profile" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto">
                    <div className="bg-surface p-8 rounded-lg border border-border shadow-lg">
                        <h1 className="text-3xl font-serif text-cream mb-8">Profile Settings</h1>

                        <div className="space-y-8">
                            <div>
                                <label className="form-label block mb-3">Name</label>
                                <input
                                    className="form-input w-full"
                                    value={updateProfile.data.name}
                                    onChange={(e) => updateProfile.setData('name', e.target.value)}
                                />
                                <button
                                    className="btn-gold mt-4"
                                    onClick={() => updateProfile.patch('/profile')}
                                >
                                    Update Name
                                </button>
                            </div>

                            <div>
                                <label className="form-label block mb-3">Email</label>
                                <input
                                    className="form-input w-full"
                                    value={updateProfile.data.email}
                                    onChange={(e) => updateProfile.setData('email', e.target.value)}
                                />
                                <button
                                    className="btn-gold mt-4"
                                    onClick={() => updateProfile.patch('/profile')}
                                >
                                    Update Email
                                </button>
                            </div>

                            <div>
                                <label className="form-label block mb-3">New Password</label>
                                <input
                                    type="password"
                                    className="form-input w-full mb-2"
                                    value={updatePassword.data.password}
                                    onChange={(e) => updatePassword.setData('password', e.target.value)}
                                    placeholder="New password"
                                />
                                <input
                                    type="password"
                                    className="form-input w-full mb-2"
                                    value={updatePassword.data.password_confirmation}
                                    onChange={(e) => updatePassword.setData('password_confirmation', e.target.value)}
                                    placeholder="Confirm password"
                                />
                                <input
                                    type="password"
                                    className="form-input w-full mb-4"
                                    value={updatePassword.data.current_password}
                                    onChange={(e) => updatePassword.setData('current_password', e.target.value)}
                                    placeholder="Current password"
                                />
                                <button
                                    className="btn-gold"
                                    onClick={() => updatePassword.put('/profile/password')}
                                >
                                    Update Password
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ShopLayout>
    );
}
