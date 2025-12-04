import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { paymentsApi } from '@/services/api';
import toast from 'react-hot-toast';

interface PaymentFormProps {
  orderId: number;
}

export default function PaymentForm({ orderId }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setLoading(true);

    try {
      // Submit payment to Stripe
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        redirect: 'if_required',
      });

      if (error) {
        toast.error(error.message || 'Payment failed');
        setLoading(false);
        return;
      }

      if (paymentIntent?.status === 'succeeded') {
        // Confirm payment with backend
        await paymentsApi.confirmPayment(paymentIntent.id);
        toast.success('Payment successful!');
        navigate(`/order-success/${orderId}`);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Payment processing failed');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="text-xl font-bold mb-4">Payment Information</h2>
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe || loading}
        className="btn btn-primary w-full mt-6"
      >
        {loading ? 'Processing...' : 'Pay Now'}
      </button>
      <p className="text-center text-sm text-gray-500 mt-4">
        Test Card: 4242 4242 4242 4242 | Any future date | Any 3 digits
      </p>
    </form>
  );
}
