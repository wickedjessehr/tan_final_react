<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Product::query()->with('category')->latest();

        if ($search = $request->string('search')->toString()) {
            $query->where('name', 'like', "%{$search}%");
        }

        if ($category = $request->string('category')->toString()) {
            $query->whereHas('category', fn ($builder) => $builder->where('slug', $category));
        }

        if ($status = $request->string('status')->toString()) {
            match ($status) {
                'active' => $query->where('is_available', true),
                'hidden' => $query->where('is_available', false),
                'low_stock' => $query->where('stock', '<=', 3),
                default => null,
            };
        }

        $pendingOrdersCount = \App\Models\Order::where('status', 'Pending')->count();

        return Inertia::render('Admin/Products', [
            'pendingOrdersCount' => $pendingOrdersCount,
            'filters' => [
                'search' => $request->string('search')->toString(),
                'category' => $request->string('category')->toString(),
                'status' => $request->string('status')->toString(),
            ],
            'products' => $query->paginate(8)->withQueryString()->through(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'category_id' => $product->category_id,
                'category' => $product->category?->name,
                'brand' => $product->brand,
                'sku' => $product->sku,
                'description' => $product->description,
                'specs' => $product->specs,
                'icon' => $product->icon,
                'image_url' => $product->imageUrl(),
                'price' => $product->price,
                'compare_at_price' => $product->compare_at_price,
                'stock' => $product->stock,
                'is_available' => $product->is_available,
                'is_featured' => $product->is_featured,
            ]),
            'categories' => Category::query()->orderBy('sort_order')->get(['id', 'name', 'slug']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        Product::query()->create($this->payload($data, $request));

        return back()->with('success', 'Product created.');
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $data = $this->validated($request, $product->id);

        if ($request->hasFile('image') && $product->image_path) {
            Storage::disk('public')->delete($product->image_path);
        }

        $product->update($this->payload($data, $request, $product));

        return back()->with('success', 'Product updated.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        if ($product->image_path) {
            Storage::disk('public')->delete($product->image_path);
        }

        $product->delete();

        return back()->with('success', 'Product deleted.');
    }

    public function toggleAvailability(Product $product): RedirectResponse
    {
        $product->update([
            'is_available' => ! $product->is_available,
        ]);

        return back()->with('success', 'Availability updated.');
    }

    private function validated(Request $request, ?int $productId = null): array
    {
        return $request->validate([
            'category_id' => ['required', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:255'],
            'brand' => ['required', 'string', 'max:255'],
            'sku' => ['nullable', 'string', 'max:255', 'unique:products,sku,'.($productId ?? 'NULL').',id'],
            'description' => ['required', 'string'],
'specs' => ['nullable', 'json'],
            'icon' => ['required', 'string', 'max:10'],
            'price' => ['required', 'integer', 'min:1'],
            'compare_at_price' => ['nullable', 'integer', 'min:1'],
            'stock' => ['required', 'integer', 'min:0'],
            'is_available' => ['nullable', 'boolean'],
            'is_featured' => ['nullable', 'boolean'],
            'image' => ['nullable', 'image', 'max:5120'],
        ]);
    }

    private function payload(array $data, Request $request, ?Product $product = null): array
    {
        $imagePath = $product?->image_path;

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('products', 'public');
        }

        $slug = Str::slug($data['name']);

        if (! $product || $product->name !== $data['name']) {
            $slug .= '-'.Str::lower(Str::random(4));
        }

        return [
            'category_id' => $data['category_id'],
            'name' => $data['name'],
            'slug' => $slug,
            'brand' => $data['brand'],
            'sku' => $data['sku'] ?: Str::upper(Str::slug($data['brand'].'-'.$data['name'], '-')),
            'description' => $data['description'],
'specs' => array_filter(json_decode($data['specs'] ?? '[]', true) ?? []),
            'icon' => $data['icon'],
            'image_path' => $imagePath,
            'price' => $data['price'],
            'compare_at_price' => $data['compare_at_price'] ?? null,
            'stock' => $data['stock'],
            'is_available' => (bool) ($data['is_available'] ?? false),
            'is_featured' => (bool) ($data['is_featured'] ?? false),
        ];
    }
}
