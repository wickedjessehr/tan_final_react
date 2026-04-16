export function formatCurrency(value) {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        maximumFractionDigits: 0,
    }).format(value ?? 0);
}

export function statusClass(status) {
    return `status-pill status-${status}`;
}

export function paymentLabel(method) {
    return method === 'bank' ? 'Bank Transfer' : 'Cash on Delivery';
}
