import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { ordersApi, paymentsApi } from '@/services/api';
import type { Address } from '@/types';
import toast from 'react-hot-toast';
import PaymentForm from '@/components/PaymentForm';
import { useCartStore } from '@/store/cartStore';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export default function Checkout() {
  const { cart } = useCartStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  const [shippingAddress, setShippingAddress] = useState<Address>({
    type: 'shipping',
    first_name: '',
    last_name: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'USA',
    phone: '',
  });

  const [billingAddress, setBillingAddress] = useState<Address>({
    type: 'billing',
    first_name: '',
    last_name: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'USA',
    phone: '',
  });

  const [sameAsShipping, setSameAsShipping] = useState(true);

  useEffect(() => {
    if (!cart || cart.items.length === 0) {
      navigate('/cart');
    }
  }, [cart]);

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const finalBillingAddress = sameAsShipping ? shippingAddress : billingAddress;

      // Create order
      const order = await ordersApi.create({
        shipping_address: shippingAddress,
        billing_address: { ...finalBillingAddress, type: 'billing' },
      });

      // Create payment intent
      const { client_secret } = await paymentsApi.createPaymentIntent(order.id);

      setOrderId(order.id);
      setClientSecret(client_secret);
      toast.success('Order created! Please complete payment.');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  if (clientSecret && orderId) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-8">Complete Payment</h1>
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <PaymentForm orderId={orderId} />
        </Elements>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <form onSubmit={handleCreateOrder} className="space-y-8">
        {/* Shipping Address */}
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              value={shippingAddress.first_name}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, first_name: e.target.value })
              }
              className="input"
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              value={shippingAddress.last_name}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, last_name: e.target.value })
              }
              className="input"
              required
            />
            <input
              type="text"
              placeholder="Address Line 1"
              value={shippingAddress.address_line1}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, address_line1: e.target.value })
              }
              className="input col-span-2"
              required
            />
            <input
              type="text"
              placeholder="Address Line 2 (Optional)"
              value={shippingAddress.address_line2}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, address_line2: e.target.value })
              }
              className="input col-span-2"
            />
            <input
              type="text"
              placeholder="City"
              value={shippingAddress.city}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, city: e.target.value })
              }
              className="input"
              required
            />
            <input
              type="text"
              placeholder="State"
              value={shippingAddress.state}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, state: e.target.value })
              }
              className="input"
              required
            />
            <input
              type="text"
              placeholder="Postal Code"
              value={shippingAddress.postal_code}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, postal_code: e.target.value })
              }
              className="input"
              required
            />
            <input
              type="tel"
              placeholder="Phone"
              value={shippingAddress.phone}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, phone: e.target.value })
              }
              className="input"
              required
            />
          </div>
        </div>

        {/* Billing Address */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <input
              type="checkbox"
              id="sameAsShipping"
              checked={sameAsShipping}
              onChange={(e) => setSameAsShipping(e.target.checked)}
              className="w-4 h-4"
            />
            <label htmlFor="sameAsShipping" className="text-sm">
              Billing address same as shipping
            </label>
          </div>

          {!sameAsShipping && (
            <>
              <h2 className="text-xl font-bold mb-4">Billing Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  value={billingAddress.first_name}
                  onChange={(e) =>
                    setBillingAddress({ ...billingAddress, first_name: e.target.value })
                  }
                  className="input"
                  required
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={billingAddress.last_name}
                  onChange={(e) =>
                    setBillingAddress({ ...billingAddress, last_name: e.target.value })
                  }
                  className="input"
                  required
                />
                <input
                  type="text"
                  placeholder="Address Line 1"
                  value={billingAddress.address_line1}
                  onChange={(e) =>
                    setBillingAddress({ ...billingAddress, address_line1: e.target.value })
                  }
                  className="input col-span-2"
                  required
                />
                <input
                  type="text"
                  placeholder="Address Line 2 (Optional)"
                  value={billingAddress.address_line2}
                  onChange={(e) =>
                    setBillingAddress({ ...billingAddress, address_line2: e.target.value })
                  }
                  className="input col-span-2"
                />
                <input
                  type="text"
                  placeholder="City"
                  value={billingAddress.city}
                  onChange={(e) =>
                    setBillingAddress({ ...billingAddress, city: e.target.value })
                  }
                  className="input"
                  required
                />
                <input
                  type="text"
                  placeholder="State"
                  value={billingAddress.state}
                  onChange={(e) =>
                    setBillingAddress({ ...billingAddress, state: e.target.value })
                  }
                  className="input"
                  required
                />
                <input
                  type="text"
                  placeholder="Postal Code"
                  value={billingAddress.postal_code}
                  onChange={(e) =>
                    setBillingAddress({ ...billingAddress, postal_code: e.target.value })
                  }
                  className="input"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={billingAddress.phone}
                  onChange={(e) =>
                    setBillingAddress({ ...billingAddress, phone: e.target.value })
                  }
                  className="input"
                  required
                />
              </div>
            </>
          )}
        </div>

        {/* Order Summary */}
        {cart && (
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cart.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>$10.00</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%)</span>
                <span>${(cart.total * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${(cart.total + 10 + cart.total * 0.1).toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full"
        >
          {loading ? 'Processing...' : 'Continue to Payment'}
        </button>
      </form>
    </div>
  );
}
