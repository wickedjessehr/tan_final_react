<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class Product extends Model
{
    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'brand',
        'sku',
        'description',
        'specs',
        'icon',
'image_path',
        'price',
        'compare_at_price',
        'stock',
        'is_available',
        'is_featured',
    ];

    protected function casts(): array
    {
        return [
            'specs' => 'array',
            'price' => 'integer',
            'compare_at_price' => 'integer',
            'stock' => 'integer',
            'is_available' => 'boolean',
            'is_featured' => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function scopeAvailable(Builder $query): Builder
    {
        return $query->where('is_available', true)->where('stock', '>', 0);
    }

    public function imageUrl(): ?string
    {
        $path = $this->image_path;
        if (str_starts_with($path, 'http')) {
            return $path;
        }
        if (str_contains($path, '/public/images/products/')) {
            return '/images/products/' . basename($path);
        }
        return $path ? Storage::url($path) : null;
    }
}

