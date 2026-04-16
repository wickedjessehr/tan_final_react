import { Link } from '@inertiajs/react';
import { formatCurrency } from '@/lib/format';

export default function ProductCard({ product }) {
    return (
        <Link className="product-card" href={`/products/${product.slug}`}>
            <div className="product-img">
                <div className="product-img-inner">
                    {product.image_url ? (
                        <img
                            alt={product.name}
                            src={product.image_url}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    ) : (
                        <span>{product.icon}</span>
                    )}
                </div>
                {product.badge ? <div className="product-badge">{product.badge}</div> : null}
            </div>
            <div className="product-body">
                <div className="product-cat">{product.category}</div>
                <div className="product-name">{product.name}</div>
                <div className="product-price">
                    {formatCurrency(product.price)}
                    {product.compare_at_price ? (
                        <span className="price-old">{formatCurrency(product.compare_at_price)}</span>
                    ) : null}
                </div>
            </div>
        </Link>
    );
}
