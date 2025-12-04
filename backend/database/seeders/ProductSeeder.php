<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $electronics = Category::where('slug', 'electronics')->first();
        $clothing = Category::where('slug', 'clothing')->first();
        $books = Category::where('slug', 'books')->first();
        $homeKitchen = Category::where('slug', 'home-kitchen')->first();
        $sports = Category::where('slug', 'sports-outdoors')->first();
        $toys = Category::where('slug', 'toys-games')->first();

        $products = [
            // Electronics
            [
                'category_id' => $electronics->id,
                'name' => 'Wireless Bluetooth Headphones',
                'slug' => 'wireless-bluetooth-headphones',
                'description' => 'Premium wireless headphones with noise cancellation and 30-hour battery life. Crystal clear sound quality with deep bass and comfortable ear cushions.',
                'price' => 129.99,
                'sale_price' => 99.99,
                'sku' => 'ELEC-WBH-001',
                'stock_quantity' => 50,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'category_id' => $electronics->id,
                'name' => 'Smartphone Wireless Charger',
                'slug' => 'smartphone-wireless-charger',
                'description' => 'Fast wireless charging pad compatible with all Qi-enabled devices. LED indicator and overheat protection.',
                'price' => 29.99,
                'sku' => 'ELEC-SWC-002',
                'stock_quantity' => 100,
                'is_active' => true,
                'is_featured' => false,
            ],
            [
                'category_id' => $electronics->id,
                'name' => '4K Action Camera',
                'slug' => '4k-action-camera',
                'description' => 'Waterproof 4K action camera with image stabilization. Perfect for sports and outdoor adventures.',
                'price' => 249.99,
                'sale_price' => 199.99,
                'sku' => 'ELEC-4KC-003',
                'stock_quantity' => 30,
                'is_active' => true,
                'is_featured' => true,
            ],

            // Clothing
            [
                'category_id' => $clothing->id,
                'name' => 'Classic Cotton T-Shirt',
                'slug' => 'classic-cotton-t-shirt',
                'description' => 'Comfortable 100% cotton t-shirt available in multiple colors. Perfect for everyday wear.',
                'price' => 24.99,
                'sku' => 'CLO-CCT-001',
                'stock_quantity' => 200,
                'is_active' => true,
                'is_featured' => false,
            ],
            [
                'category_id' => $clothing->id,
                'name' => 'Slim Fit Denim Jeans',
                'slug' => 'slim-fit-denim-jeans',
                'description' => 'Modern slim fit denim jeans with stretch fabric for ultimate comfort and style.',
                'price' => 79.99,
                'sale_price' => 59.99,
                'sku' => 'CLO-SFD-002',
                'stock_quantity' => 75,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'category_id' => $clothing->id,
                'name' => 'Running Athletic Shorts',
                'slug' => 'running-athletic-shorts',
                'description' => 'Breathable athletic shorts with moisture-wicking technology. Perfect for running and workouts.',
                'price' => 34.99,
                'sku' => 'CLO-RAS-003',
                'stock_quantity' => 120,
                'is_active' => true,
                'is_featured' => false,
            ],

            // Books
            [
                'category_id' => $books->id,
                'name' => 'The Complete Guide to Web Development',
                'slug' => 'complete-guide-web-development',
                'description' => 'Comprehensive guide covering HTML, CSS, JavaScript, and modern web frameworks. Perfect for beginners and intermediate developers.',
                'price' => 49.99,
                'sku' => 'BOOK-WD-001',
                'stock_quantity' => 60,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'category_id' => $books->id,
                'name' => 'Mastering Digital Photography',
                'slug' => 'mastering-digital-photography',
                'description' => 'Learn professional photography techniques, composition, and post-processing.',
                'price' => 39.99,
                'sku' => 'BOOK-PH-002',
                'stock_quantity' => 45,
                'is_active' => true,
                'is_featured' => false,
            ],

            // Home & Kitchen
            [
                'category_id' => $homeKitchen->id,
                'name' => 'Stainless Steel Cookware Set',
                'slug' => 'stainless-steel-cookware-set',
                'description' => '10-piece professional cookware set with non-stick coating. Includes pots, pans, and lids.',
                'price' => 199.99,
                'sale_price' => 149.99,
                'sku' => 'HOME-SSC-001',
                'stock_quantity' => 40,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'category_id' => $homeKitchen->id,
                'name' => 'Smart Coffee Maker',
                'slug' => 'smart-coffee-maker',
                'description' => 'Programmable coffee maker with app control. Wake up to fresh coffee every morning.',
                'price' => 89.99,
                'sku' => 'HOME-SCM-002',
                'stock_quantity' => 55,
                'is_active' => true,
                'is_featured' => false,
            ],

            // Sports & Outdoors
            [
                'category_id' => $sports->id,
                'name' => 'Yoga Mat with Carrying Strap',
                'slug' => 'yoga-mat-carrying-strap',
                'description' => 'Extra thick yoga mat with non-slip surface. Includes carrying strap and storage bag.',
                'price' => 44.99,
                'sale_price' => 34.99,
                'sku' => 'SPORT-YM-001',
                'stock_quantity' => 80,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'category_id' => $sports->id,
                'name' => 'Camping Tent 4-Person',
                'slug' => 'camping-tent-4-person',
                'description' => 'Waterproof camping tent with easy setup. Spacious interior for 4 people with storage pockets.',
                'price' => 159.99,
                'sku' => 'SPORT-CT-002',
                'stock_quantity' => 25,
                'is_active' => true,
                'is_featured' => false,
            ],

            // Toys & Games
            [
                'category_id' => $toys->id,
                'name' => 'Building Blocks Set 500 Pieces',
                'slug' => 'building-blocks-set-500',
                'description' => 'Creative building blocks set with 500 colorful pieces. Compatible with major brands.',
                'price' => 39.99,
                'sku' => 'TOY-BB-001',
                'stock_quantity' => 90,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'category_id' => $toys->id,
                'name' => 'Remote Control Racing Car',
                'slug' => 'remote-control-racing-car',
                'description' => 'High-speed RC car with rechargeable battery. Reaches speeds up to 30 mph.',
                'price' => 69.99,
                'sale_price' => 54.99,
                'sku' => 'TOY-RC-002',
                'stock_quantity' => 65,
                'is_active' => true,
                'is_featured' => false,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }

        $this->command->info('Products seeded successfully!');
    }
}
