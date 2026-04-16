<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Support\CartManager;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function __construct(
        protected CartManager $cartManager
    ) {
    }

public function index(Request $request): \Inertia\Response|\Illuminate\Http\RedirectResponse
    {
        $summary = $this->cartManager->summary($request);

        if ($summary['items']->isEmpty()) {
            return redirect()->route('cart')->with('error', 'Your cart is empty.');
        }

        // Validate stock availability
        foreach ($summary['items'] as $item) {
            $product = Product::find($item['product_id']);
            if ($product->stock < $item['quantity']) {
                return redirect()->route('cart')
                    ->with('error', "Insufficient stock for {$product->name}");
            }
        }

        $checkoutData = [
            'items' => $summary['items'],
            'subtotal' => $summary['subtotal'],
            'shipping_fee' => $summary['shipping_fee'],
            'tax' => $summary['tax'],
            'total' => $summary['total'],
        ];

        return Inertia::render('Store/Checkout', [
            'checkout' => $checkoutData,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'shipping_name' => ['required', 'string', 'max:255'],
            'shipping_address' => ['required', 'string'],
            'shipping_city' => ['required', 'string', 'max:255'],
            'shipping_zipcode' => ['required', 'string', 'max:20'],
            'payment_method' => ['required', 'in:cash,card'], // Simple COD or card
        ]);

        $summary = $this->cartManager->summary($request);
        $user = $request->user();

        // Create order
$order = Order::create([
            'order_number' => 'ORD-' . strtoupper(uniqid()),
            'user_id' => $user->id,
            'customer_name' => $data['shipping_name'],
            'email' => $user->email,
            'phone' => '',
            'address' => $data['shipping_address'],
            'city' => $data['shipping_city'],
            'province' => '',
            'zip_code' => $data['shipping_zipcode'],
            'region' => '',
            'notes' => '',
            'payment_method' => $data['payment_method'],
            'subtotal' => $summary['subtotal'],
            'shipping_fee' => $summary['shipping_fee'],
            'tax' => $summary['tax'],
            'total' => $summary['total'],
            'status' => 'pending',
        ]);

        // Create order items and decrement stock
        foreach ($summary['items'] as $item) {
            $product = Product::find($item['product_id']);
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['product_id'],
                'product_name' => $product->name,
                'category_name' => $product->category?->name ?? 'Uncategorized',
                'product_snapshot' => ['name' => $product->name, 'price' => $product->price],
                'unit_price' => $item['unit_price'],
                'quantity' => $item['quantity'],
                'line_total' => $item['line_total'],
            ]);

            Product::where('id', $item['product_id'])
                ->decrement('stock', $item['quantity']);
        }

        // Clear cart
        $this->cartManager->clear($request);

        return redirect()
            ->route('orders.confirmation', $order)
            ->with('success', 'Order placed successfully! Thank you for your purchase.');
    }
}

