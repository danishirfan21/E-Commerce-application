import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ordersApi } from '@/services/api';
import type { Order } from '@/types';
import Loading from '@/components/Loading';

export default function OrderDetails() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const data = await ordersApi.getById(parseInt(id!));
      setOrder(data);
    } catch (error) {
      console.error('Failed to fetch order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!order) return <div className="text-center py-12">Order not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Order Details</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="card">
          <h2 className="font-bold mb-4">Order Information</h2>
          <p><strong>Order Number:</strong> {order.order_number}</p>
          <p><strong>Date:</strong> {new Date(order.created_at).toLocaleDateString()}</p>
          <p><strong>Status:</strong> <span className="capitalize">{order.status}</span></p>
        </div>

        <div className="card">
          <h2 className="font-bold mb-4">Payment Information</h2>
          {order.payment ? (
            <>
              <p><strong>Method:</strong> {order.payment.payment_method}</p>
              <p><strong>Status:</strong> {order.payment.status}</p>
              <p><strong>Amount:</strong> ${order.payment.amount.toFixed(2)}</p>
            </>
          ) : (
            <p>No payment information</p>
          )}
        </div>
      </div>

      <div className="card mb-8">
        <h2 className="font-bold mb-4">Order Items</h2>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between items-center py-2 border-b">
              <div>
                <p className="font-semibold">{item.product_name}</p>
                <p className="text-sm text-gray-600">SKU: {item.product_sku}</p>
                <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
              </div>
              <p className="font-bold">${item.subtotal.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="font-bold mb-4">Shipping Address</h2>
          <p>{order.shipping_address.full_name}</p>
          <p>{order.shipping_address.address_line1}</p>
          {order.shipping_address.address_line2 && <p>{order.shipping_address.address_line2}</p>}
          <p>{order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.postal_code}</p>
          <p>{order.shipping_address.country}</p>
          <p>{order.shipping_address.phone}</p>
        </div>

        <div className="card">
          <h2 className="font-bold mb-4">Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>${order.shipping_cost.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
