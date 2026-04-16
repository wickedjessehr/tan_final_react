import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function FlashToast() {
    const { flash } = usePage().props;
    const message = flash?.success || flash?.error;
    const [visible, setVisible] = useState(Boolean(message));

    useEffect(() => {
        if (!message) {
            return undefined;
        }

        setVisible(true);
        const timeout = setTimeout(() => setVisible(false), 3000);

        return () => clearTimeout(timeout);
    }, [message]);

    if (!message || !visible) {
        return null;
    }

    return <div className={`toast ${flash?.error ? 'error' : ''}`}>{message}</div>;
}
