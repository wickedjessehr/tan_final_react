<?php

namespace App\Http\Middleware;

use App\Models\Category;
use App\Support\CartManager;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user()
                    ? [
                        'id' => $request->user()->id,
                        'name' => $request->user()->name,
                        'email' => $request->user()->email,
                        'is_admin' => (bool) $request->user()->is_admin,
                    ]
                    : null,
            ],
            'cartCount' => app(CartManager::class)->count($request),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'navigation' => [
                'categories' => fn () => Schema::hasTable('categories')
                    ? Category::query()
                        ->orderBy('sort_order')
                        ->get(['id', 'name', 'slug'])
                        ->map(fn (Category $category) => [
                            'id' => $category->id,
                            'name' => $category->name,
                            'slug' => $category->slug,
                        ])
                    : [],
            ],
        ];
    }
}
