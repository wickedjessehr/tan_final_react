<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Order::query()->with('items')->latestFirst();

        if ($search = $request->string('search')->toString()) {
            $query->where(function ($builder) use ($search) {
                $builder
                    ->where('order_number', 'like', "%{$search}%")
                    ->orWhere('customer_name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

$pendingOrdersCount = Order::where('status', 'Pending')->count();

        return Inertia::render('Admin/Orders', [
            'pendingOrdersCount' => $pendingOrdersCount,
            'filters' => [
                'search' => $request->string('search')->toString(),
                'status' => $request->string('status')->toString(),
            ],
            'orders' => $query->paginate(8)->withQueryString()->through(fn (Order $order) => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'customer_name' => $order->customer_name,
                'email' => $order->email,
                'phone' => $order->phone,
                'address' => $order->address,
                'city' => $order->city,
                'province' => $order->province,
                'zip_code' => $order->zip_code,
                'region' => $order->region,
                'notes' => $order->notes,
                'status' => $order->status,
                'payment_method' => $order->payment_method,
                'total' => $order->total,
                'subtotal' => $order->subtotal,
                'shipping_fee' => $order->shipping_fee,
                'tax' => $order->tax,
                'created_at' => $order->created_at?->toDateString(),
                'items_count' => $order->items->count(),
                'items' => $order->items->map(fn ($item) => [
                    'name' => $item->product_name,
                    'quantity' => $item->quantity,
                    'line_total' => $item->line_total,
                ]),
            ]),
        ]);
    }

    public function updateStatus(Request $request, Order $order): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', 'in:Pending,Paid,Shipped,Completed'],
        ]);

        $oldStatus = $order->status;
        $order->update([
            'status' => $data['status'],
        ]);

// Send notification to customer
        \Illuminate\Support\Facades\Mail::send(new \App\Mail\OrderStatusUpdated($order));

        return back()->with('success', 'Order status updated and customer notified.');
    }
}
