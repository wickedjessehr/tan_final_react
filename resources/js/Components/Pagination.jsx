import { Link } from '@inertiajs/react';

export default function Pagination({ links = [] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <div className="pagination">
            {links.map((link, index) =>
                link.url ? (
                    <Link
                        key={`${link.label}-${index}`}
                        className={`page-btn ${link.active ? 'active' : ''}`}
                        href={link.url}
                        preserveScroll
                    >
                        <span dangerouslySetInnerHTML={{ __html: link.label }} />
                    </Link>
                ) : (
                    <span key={`${link.label}-${index}`} className="page-btn">
                        <span dangerouslySetInnerHTML={{ __html: link.label }} />
                    </span>
                ),
            )}
        </div>
    );
}
