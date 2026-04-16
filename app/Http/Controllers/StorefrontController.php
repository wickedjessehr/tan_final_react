<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Support\CartManager;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function __construct(
        protected CartManager $cartManager
    ) {
    }

    public function landing(): Response
    {
        if (! Schema::hasTable('products') || ! Schema::hasTable('categories')) {
            return Inertia::render('Store/Landing', [
                'featuredProducts' => [],
                'categories' => [],
                'stats' => [
                    ['value' => '1,200+', 'label' => 'Instruments'],
                    ['value' => '98%', 'label' => 'Satisfaction'],
                    ['value' => '50+', 'label' => 'Brands'],
                ],
            ]);
        }

        $featured = Product::query()
            ->with('category')
            ->where('is_featured', true)
            ->take(4)
            ->get();

        $categories = Category::query()
            ->withCount('products')
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('Store/Landing', [
            'featuredProducts' => $featured->map(fn (Product $product) => $this->productCard($product)),
            'categories' => $categories->map(fn (Category $category) => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
                'icon' => $category->icon,
                'count' => $category->products_count,
            ]),
            'stats' => [
                ['value' => '1,200+', 'label' => 'Instruments'],
                ['value' => '98%', 'label' => 'Satisfaction'],
                ['value' => '50+', 'label' => 'Brands'],
            ],
        ]);
    }

    public function listing(Request $request): Response
    {
        if (! Schema::hasTable('products') || ! Schema::hasTable('categories')) {
            return Inertia::render('Store/Listing', [
                'filters' => [
                    'search' => '',
                    'category' => '',
                    'sort' => 'featured',
                ],
                'products' => [
                    'data' => [],
                    'links' => [],
                    'total' => 0,
                ],
                'categories' => [],
            ]);
        }

        $query = Product::query()
            ->with('category')
            ->where('is_available', true);

        if ($search = $request->string('search')->toString()) {
            $query->where(function ($builder) use ($search) {
                $builder
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('brand', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%");
            });
        }

        if ($category = $request->string('category')->toString()) {
            $query->whereHas('category', fn ($builder) => $builder->where('slug', $category));
        }

        match ($request->string('sort')->toString()) {
            'price_asc' => $query->orderBy('price'),
            'price_desc' => $query->orderByDesc('price'),
            default => $query->latest(),
        };

        $products = $query->paginate(8)->withQueryString();

        return Inertia::render('Store/Listing', [
            'filters' => [
                'search' => $request->string('search')->toString(),
                'category' => $request->string('category')->toString(),
                'sort' => $request->string('sort')->toString() ?: 'featured',
            ],
            'products' => $products->through(fn (Product $product) => $this->productCard($product)),
            'categories' => Category::query()->orderBy('sort_order')->get(['id', 'name', 'slug']),
        ]);
    }

    public function product(Product $product): Response
    {
        $product->load('category');

        $related = Product::query()
            ->with('category')
            ->where('category_id', $product->category_id)
            ->whereKeyNot($product->id)
            ->take(4)
            ->get();

        return Inertia::render('Store/Detail', [
            'product' => [
                ...$this->productCard($product),
                'brand' => $product->brand,
                'sku' => $product->sku,
                'description' => $product->description,
                'specs' => collect($product->specs)->map(fn ($value, $key) => [
                    'label' => $key,
                    'value' => $value,
                ])->values(),
                'stock_label' => $product->stock > 5 ? 'In Stock' : 'Low Stock',
            ],
            'relatedProducts' => $related->map(fn (Product $relatedProduct) => $this->productCard($relatedProduct)),
        ]);
    }

    public function cart(Request $request): Response
    {
        return Inertia::render('Store/Cart', $this->cartManager->summary($request));
    }

    public function confirmation(Order $order, Request $request): Response
    {
        abort_unless(
            $request->user()?->id === $order->user_id || $request->user()?->is_admin,
            403
        );

        $order->load('items');

        return Inertia::render('Store/Confirmation', [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => $order->status,
                'total' => $order->total,
                'items' => $order->items->map(fn ($item) => [
                    'name' => $item->product_name,
                    'quantity' => $item->quantity,
                    'line_total' => $item->line_total,
                ]),
            ],
        ]);
    }

    public function track($orderNumber): Response
    {
        $order = Order::query()
            ->with('items')
            ->where('order_number', $orderNumber)
            ->first();

        return Inertia::render('Store/Track', [
            'order' => $order,
        ]);
    }

    private function productCard(Product $product): array
    {
        return [
            'id' => $product->id,
            'slug' => $product->slug,
            'name' => $product->name,
            'category' => $product->category?->name,
            'icon' => $product->icon,
            'image_url' => $product->imageUrl(),
            'price' => $product->price,
            'compare_at_price' => $product->compare_at_price,
            'stock' => $product->stock,
            'is_featured' => $product->is_featured,
            'is_available' => $product->is_available,
            'badge' => $product->is_featured ? 'Bestseller' : ($product->stock <= 3 ? 'Low Stock' : null),
        ];
    }
}
