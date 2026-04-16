import Pagination from '@/Components/Pagination';
import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency } from '@/lib/format';
import { Head, router, useForm } from '@inertiajs/react';
import { useMemo, useState } from 'react';

function specsToText(specs = {}) {
    return Object.entries(specs)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');
}

function textToSpecs(text = '') {
    return text
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .reduce((carry, line) => {
            const [key, ...rest] = line.split(':');

            if (key && rest.length) {
                carry[key.trim()] = rest.join(':').trim();
            }

            return carry;
        }, {});
}

const defaultProduct = {
    category_id: '',
    name: '',
    brand: '',
    sku: '',
    description: '',
    icon: '🎸',
    price: '',
    compare_at_price: '',
    stock: '',
    is_available: true,
    is_featured: false,
    specs_text: '',
    image: null,
};

export default function Products({ products, categories, filters }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const productForm = useForm(defaultProduct);

    const categoryMap = useMemo(
        () => Object.fromEntries(categories.map((category) => [String(category.id), category.name])),
        [categories],
    );

    const openCreate = () => {
        setEditingProduct(null);
        productForm.reset(defaultProduct);
        setModalOpen(true);
    };

    const openEdit = (product) => {
        setEditingProduct(product);
        productForm.setData({
            category_id: String(product.category_id),
            name: product.name,
            brand: product.brand,
            sku: product.sku || '',
            description: product.description,
            icon: product.icon,
            price: String(product.price),
            compare_at_price: product.compare_at_price ? String(product.compare_at_price) : '',
            stock: String(product.stock),
            is_available: product.is_available,
            is_featured: product.is_featured,
            specs_text: specsToText(product.specs),
            image: null,
        });
        setModalOpen(true);
    };

    const submitFilters = (next) => {
        router.get('/admin/products', next, { preserveState: true, preserveScroll: true });
    };

    const saveProduct = (event) => {
        event.preventDefault();

        const payload = {
            ...productForm.data,
            specs: JSON.stringify(textToSpecs(productForm.data.specs_text)),
            is_available: productForm.data.is_available ? 1 : 0,
            is_featured: productForm.data.is_featured ? 1 : 0,
        };

        if (editingProduct) {
            router.put(`/admin/products/${editingProduct.id}`, payload, {
                onSuccess: () => setModalOpen(false),
            });
            return;
        }

        router.post('/admin/products', payload, {
            onSuccess: () => setModalOpen(false),
        });

    };

    return (
        <AdminLayout section="products">
            <Head title="Admin Products" />

            <div className="admin-header" style={{ marginBottom: '1.5rem' }}>
                <div className="admin-title">Product Management</div>
                <button className="btn-gold" onClick={openCreate} type="button">
                    + Add Product
                </button>
            </div>

            <div className="admin-toolbar" style={{ marginBottom: '1.5rem' }}>
                <input
                    className="search-input"
                    defaultValue={filters.search}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                            submitFilters({ ...filters, search: event.currentTarget.value });
                        }
                    }}
                    placeholder="Search products..."
                    style={{ maxWidth: '320px' }}
                />
                <select className="sort-select" defaultValue={filters.category || ''} onChange={(event) => submitFilters({ ...filters, category: event.target.value })}>
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.slug}>
                            {category.name}
                        </option>
                    ))}
                </select>
                <select className="sort-select" defaultValue={filters.status || ''} onChange={(event) => submitFilters({ ...filters, status: event.target.value })}>
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="hidden">Hidden</option>
                    <option value="low_stock">Low Stock</option>
                </select>
            </div>

            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Available</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.data.map((product) => (
                            <tr key={product.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                        <div className="cart-item-img" style={{ width: '40px', height: '40px', fontSize: '1.25rem' }}>
                                            {product.icon}
                                        </div>
                                        <div>
                                            <div style={{ color: 'var(--cream2)' }}>{product.name}</div>
                                            <div className="table-muted" style={{ fontSize: '0.72rem' }}>
                                                SKU: {product.sku}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td>{product.category}</td>
                                <td>{formatCurrency(product.price)}</td>
                                <td>
                                    {product.stock <= 3 ? <span className="low-stock-badge">{product.stock} left</span> : product.stock}
                                </td>
                                <td>
                                    <button
                                        className={`avail-toggle ${product.is_available ? 'on' : ''}`}
                                        onClick={() => router.patch(`/admin/products/${product.id}/availability`)}
                                        type="button"
                                    />
                                </td>
                                <td>
                                    <div className="table-actions">
                                        <button className="action-btn" onClick={() => openEdit(product)} type="button">
                                            Edit
                                        </button>
                                        <button className="action-btn" onClick={() => router.delete(`/admin/products/${product.id}`)} type="button">
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Pagination links={products.links} />

            {modalOpen && (
                <div className="modal-overlay" onClick={() => setModalOpen(false)}>
                    <div className="modal-card" onClick={(event) => event.stopPropagation()}>
                        <div className="modal-header">
                            <div className="modal-title">{editingProduct ? 'Edit Product' : 'Add New Product'}</div>
                            <button className="btn-outline" onClick={() => setModalOpen(false)} type="button">
                                Close
                            </button>
                        </div>

<form>
                            <div className="form-row">
                                <div>
                                    <label className="form-label">Category</label>
                                    <select className="form-input" onChange={(event) => productForm.setData('category_id', event.target.value)} value={productForm.data.category_id}>
                                        <option value="">Select category</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="form-label">Icon</label>
                                    <input className="form-input" maxLength="10" onChange={(event) => productForm.setData('icon', event.target.value)} value={productForm.data.icon} />
                                </div>
                            </div>
                            <div className="form-row" style={{ marginTop: '1rem' }}>
                                <div>
                                    <label className="form-label">Product Name</label>
                                    <input className="form-input" onChange={(event) => productForm.setData('name', event.target.value)} value={productForm.data.name} />
                                </div>
                                <div>
                                    <label className="form-label">Brand</label>
                                    <input className="form-input" onChange={(event) => productForm.setData('brand', event.target.value)} value={productForm.data.brand} />
                                </div>
                            </div>
                            <div className="form-row" style={{ marginTop: '1rem' }}>
                                <div>
                                    <label className="form-label">Price</label>
<input className="form-input" onChange={(event) => productForm.setData('price', event.target.value)} type="number" min="1" step="1" value={productForm.data.price} />
                                </div>
                                <div>
                                    <label className="form-label">Compare At Price</label>
<input className="form-input" onChange={(event) => productForm.setData('compare_at_price', event.target.value)} type="number" min="1" step="1" value={productForm.data.compare_at_price} />
                                </div>
                            </div>
                            <div className="form-row" style={{ marginTop: '1rem' }}>
                                <div>
                                    <label className="form-label">Stock</label>
<input className="form-input" onChange={(event) => productForm.setData('stock', event.target.value)} type="number" min="0" step="1" value={productForm.data.stock} />
                                </div>
                                <div>
                                    <label className="form-label">SKU</label>
                                    <input className="form-input" onChange={(event) => productForm.setData('sku', event.target.value)} value={productForm.data.sku} />
                                </div>
                            </div>
                            <div style={{ marginTop: '1rem' }}>
                                <label className="form-label">Description</label>
                                <textarea className="form-input" onChange={(event) => productForm.setData('description', event.target.value)} rows="4" value={productForm.data.description} />
                            </div>
                            <div style={{ marginTop: '1rem' }}>
                                <label className="form-label">Specs</label>
                                <textarea className="form-input" onChange={(event) => productForm.setData('specs_text', event.target.value)} placeholder="Body: Mahogany\nNeck: Slim Taper" rows="5" value={productForm.data.specs_text} />
                            </div>
                            <div style={{ marginTop: '1rem' }}>
                                <label className="form-label">Image Upload</label>
                                <input className="form-input" onChange={(event) => productForm.setData('image', event.target.files[0])} type="file" />
                            </div>
                            <div className="summary-actions" style={{ marginTop: '1rem' }}>
                                <label className="filter-option">
                                    <input checked={productForm.data.is_available} onChange={(event) => productForm.setData('is_available', event.target.checked)} type="checkbox" />
                                    Available
                                </label>
                                <label className="filter-option">
                                    <input checked={productForm.data.is_featured} onChange={(event) => productForm.setData('is_featured', event.target.checked)} type="checkbox" />
                                    Featured
                                </label>
                            </div>
                            {Object.keys(productForm.errors).length > 0 && (
                                <div className="form-errors" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '6px', padding: '1rem', marginBottom: '1rem' }}>
                                    <div style={{ color: '#dc2626', fontWeight: '500', marginBottom: '0.5rem' }}>Please fix the following:</div>
                                    {Object.entries(productForm.errors).map(([field, message]) => (
                                        <div key={field} className="error-message" style={{ color: '#dc2626', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                                            • {message}
                                        </div>
                                    ))}
                                </div>
                            )}
                            <div className="summary-actions" style={{ justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                                <button className="btn-outline" onClick={() => setModalOpen(false)} type="button">
                                    Cancel
                                </button>
                                <button className="btn-gold" type="button" onClick={saveProduct} disabled={productForm.processing}>
                                    {editingProduct ? 'Update Product' : 'Save Product'}
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

