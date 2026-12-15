<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::factory(5)->create();
        $products = collect();

        foreach ($categories as $category) {
            $products = $products->merge(
                Product::factory(4)->create(['category_id' => $category->id])
            );
        }

        $users = User::factory(10)->create();

        foreach ($users->take(8) as $user) {
            $order = Order::factory()->create(['user_id' => $user->id]);

            foreach ($products->random(fake()->numberBetween(1, 4)) as $product) {
                OrderItem::factory()->create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                ]);
            }
        }
    }
}
