<?php

namespace App\Support;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;

class CartManager
{
    public function items(Request $request): Collection
    {
        $cart = collect($request->session()->get('cart', []));

        if ($cart->isEmpty()) {
            return collect();
        }

        $products = Product::query()
            ->with('category')
            ->whereIn('id', $cart->keys())
            ->get()
            ->keyBy('id');

        return $cart
            ->map(function (int $quantity, string $productId) use ($products) {
                $product = $products->get((int) $productId);

                if (! $product) {
                    return null;
                }

                return [
                    'product_id' => $product->id,
                    'slug' => $product->slug,
                    'name' => $product->name,
                    'category' => $product->category?->name,
                    'icon' => $product->icon,
                    'image_url' => $product->imageUrl(),
                    'unit_price' => $product->price,
                    'quantity' => $quantity,
                    'line_total' => $product->price * $quantity,
                    'stock' => $product->stock,
                ];
            })
            ->filter()
            ->values();
    }

    public function count(Request $request): int
    {
        return (int) collect($request->session()->get('cart', []))
            ->sum(fn (int $quantity) => $quantity);
    }

    public function summary(Request $request): array
    {
        $items = $this->items($request);
        $subtotal = (int) $items->sum('line_total');
        $shippingFee = $subtotal >= 5000 || $subtotal === 0 ? 0 : 350;
        $tax = (int) round($subtotal * 0.12);

        return [
            'items' => $items,
            'subtotal' => $subtotal,
            'shipping_fee' => $shippingFee,
            'tax' => $tax,
            'total' => $subtotal + $shippingFee + $tax,
        ];
    }

    public function add(Request $request, Product $product, int $quantity): void
    {
        $cart = $request->session()->get('cart', []);
        $currentQuantity = $cart[$product->id] ?? 0;
        $cart[$product->id] = min($product->stock, $currentQuantity + $quantity);
        $request->session()->put('cart', $cart);
    }

    public function update(Request $request, Product $product, int $quantity): void
    {
        $cart = $request->session()->get('cart', []);

        if ($quantity <= 0) {
            unset($cart[$product->id]);
        } else {
            $cart[$product->id] = min($product->stock, $quantity);
        }

        $request->session()->put('cart', $cart);
    }

    public function remove(Request $request, Product $product): void
    {
        $cart = $request->session()->get('cart', []);
        unset($cart[$product->id]);
        $request->session()->put('cart', $cart);
    }

    public function clear(Request $request): void
    {
        $request->session()->forget('cart');
    }
}
