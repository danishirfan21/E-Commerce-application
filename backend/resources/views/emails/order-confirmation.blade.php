<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Confirmation</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #4F46E5;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 5px 5px 0 0;
        }
        .content {
            background-color: #f9f9f9;
            padding: 20px;
            border: 1px solid #ddd;
            border-top: none;
        }
        .order-details {
            background-color: white;
            padding: 15px;
            margin: 15px 0;
            border-radius: 5px;
        }
        .order-items {
            margin: 20px 0;
        }
        .order-item {
            padding: 10px 0;
            border-bottom: 1px solid #eee;
        }
        .order-item:last-child {
            border-bottom: none;
        }
        .totals {
            margin-top: 20px;
            padding-top: 15px;
            border-top: 2px solid #ddd;
        }
        .total-row {
            display: flex;
            justify-content: space-between;
            padding: 5px 0;
        }
        .total-row.grand-total {
            font-weight: bold;
            font-size: 1.2em;
            color: #4F46E5;
        }
        .address {
            background-color: white;
            padding: 15px;
            margin: 10px 0;
            border-radius: 5px;
        }
        .footer {
            text-align: center;
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 0.9em;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Order Confirmation</h1>
        <p>Thank you for your order!</p>
    </div>

    <div class="content">
        <div class="order-details">
            <h2>Order #{{ $order->order_number }}</h2>
            <p><strong>Order Date:</strong> {{ $order->created_at->format('F d, Y') }}</p>
            <p><strong>Order Status:</strong> {{ ucfirst($order->status) }}</p>
        </div>

        <div class="order-items">
            <h3>Order Items</h3>
            @foreach($order->items as $item)
            <div class="order-item">
                <p><strong>{{ $item->product_name }}</strong></p>
                <p>SKU: {{ $item->product_sku }}</p>
                <p>Quantity: {{ $item->quantity }} × ${{ number_format($item->price, 2) }} = ${{ number_format($item->subtotal, 2) }}</p>
            </div>
            @endforeach
        </div>

        <div class="totals">
            <div class="total-row">
                <span>Subtotal:</span>
                <span>${{ number_format($order->subtotal, 2) }}</span>
            </div>
            <div class="total-row">
                <span>Tax:</span>
                <span>${{ number_format($order->tax, 2) }}</span>
            </div>
            <div class="total-row">
                <span>Shipping:</span>
                <span>${{ number_format($order->shipping_cost, 2) }}</span>
            </div>
            <div class="total-row grand-total">
                <span>Total:</span>
                <span>${{ number_format($order->total, 2) }}</span>
            </div>
        </div>

        <h3>Shipping Address</h3>
        <div class="address">
            <p><strong>{{ $order->shipping_full_name }}</strong></p>
            <p>{{ $order->shipping_address_line1 }}</p>
            @if($order->shipping_address_line2)
            <p>{{ $order->shipping_address_line2 }}</p>
            @endif
            <p>{{ $order->shipping_city }}, {{ $order->shipping_state }} {{ $order->shipping_postal_code }}</p>
            <p>{{ $order->shipping_country }}</p>
            <p>Phone: {{ $order->shipping_phone }}</p>
        </div>

        <h3>Billing Address</h3>
        <div class="address">
            <p><strong>{{ $order->billing_full_name }}</strong></p>
            <p>{{ $order->billing_address_line1 }}</p>
            @if($order->billing_address_line2)
            <p>{{ $order->billing_address_line2 }}</p>
            @endif
            <p>{{ $order->billing_city }}, {{ $order->billing_state }} {{ $order->billing_postal_code }}</p>
            <p>{{ $order->billing_country }}</p>
            <p>Phone: {{ $order->billing_phone }}</p>
        </div>
    </div>

    <div class="footer">
        <p>If you have any questions about your order, please contact our customer support.</p>
        <p>&copy; {{ date('Y') }} E-Commerce. All rights reserved.</p>
    </div>
</body>
</html>
