<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CartResource;
use App\Services\CartService;
use Illuminate\Http\Request;

class CartController extends Controller
{
    protected $cartService;

    public function __construct(CartService $cartService)
    {
        $this->cartService = $cartService;
    }

    /**
     * Get user's cart
     */
    public function index(Request $request)
    {
        $cart = $this->cartService->getOrCreateCart($request->user()->id);
        return new CartResource($cart);
    }

    /**
     * Add item to cart
     */
    public function addItem(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        try {
            $cart = $this->cartService->addItem(
                $request->user()->id,
                $request->product_id,
                $request->quantity
            );

            return response()->json([
                'message' => 'Item added to cart',
                'cart' => new CartResource($cart),
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 422);
        }
    }

    /**
     * Update cart item quantity
     */
    public function updateItem(Request $request, $cartItemId)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        try {
            $cart = $this->cartService->updateItemQuantity(
                $request->user()->id,
                $cartItemId,
                $request->quantity
            );

            return response()->json([
                'message' => 'Cart item updated',
                'cart' => new CartResource($cart),
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 422);
        }
    }

    /**
     * Remove item from cart
     */
    public function removeItem(Request $request, $cartItemId)
    {
        try {
            $cart = $this->cartService->removeItem(
                $request->user()->id,
                $cartItemId
            );

            return response()->json([
                'message' => 'Item removed from cart',
                'cart' => new CartResource($cart),
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 422);
        }
    }

    /**
     * Clear cart
     */
    public function clear(Request $request)
    {
        $cart = $this->cartService->clearCart($request->user()->id);

        return response()->json([
            'message' => 'Cart cleared',
            'cart' => new CartResource($cart),
        ]);
    }
}
