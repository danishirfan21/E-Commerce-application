<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_list_products(): void
    {
        $category = Category::factory()->create();
        Product::factory()->count(5)->create(['category_id' => $category->id]);

        $response = $this->getJson('/api/products');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'data' => [
                    '*' => [
                        'id',
                        'name',
                        'slug',
                        'price',
                        'stock_quantity',
                    ],
                ],
            ]);
    }

    public function test_can_view_single_product(): void
    {
        $category = Category::factory()->create();
        $product = Product::factory()->create([
            'category_id' => $category->id,
            'slug' => 'test-product',
        ]);

        $response = $this->getJson('/api/products/test-product');

        $response->assertStatus(200)
            ->assertJson([
                'data' => [
                    'id' => $product->id,
                    'name' => $product->name,
                    'slug' => $product->slug,
                ],
            ]);
    }

    public function test_admin_can_create_product(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $category = Category::factory()->create();

        $response = $this->actingAs($admin, 'sanctum')
            ->postJson('/api/admin/products', [
                'category_id' => $category->id,
                'name' => 'New Product',
                'description' => 'Product description',
                'price' => 99.99,
                'sku' => 'TEST-001',
                'stock_quantity' => 10,
                'is_active' => true,
            ]);

        $response->assertStatus(201);

        $this->assertDatabaseHas('products', [
            'name' => 'New Product',
            'sku' => 'TEST-001',
        ]);
    }

    public function test_customer_cannot_create_product(): void
    {
        $customer = User::factory()->create(['role' => 'customer']);
        $category = Category::factory()->create();

        $response = $this->actingAs($customer, 'sanctum')
            ->postJson('/api/admin/products', [
                'category_id' => $category->id,
                'name' => 'New Product',
                'description' => 'Product description',
                'price' => 99.99,
                'sku' => 'TEST-001',
                'stock_quantity' => 10,
            ]);

        $response->assertStatus(403);
    }
}
