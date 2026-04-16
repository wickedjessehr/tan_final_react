<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        Order::query()->delete();
        Product::query()->delete();
        Category::query()->delete();
        User::query()->delete();

        $admin = User::query()->create([
            'name' => 'Music Shop Admin',
            'email' => 'admin@musicshop.test',
            'email_verified_at' => now(),
            'is_admin' => true,
            'password' => Hash::make('password'),
        ]);

        $customer = User::query()->create([
            'name' => 'Juan dela Cruz',
            'email' => 'juan@example.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password'),
        ]);

        $categories = collect([
            ['name' => 'Guitars', 'slug' => 'guitars', 'icon' => '🎸', 'description' => 'Electric and acoustic icons.', 'sort_order' => 1],
            ['name' => 'Keyboards & Piano', 'slug' => 'keyboards-piano', 'icon' => '🎹', 'description' => 'Digital pianos and synths.', 'sort_order' => 2],
            ['name' => 'Drums & Percussion', 'slug' => 'drums-percussion', 'icon' => '🥁', 'description' => 'Acoustic and electronic rhythm tools.', 'sort_order' => 3],
            ['name' => 'Wind Instruments', 'slug' => 'wind-instruments', 'icon' => '🎷', 'description' => 'Saxophones and woodwinds.', 'sort_order' => 4],
            ['name' => 'Strings', 'slug' => 'strings', 'icon' => '🎻', 'description' => 'Violins and string essentials.', 'sort_order' => 5],
            ['name' => 'Brass', 'slug' => 'brass', 'icon' => '🎺', 'description' => 'Premium brass instruments.', 'sort_order' => 6],
        ])->mapWithKeys(fn (array $category) => [
            $category['slug'] => Category::query()->create($category),
        ]);

        $products = collect([
            [
                'category' => 'guitars',
                'name' => "Gibson Les Paul Standard '60s",
                'brand' => 'Gibson',
                'icon' => '🎸',
                'image_path' => '/home/guest/music-shop/public/images/products/gibson.jpeg',
                'price' => 185000,
                'compare_at_price' => 210000,
                'stock' => 7,
                'is_featured' => true,
                'description' => "The Gibson Les Paul Standard '60s captures the sound and feel of the legendary late-'60s Les Paul with Burstbucker pickups and a carved maple top.",
                'specs' => ['Body' => 'Mahogany / Maple Top', 'Neck' => 'Mahogany, Slim Taper', 'Fingerboard' => 'Rosewood', 'Pickups' => 'Burstbucker 61R / 61T', 'Color' => 'Iced Tea Burst', 'Weight' => '~4.2 kg'],
            ],
            [
                'category' => 'keyboards-piano',
                'name' => 'Yamaha P-225 Digital Piano',
                'brand' => 'Yamaha',
                'icon' => '🎹',
'image_path' => '/home/guest/music-shop/public/images/products/P-225.png',
                'price' => 62000,
                'compare_at_price' => null,
                'stock' => 14,
                'is_featured' => true,
                'description' => 'A portable digital piano with realistic touch and stage-ready sound.',
                'specs' => ['Keys' => '88 Graded Hammer Compact', 'Voices' => '24', 'Polyphony' => '192 notes', 'Speakers' => '7W + 7W', 'Finish' => 'Black', 'Weight' => '11.5 kg'],
            ],
            [
                'category' => 'drums-percussion',
                'name' => 'Pearl Export EXX Complete Set',
                'brand' => 'Pearl',
                'icon' => '🥁',
'image_path' => '/home/guest/music-shop/public/images/products/pearl.jpg',
                'price' => 48500,
                'compare_at_price' => null,
                'stock' => 3,
                'is_featured' => true,
                'description' => 'A complete drum kit package with hardware and cymbals for serious practice and performance.',
                'specs' => ['Shells' => 'Poplar / Asian Mahogany', 'Configuration' => '5-piece', 'Included' => 'Hardware and Cymbals', 'Finish' => 'Jet Black', 'Heads' => 'Remo', 'Level' => 'Intermediate'],
            ],
            [
                'category' => 'strings',
                'name' => 'Stentor Student II Violin 4/4',
                'brand' => 'Stentor',
                'icon' => '🎻',
'image_path' => '/home/guest/music-shop/public/images/products/stentor.webp',
                'price' => 18000,
                'compare_at_price' => 22000,
                'stock' => 22,
                'is_featured' => true,
                'description' => 'Reliable full-size violin package for students needing warm tone and stable tuning.',
                'specs' => ['Top' => 'Solid Spruce', 'Back' => 'Maple', 'Fingerboard' => 'Ebony', 'Bow' => 'Brazilwood', 'Case' => 'Included', 'Size' => '4/4'],
            ],
            [
                'category' => 'wind-instruments',
                'name' => 'Yamaha YAS-62 Alto Saxophone',
                'brand' => 'Yamaha',
                'icon' => '🎷',
'image_path' => '/home/guest/music-shop/public/images/products/yamaha.webp',
                'price' => 120000,
                'compare_at_price' => null,
                'stock' => 5,
                'is_featured' => false,
                'description' => 'Professional alto sax with balanced intonation and a warm, projecting tone.',
                'specs' => ['Key' => 'Eb', 'Finish' => 'Gold Lacquer', 'Neck' => '62 Style', 'Case' => 'Included', 'Thumb Hook' => 'Adjustable', 'Level' => 'Professional'],
            ],
            [
                'category' => 'brass',
                'name' => 'Bach Stradivarius 180S37',
                'brand' => 'Bach',
                'icon' => '🎺',
'image_path' => '/home/guest/music-shop/public/images/products/xxl_4617-180S37.jpg',
                'price' => 95000,
                'compare_at_price' => null,
                'stock' => 1,
                'is_featured' => false,
                'description' => 'A symphonic trumpet standard with focused tone and responsive articulation.',
                'specs' => ['Key' => 'Bb', 'Bell' => '37 one-piece', 'Finish' => 'Silver Plate', 'Bore' => '.459"', 'Leadpipe' => '#25', 'Case' => 'Deluxe'],
            ],
            [
                'category' => 'guitars',
                'name' => 'Martin D-28 Dreadnought',
                'brand' => 'Martin',
                'icon' => '🎸',
'image_path' => '/home/guest/music-shop/public/images/products/martin.webp',
                'price' => 168000,
                'compare_at_price' => 190000,
                'stock' => 4,
                'is_featured' => false,
                'description' => 'A dreadnought acoustic with the authoritative Martin voice and vintage-inspired appointments.',
                'specs' => ['Top' => 'Solid Sitka Spruce', 'Back and Sides' => 'East Indian Rosewood', 'Scale' => '25.4"', 'Nut Width' => '1 3/4"', 'Finish' => 'Gloss', 'Case' => 'Included'],
            ],
            [
                'category' => 'keyboards-piano',
                'name' => 'Roland JUNO-X Synthesizer',
                'brand' => 'Roland',
                'icon' => '🎹',
'image_path' => '/home/guest/music-shop/public/images/products/roland.webp',
                'price' => 88000,
                'compare_at_price' => null,
                'stock' => 6,
                'is_featured' => false,
                'description' => 'Modern performance synth combining classic JUNO sounds with deep sound design tools.',
                'specs' => ['Keys' => '61', 'Engine' => 'ZEN-Core', 'Voices' => '256', 'Connectivity' => 'USB / MIDI / Audio', 'Display' => 'LCD', 'Weight' => '11.6 kg'],
            ],
        ])->map(function (array $product) use ($categories) {
            $category = $categories->get($product['category']);

            return Product::query()->create([
                'category_id' => $category->id,
                'name' => $product['name'],
                'slug' => Str::slug($product['name']),
                'brand' => $product['brand'],
                'sku' => Str::upper(Str::slug($product['brand'].'-'.$product['name'], '-')),
                'description' => $product['description'],
                'specs' => $product['specs'],
'icon' => $product['icon'],
                'price' => $product['price'],
                'compare_at_price' => $product['compare_at_price'],
                'stock' => $product['stock'],
                'is_available' => true,
                'is_featured' => $product['is_featured'],
                'image_path' => $product['image_path'],
            ]);

        });

        collect([
            ['number' => 'RSN-2026-08741', 'status' => 'Pending', 'payment' => 'cod', 'created_at' => now()->subDays(1)],
            ['number' => 'RSN-2026-08740', 'status' => 'Paid', 'payment' => 'bank', 'created_at' => now()->subDays(2)],
            ['number' => 'RSN-2026-08738', 'status' => 'Shipped', 'payment' => 'bank', 'created_at' => now()->subDays(4)],
            ['number' => 'RSN-2026-08730', 'status' => 'Completed', 'payment' => 'cod', 'created_at' => now()->subDays(8)],
            ['number' => 'RSN-2026-08725', 'status' => 'Pending', 'payment' => 'cod', 'created_at' => now()->subDays(10)],
        ])->each(function (array $sample, int $index) use ($customer, $products) {
            $lineItems = $products->take($index % 3 === 0 ? 3 : 2)->values();
            $items = $lineItems->map(function (Product $product, int $lineIndex) {
                $quantity = $lineIndex === 2 ? 2 : 1;

                return [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'category_name' => $product->category->name,
                    'product_snapshot' => ['icon' => $product->icon, 'slug' => $product->slug],
                    'unit_price' => $product->price,
                    'quantity' => $quantity,
                    'line_total' => $product->price * $quantity,
                ];
            });

            $subtotal = (int) $items->sum('line_total');
            $tax = (int) round($subtotal * 0.12);

            $order = Order::query()->create([
                'user_id' => $customer->id,
                'order_number' => $sample['number'],
                'customer_name' => $customer->name,
                'email' => $customer->email,
                'phone' => '+63 912 345 6789',
                'address' => '123 Rizal Street',
                'city' => 'Quezon City',
                'province' => 'Metro Manila',
                'zip_code' => '1100',
                'region' => 'NCR',
                'notes' => 'Please call before delivery.',
                'payment_method' => $sample['payment'],
                'status' => $sample['status'],
                'subtotal' => $subtotal,
                'shipping_fee' => 0,
                'tax' => $tax,
                'total' => $subtotal + $tax,
                'created_at' => $sample['created_at'],
                'updated_at' => $sample['created_at'],
            ]);

            $order->items()->createMany($items->all());
        });
    }
}

