<?php

namespace Database\Factories;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<OrderItem> */
class OrderItemFactory extends Factory
{
    public function definition(): array
    {
        return [
            'order_id' => Order::factory(),
            'product_id' => Product::factory(),
            'product_name' => null,
            'quantity' => fake()->numberBetween(1, 5),
            'unit_price' => null,
        ];
    }

    public function configure(): static
    {
        return $this->afterCreating(function (OrderItem $item) {
            if ($item->product) {
                $item->update([
                    'product_name' => $item->product->name,
                    'unit_price' => $item->product->price,
                ]);
            }
        });
    }
}
