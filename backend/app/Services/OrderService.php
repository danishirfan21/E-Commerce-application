<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Events\OrderCreated;
use Illuminate\Support\Facades\DB;

class OrderService
{
    /**
     * Create order from cart
     * Uses database transaction with row locking to prevent overselling
     */
    public function createOrderFromCart($user, $shippingAddress, $billingAddress)
    {
        $cart = $user->cart()->with('items.product')->first();

        if (!$cart || $cart->items->isEmpty()) {
            throw new \Exception('Cart is empty');
        }

        DB::beginTransaction();
        try {
            // Calculate totals
            $subtotal = 0;
            $orderItems = [];

            foreach ($cart->items as $cartItem) {
                // Lock product row for update to prevent race conditions
                $product = Product::where('id', $cartItem->product_id)
                    ->lockForUpdate()
                    ->first();

                if (!$product) {
                    throw new \Exception("Product {$cartItem->product_id} not found");
                }

                if (!$product->is_active) {
                    throw new \Exception("Product {$product->name} is no longer available");
                }

                if ($product->stock_quantity < $cartItem->quantity) {
                    throw new \Exception("Insufficient stock for {$product->name}. Only {$product->stock_quantity} available");
                }

                // Decrement stock
                $product->decrement('stock_quantity', $cartItem->quantity);

                $itemSubtotal = $cartItem->price * $cartItem->quantity;
                $subtotal += $itemSubtotal;

                $orderItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'product_sku' => $product->sku,
                    'quantity' => $cartItem->quantity,
                    'price' => $cartItem->price,
                    'subtotal' => $itemSubtotal,
                ];
            }

            // Calculate tax and shipping (simplified - can be enhanced)
            $tax = $subtotal * 0.1; // 10% tax
            $shippingCost = 10.00; // Flat rate
            $total = $subtotal + $tax + $shippingCost;

            // Create order
            $order = Order::create([
                'user_id' => $user->id,
                'status' => 'pending',
                'subtotal' => $subtotal,
                'tax' => $tax,
                'shipping_cost' => $shippingCost,
                'total' => $total,
                // Shipping address
                'shipping_first_name' => $shippingAddress['first_name'],
                'shipping_last_name' => $shippingAddress['last_name'],
                'shipping_address_line1' => $shippingAddress['address_line1'],
                'shipping_address_line2' => $shippingAddress['address_line2'] ?? null,
                'shipping_city' => $shippingAddress['city'],
                'shipping_state' => $shippingAddress['state'],
                'shipping_postal_code' => $shippingAddress['postal_code'],
                'shipping_country' => $shippingAddress['country'],
                'shipping_phone' => $shippingAddress['phone'],
                // Billing address
                'billing_first_name' => $billingAddress['first_name'],
                'billing_last_name' => $billingAddress['last_name'],
                'billing_address_line1' => $billingAddress['address_line1'],
                'billing_address_line2' => $billingAddress['address_line2'] ?? null,
                'billing_city' => $billingAddress['city'],
                'billing_state' => $billingAddress['state'],
                'billing_postal_code' => $billingAddress['postal_code'],
                'billing_country' => $billingAddress['country'],
                'billing_phone' => $billingAddress['phone'],
            ]);

            // Create order items
            foreach ($orderItems as $item) {
                OrderItem::create(array_merge(['order_id' => $order->id], $item));
            }

            // Clear cart
            $cart->items()->delete();

            DB::commit();

            // Load relationships
            $order->load(['items', 'payment']);

            // Fire event for email notification
            event(new OrderCreated($order));

            return $order;
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Update order status
     */
    public function updateOrderStatus($orderId, $status)
    {
        $order = Order::findOrFail($orderId);

        $validStatuses = ['pending', 'processing', 'paid', 'shipped', 'delivered', 'completed', 'cancelled', 'refunded'];

        if (!in_array($status, $validStatuses)) {
            throw new \Exception('Invalid order status');
        }

        $order->update(['status' => $status]);

        return $order->fresh(['items', 'payment']);
    }

    /**
     * Get user orders
     */
    public function getUserOrders($userId, $perPage = 15)
    {
        return Order::where('user_id', $userId)
            ->with(['items', 'payment'])
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }

    /**
     * Get single order
     */
    public function getOrder($orderId, $userId = null)
    {
        $query = Order::with(['items', 'payment']);

        if ($userId) {
            $query->where('user_id', $userId);
        }

        return $query->findOrFail($orderId);
    }

    /**
     * Get all orders (admin)
     */
    public function getAllOrders($perPage = 15, $status = null)
    {
        $query = Order::with(['items', 'payment', 'user'])
            ->orderBy('created_at', 'desc');

        if ($status) {
            $query->where('status', $status);
        }

        return $query->paginate($perPage);
    }
}
