import { create } from 'zustand';
import type { Cart } from '@/types';
import { cartApi } from '@/services/api';
import toast from 'react-hot-toast';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addToCart: (productId: number, quantity: number) => Promise<void>;
  updateQuantity: (cartItemId: number, quantity: number) => Promise<void>;
  removeItem: (cartItemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  isLoading: false,

  fetchCart: async () => {
    try {
      set({ isLoading: true });
      const cart = await cartApi.get();
      set({ cart, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error('Failed to fetch cart:', error);
    }
  },

  addToCart: async (productId, quantity) => {
    try {
      set({ isLoading: true });
      const cart = await cartApi.addItem(productId, quantity);
      set({ cart, isLoading: false });
      toast.success('Item added to cart');
    } catch (error: any) {
      set({ isLoading: false });
      toast.error(error.response?.data?.message || 'Failed to add item to cart');
      throw error;
    }
  },

  updateQuantity: async (cartItemId, quantity) => {
    try {
      set({ isLoading: true });
      const cart = await cartApi.updateItem(cartItemId, quantity);
      set({ cart, isLoading: false });
      toast.success('Cart updated');
    } catch (error: any) {
      set({ isLoading: false });
      toast.error(error.response?.data?.message || 'Failed to update cart');
      throw error;
    }
  },

  removeItem: async (cartItemId) => {
    try {
      set({ isLoading: true });
      const cart = await cartApi.removeItem(cartItemId);
      set({ cart, isLoading: false });
      toast.success('Item removed from cart');
    } catch (error: any) {
      set({ isLoading: false });
      toast.error(error.response?.data?.message || 'Failed to remove item');
      throw error;
    }
  },

  clearCart: async () => {
    try {
      set({ isLoading: true });
      const cart = await cartApi.clear();
      set({ cart, isLoading: false });
      toast.success('Cart cleared');
    } catch (error: any) {
      set({ isLoading: false });
      toast.error(error.response?.data?.message || 'Failed to clear cart');
      throw error;
    }
  },
}));
