<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $orders = Order::query()->with('items')->latestFirst()->get();
        $salesByMonth = collect(range(1, 12))->map(function (int $month) use ($orders) {
            $total = $orders
                ->filter(fn (Order $order) => (int) $order->created_at->format('n') === $month)
                ->sum('total');

            return [
                'label' => now()->startOfYear()->month($month)->format('M'),
                'value' => $total,
            ];
        });

        $lowStock = Product::query()
            ->with('category')
            ->where('stock', '<=', 3)
            ->orderBy('stock')
            ->take(5)
            ->get();

        $pendingOrdersCount = Order::where('status', 'Pending')->count();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'sales' => $orders->sum('total'),
                'pendingOrdersCount' => $pendingOrdersCount,
                'orders' => $orders->count(),
                'customers' => User::query()->where('is_admin', false)->count(),
                'low_stock' => Product::query()->where('stock', '<=', 3)->count(),
            ],
            'salesChart' => $salesByMonth,
            'lowStockProducts' => $lowStock->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'category' => $product->category?->name,
                'stock' => $product->stock,
            ]),
        ]);
    }
}
