import api from '@/lib/axios';
import type {
  User,
  AuthResponse,
  Product,
  Category,
  Cart,
  Order,
  Address,
  PaginatedResponse,
} from '@/types';

// Auth API
export const authApi = {
  register: async (data: { name: string; email: string; password: string; password_confirmation: string }) => {
    const response = await api.post<AuthResponse>('/register', data);
    return response.data;
  },

  login: async (data: { email: string; password: string }) => {
    const response = await api.post<AuthResponse>('/login', data);
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/logout');
    return response.data;
  },

  me: async () => {
    const response = await api.get<{ user: User }>('/me');
    return response.data.user;
  },
};

// Products API
export const productsApi = {
  getAll: async (params?: Record<string, any>) => {
    const response = await api.get<PaginatedResponse<Product>>('/products', { params });
    return response.data;
  },

  getBySlug: async (slug: string) => {
    const response = await api.get<{ data: Product }>(`/products/${slug}`);
    return response.data.data;
  },

  // Admin only
  create: async (data: FormData) => {
    const response = await api.post<{ data: Product }>('/admin/products', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  update: async (id: number, data: FormData) => {
    const response = await api.post<{ data: Product }>(`/admin/products/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/admin/products/${id}`);
    return response.data;
  },

  adminGetAll: async (params?: Record<string, any>) => {
    const response = await api.get<PaginatedResponse<Product>>('/admin/products', { params });
    return response.data;
  },
};

// Categories API
export const categoriesApi = {
  getAll: async () => {
    const response = await api.get<{ data: Category[] }>('/categories');
    return response.data.data;
  },

  getBySlug: async (slug: string) => {
    const response = await api.get<{ data: Category }>(`/categories/${slug}`);
    return response.data.data;
  },

  // Admin only
  create: async (data: FormData) => {
    const response = await api.post<{ data: Category }>('/admin/categories', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  update: async (id: number, data: FormData) => {
    const response = await api.post<{ data: Category }>(`/admin/categories/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/admin/categories/${id}`);
    return response.data;
  },

  adminGetAll: async () => {
    const response = await api.get<{ data: Category[] }>('/admin/categories');
    return response.data.data;
  },
};

// Cart API
export const cartApi = {
  get: async () => {
    const response = await api.get<{ data: Cart }>('/cart');
    return response.data.data;
  },

  addItem: async (productId: number, quantity: number) => {
    const response = await api.post<{ cart: { data: Cart } }>('/cart/items', {
      product_id: productId,
      quantity,
    });
    return response.data.cart.data;
  },

  updateItem: async (cartItemId: number, quantity: number) => {
    const response = await api.put<{ cart: { data: Cart } }>(`/cart/items/${cartItemId}`, {
      quantity,
    });
    return response.data.cart.data;
  },

  removeItem: async (cartItemId: number) => {
    const response = await api.delete<{ cart: { data: Cart } }>(`/cart/items/${cartItemId}`);
    return response.data.cart.data;
  },

  clear: async () => {
    const response = await api.delete<{ cart: { data: Cart } }>('/cart');
    return response.data.cart.data;
  },
};

// Orders API
export const ordersApi = {
  getAll: async (params?: Record<string, any>) => {
    const response = await api.get<PaginatedResponse<Order>>('/orders', { params });
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<{ data: Order }>(`/orders/${id}`);
    return response.data.data;
  },

  create: async (data: { shipping_address: Address; billing_address: Address }) => {
    const response = await api.post<{ order: { data: Order } }>('/orders', data);
    return response.data.order.data;
  },

  // Admin only
  adminGetAll: async (params?: Record<string, any>) => {
    const response = await api.get<PaginatedResponse<Order>>('/admin/orders', { params });
    return response.data;
  },

  updateStatus: async (id: number, status: string) => {
    const response = await api.put<{ order: { data: Order } }>(`/admin/orders/${id}/status`, {
      status,
    });
    return response.data.order.data;
  },
};

// Payments API
export const paymentsApi = {
  createPaymentIntent: async (orderId: number) => {
    const response = await api.post<{ client_secret: string; payment_intent_id: string }>(
      `/orders/${orderId}/payment-intent`
    );
    return response.data;
  },

  confirmPayment: async (paymentIntentId: string) => {
    const response = await api.post<{ order: Order }>('/payments/confirm', {
      payment_intent_id: paymentIntentId,
    });
    return response.data.order;
  },
};

// Addresses API
export const addressesApi = {
  getAll: async () => {
    const response = await api.get<{ data: Address[] }>('/addresses');
    return response.data.data;
  },

  create: async (data: Address) => {
    const response = await api.post<{ address: { data: Address } }>('/addresses', data);
    return response.data.address.data;
  },

  update: async (id: number, data: Address) => {
    const response = await api.put<{ address: { data: Address } }>(`/addresses/${id}`, data);
    return response.data.address.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/addresses/${id}`);
    return response.data;
  },
};
