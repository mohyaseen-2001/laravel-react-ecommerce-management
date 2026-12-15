<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $latestOrders = Order::with(['customer', 'items.product'])
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->take(5)
            ->get();

        return response()->json([
            'total_users' => User::count(),
            'total_categories' => Category::count(),
            'total_products' => Product::count(),
            'total_orders' => Order::count(),
            'total_revenue' => round((float) DB::table('order_items')
                ->selectRaw('COALESCE(SUM(quantity * unit_price), 0) as total')
                ->value('total'), 2),
            'latest_orders' => OrderResource::collection($latestOrders),
        ]);
    }
}
