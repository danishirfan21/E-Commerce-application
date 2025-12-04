<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Services\OrderService;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    protected $orderService;

    public function __construct(OrderService $orderService)
    {
        $this->orderService = $orderService;
    }

    /**
     * Get user's orders
     */
    public function index(Request $request)
    {
        $orders = $this->orderService->getUserOrders(
            $request->user()->id,
            $request->get('per_page', 15)
        );

        return OrderResource::collection($orders);
    }

    /**
     * Get single order
     */
    public function show(Request $request, $id)
    {
        try {
            $order = $this->orderService->getOrder($id, $request->user()->id);
            return new OrderResource($order);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Order not found'
            ], 404);
        }
    }

    /**
     * Create order from cart
     */
    public function store(Request $request)
    {
        $request->validate([
            'shipping_address.first_name' => 'required|string|max:255',
            'shipping_address.last_name' => 'required|string|max:255',
            'shipping_address.address_line1' => 'required|string|max:255',
            'shipping_address.address_line2' => 'nullable|string|max:255',
            'shipping_address.city' => 'required|string|max:255',
            'shipping_address.state' => 'required|string|max:255',
            'shipping_address.postal_code' => 'required|string|max:20',
            'shipping_address.country' => 'required|string|max:255',
            'shipping_address.phone' => 'required|string|max:20',
            'billing_address.first_name' => 'required|string|max:255',
            'billing_address.last_name' => 'required|string|max:255',
            'billing_address.address_line1' => 'required|string|max:255',
            'billing_address.address_line2' => 'nullable|string|max:255',
            'billing_address.city' => 'required|string|max:255',
            'billing_address.state' => 'required|string|max:255',
            'billing_address.postal_code' => 'required|string|max:20',
            'billing_address.country' => 'required|string|max:255',
            'billing_address.phone' => 'required|string|max:20',
        ]);

        try {
            $order = $this->orderService->createOrderFromCart(
                $request->user(),
                $request->input('shipping_address'),
                $request->input('billing_address')
            );

            return response()->json([
                'message' => 'Order created successfully',
                'order' => new OrderResource($order),
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 422);
        }
    }

    /**
     * Get all orders (Admin only)
     */
    public function adminIndex(Request $request)
    {
        $orders = $this->orderService->getAllOrders(
            $request->get('per_page', 15),
            $request->get('status')
        );

        return OrderResource::collection($orders);
    }

    /**
     * Update order status (Admin only)
     */
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|string|in:pending,processing,paid,shipped,delivered,completed,cancelled,refunded',
        ]);

        try {
            $order = $this->orderService->updateOrderStatus($id, $request->status);

            return response()->json([
                'message' => 'Order status updated',
                'order' => new OrderResource($order),
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 422);
        }
    }
}
