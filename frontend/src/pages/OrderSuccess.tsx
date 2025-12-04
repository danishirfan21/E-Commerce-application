import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';

export default function OrderSuccess() {
  const { orderId } = useParams<{ orderId: string }>();
  const { fetchCart } = useCartStore();

  useEffect(() => {
    // Refresh cart to show it's empty
    fetchCart();
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="card">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold mb-4">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-8">
          Thank you for your purchase. Your order has been confirmed and will be shipped soon.
        </p>

        <div className="space-y-4">
          <Link to={`/orders/${orderId}`} className="btn btn-primary inline-block">
            View Order Details
          </Link>
          <div>
            <Link to="/" className="text-primary-600 hover:underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
