
<!DOCTYPE html>
<html>
<head>
    <title>Order Status Updated</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #374151;">
    <div style="max-width: 600px; margin: 0 auto;">
        <h1 style="color: #1f2937; margin-bottom: 1rem;">Order Status Updated 🎵</h1>

        <p>Hi {{ $order->customer_name }},</p>

        <p>Your order <strong>#{{ $order->order_number }}</strong> status has been updated to:</p>

        <div style="background: #f3f4f6; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
            <h2 style="color: #059669; margin: 0 0 1rem 0;">
                @switch($status)
                    @case('Paid')
                        <span style="background: #fef3c7; color: #d97706; padding: 0.5rem 1rem; border-radius: 9999px;">💳 Paid</span>
                        @break
                    @case('Shipped')
                        <span style="background: #dbeafe; color: #1d4ed8; padding: 0.5rem 1rem; border-radius: 9999px;">🚚 Shipped</span>
                        @break
                    @case('Completed')
                        <span style="background: #d1fae5; color: #059669; padding: 0.5rem 1rem; border-radius: 9999px;">✅ Completed</span>
                        @break
                    @default
                        <span style="background: #fef3c7; color: #d97706; padding: 0.5rem 1rem; border-radius: 9999px;">⏳ Pending</span>
                @endswitch
            </h2>
        </div>

        <h3 style="color: #1f2937;">Order Summary</h3>
        <table style="width: 100%; border-collapse: collapse;">
            <tr>
                <td style="padding: 0.75rem 0;"><strong>Total:</strong></td>
                <td style="padding: 0.75rem 0; text-align: right;">${{ number_format($order->total / 100, 2) }}</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem 0;"><strong>Payment Method:</strong></td>
                <td style="padding: 0.75rem 0; text-align: right;">{{ ucfirst($order->payment_method) }}</td>
            </tr>
        </table>

        <div style="margin-top: 2rem; padding: 1.5rem; background: #f8fafc; border-radius: 8px;">
            <h4 style="margin: 0 0 0.5rem 0;">Order Items:</h4>
            @foreach($order->items as $item)
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                <span>{{ $item->quantity }}x {{ $item->product_name }}</span>
                <span>${{ number_format($item->line_total / 100, 2) }}</span>
            </div>
            @endforeach
        </div>

        <p style="margin-top: 2rem;">
            Thank you for shopping with Music Shop!
            <br />
            <strong>Music Shop Team</strong>
        </p>
    </div>
</body>
</html>

