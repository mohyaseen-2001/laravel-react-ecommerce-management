<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderItemResource;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;

class OrderItemController extends Controller
{
    public function index()
    {
        return OrderItemResource::collection(
            OrderItem::with(['order.customer', 'product'])->latest()->paginate(10)
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'order_id' => ['required', 'exists:orders,id'],
            'product_id' => ['required', 'exists:products,id'],
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $product = Product::findOrFail($data['product_id']);
        $item = OrderItem::create([
            'order_id' => $data['order_id'],
            'product_id' => $product->id,
            'product_name' => $product->name,
            'quantity' => $data['quantity'],
            'unit_price' => $product->price,
        ]);

        return (new OrderItemResource($item->load('product')))
            ->response()
            ->setStatusCode(201);
    }

    public function show(OrderItem $orderItem)
    {
        return new OrderItemResource($orderItem->load(['order.customer', 'product']));
    }

    public function update(Request $request, OrderItem $orderItem)
    {
        $data = $request->validate([
            'order_id' => ['sometimes', 'required', 'exists:orders,id'],
            'product_id' => ['sometimes', 'required', 'exists:products,id'],
            'quantity' => ['sometimes', 'required', 'integer', 'min:1'],
        ]);

        if (array_key_exists('product_id', $data)) {
            $product = Product::findOrFail($data['product_id']);
            $data['product_name'] = $product->name;
            $data['unit_price'] = $product->price;
        }

        $orderItem->update($data);

        return new OrderItemResource($orderItem->load('product'));
    }

    public function destroy(OrderItem $orderItem)
    {
        $orderItem->delete();

        return response()->json(['message' => 'Order item deleted.']);
    }
}
