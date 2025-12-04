<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

class CartService
{
    /**
     * Get or create cart for user
     */
    public function getOrCreateCart($userId)
    {
        $cart = Cart::with(['items.product'])->where('user_id', $userId)->first();

        if (!$cart) {
            $cart = Cart::create(['user_id' => $userId]);
            $cart->load(['items.product']);
        }

        return $cart;
    }

    /**
     * Add item to cart
     */
    public function addItem($userId, $productId, $quantity = 1)
    {
        $product = Product::findOrFail($productId);

        if (!$product->is_active) {
            throw new \Exception('Product is not available');
        }

        if (!$product->inStock()) {
            throw new \Exception('Product is out of stock');
        }

        if ($product->stock_quantity < $quantity) {
            throw new \Exception("Only {$product->stock_quantity} items available in stock");
        }

        $cart = $this->getOrCreateCart($userId);

        DB::beginTransaction();
        try {
            $cartItem = CartItem::where('cart_id', $cart->id)
                ->where('product_id', $productId)
                ->first();

            if ($cartItem) {
                $newQuantity = $cartItem->quantity + $quantity;

                if ($product->stock_quantity < $newQuantity) {
                    throw new \Exception("Only {$product->stock_quantity} items available in stock");
                }

                $cartItem->update([
                    'quantity' => $newQuantity,
                    'price' => $product->effective_price,
                ]);
            } else {
                $cartItem = CartItem::create([
                    'cart_id' => $cart->id,
                    'product_id' => $productId,
                    'quantity' => $quantity,
                    'price' => $product->effective_price,
                ]);
            }

            DB::commit();
            return $cart->fresh(['items.product']);
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Update cart item quantity
     */
    public function updateItemQuantity($userId, $cartItemId, $quantity)
    {
        $cart = $this->getOrCreateCart($userId);

        $cartItem = CartItem::where('cart_id', $cart->id)
            ->where('id', $cartItemId)
            ->firstOrFail();

        $product = $cartItem->product;

        if ($quantity <= 0) {
            throw new \Exception('Quantity must be greater than 0');
        }

        if ($product->stock_quantity < $quantity) {
            throw new \Exception("Only {$product->stock_quantity} items available in stock");
        }

        $cartItem->update([
            'quantity' => $quantity,
            'price' => $product->effective_price,
        ]);

        return $cart->fresh(['items.product']);
    }

    /**
     * Remove item from cart
     */
    public function removeItem($userId, $cartItemId)
    {
        $cart = $this->getOrCreateCart($userId);

        CartItem::where('cart_id', $cart->id)
            ->where('id', $cartItemId)
            ->delete();

        return $cart->fresh(['items.product']);
    }

    /**
     * Clear cart
     */
    public function clearCart($userId)
    {
        $cart = $this->getOrCreateCart($userId);
        $cart->items()->delete();

        return $cart->fresh(['items.product']);
    }
}
