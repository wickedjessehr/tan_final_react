import Pagination from '@/Components/Pagination';
import ProductCard from '@/Components/ProductCard';
import ShopLayout from '@/Layouts/ShopLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Listing({ products, categories, filters }) {
    const [form, setForm] = useState({
        search: filters.search || '',
        category: filters.category || '',
        sort: filters.sort || 'featured',
    });

    const submit = (next = form) => {
        router.get(
            '/shop',
            {
                search: next.search || undefined,
                category: next.category || undefined,
                sort: next.sort === 'featured' ? undefined : next.sort,
            },
            { preserveScroll: true, preserveState: true },
        );
    };

    return (
        <ShopLayout
            breadcrumbs={[
                { label: 'Home', href: '/' },
                { label: 'All Products', current: true },
            ]}
        >
            <Head title="Shop" />

            <div className="listing-layout">
                <aside className="sidebar">
                    <div className="sidebar-title">Category</div>
                    <label className="filter-option">
                        <input
                            checked={form.category === ''}
                            name="category"
                            onChange={() => {
                                const next = { ...form, category: '' };
                                setForm(next);
                                submit(next);
                            }}
                            type="radio"
                        />
                        All
                    </label>
                    {categories.map((category) => (
                        <label className="filter-option" key={category.id}>
                            <input
                                checked={form.category === category.slug}
                                name="category"
                                onChange={() => {
                                    const next = { ...form, category: category.slug };
                                    setForm(next);
                                    submit(next);
                                }}
                                type="radio"
                            />
                            {category.name}
                        </label>
                    ))}
                </aside>

                <main className="listing-main" style={{ padding: '2rem' }}>
                    <form
                        className="search-bar"
                        onSubmit={(event) => {
                            event.preventDefault();
                            submit();
                        }}
                    >
                        <input
                            className="search-input"
                            onChange={(event) => setForm((current) => ({ ...current, search: event.target.value }))}
                            placeholder="Search instruments, brands, models..."
                            value={form.search}
                        />
                        <button className="btn-gold" type="submit">
                            Search
                        </button>
                    </form>

                    <div className="listing-header" style={{ marginBottom: '1.5rem' }}>
                        <div className="table-muted">
                            Showing <strong style={{ color: 'var(--cream)' }}>{products.total}</strong> products
                        </div>
                        <select
                            className="sort-select"
                            onChange={(event) => {
                                const next = { ...form, sort: event.target.value };
                                setForm(next);
                                submit(next);
                            }}
                            style={{ maxWidth: '220px' }}
                            value={form.sort}
                        >
                            <option value="featured">Sort: Featured</option>
                            <option value="price_asc">Price: Low to High</option>
                            <option value="price_desc">Price: High to Low</option>
                        </select>
                    </div>

                    <div className="products-grid">
                        {products.data.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <Pagination links={products.links} />
                </main>
            </div>
        </ShopLayout>
    );
}
