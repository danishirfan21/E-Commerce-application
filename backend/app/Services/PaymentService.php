<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Payment;
use Stripe\Stripe;
use Stripe\PaymentIntent;
use Illuminate\Support\Facades\DB;

class PaymentService
{
    public function __construct()
    {
        Stripe::setApiKey(config('services.stripe.secret'));
    }

    /**
     * Create payment intent for order
     */
    public function createPaymentIntent(Order $order)
    {
        try {
            // Check if payment already exists
            if ($order->payment && $order->payment->status === 'completed') {
                throw new \Exception('Order has already been paid');
            }

            // Create Stripe payment intent
            $paymentIntent = PaymentIntent::create([
                'amount' => intval($order->total * 100), // Convert to cents
                'currency' => 'usd',
                'metadata' => [
                    'order_id' => $order->id,
                    'order_number' => $order->order_number,
                ],
                'description' => "Order {$order->order_number}",
            ]);

            // Create or update payment record
            Payment::updateOrCreate(
                ['order_id' => $order->id],
                [
                    'transaction_id' => $paymentIntent->id,
                    'payment_method' => 'stripe',
                    'status' => 'pending',
                    'amount' => $order->total,
                    'currency' => 'USD',
                    'payment_details' => [
                        'payment_intent_id' => $paymentIntent->id,
                        'client_secret' => $paymentIntent->client_secret,
                    ],
                ]
            );

            return [
                'client_secret' => $paymentIntent->client_secret,
                'payment_intent_id' => $paymentIntent->id,
            ];
        } catch (\Exception $e) {
            throw new \Exception('Failed to create payment intent: ' . $e->getMessage());
        }
    }

    /**
     * Confirm payment and update order status
     */
    public function confirmPayment($paymentIntentId)
    {
        DB::beginTransaction();
        try {
            // Retrieve payment intent from Stripe
            $paymentIntent = PaymentIntent::retrieve($paymentIntentId);

            // Find payment record
            $payment = Payment::where('transaction_id', $paymentIntentId)->firstOrFail();
            $order = $payment->order;

            if ($paymentIntent->status === 'succeeded') {
                // Update payment status
                $payment->update([
                    'status' => 'completed',
                    'paid_at' => now(),
                    'payment_details' => array_merge(
                        $payment->payment_details ?? [],
                        ['payment_method' => $paymentIntent->payment_method]
                    ),
                ]);

                // Update order status
                $order->update(['status' => 'paid']);

                DB::commit();

                return [
                    'success' => true,
                    'order' => $order->load(['items', 'payment']),
                ];
            } else {
                DB::rollBack();
                return [
                    'success' => false,
                    'message' => 'Payment not completed',
                ];
            }
        } catch (\Exception $e) {
            DB::rollBack();
            throw new \Exception('Failed to confirm payment: ' . $e->getMessage());
        }
    }

    /**
     * Handle Stripe webhook
     */
    public function handleWebhook($payload, $signature)
    {
        $webhookSecret = config('services.stripe.webhook_secret');

        try {
            $event = \Stripe\Webhook::constructEvent(
                $payload,
                $signature,
                $webhookSecret
            );

            switch ($event->type) {
                case 'payment_intent.succeeded':
                    $paymentIntent = $event->data->object;
                    $this->confirmPayment($paymentIntent->id);
                    break;

                case 'payment_intent.payment_failed':
                    $paymentIntent = $event->data->object;
                    $payment = Payment::where('transaction_id', $paymentIntent->id)->first();
                    if ($payment) {
                        $payment->update(['status' => 'failed']);
                        $payment->order->update(['status' => 'pending']);
                    }
                    break;
            }

            return ['success' => true];
        } catch (\Exception $e) {
            throw new \Exception('Webhook error: ' . $e->getMessage());
        }
    }
}
