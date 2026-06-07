-- Seed Data for Testing

-- Insert a sample order
INSERT INTO public.orders (display_id, template_slug, amount, status, customer_name, customer_email, customer_phone, razorpay_order_id, razorpay_payment_id)
VALUES (
    'PI-2026-TEST01',
    'royal-udaivilas',
    2999,
    'awaiting_details',
    'Test Customer',
    'test@example.com',
    '+91 98765 43210',
    'order_test_123',
    'pay_test_456'
);

-- Note: In a real environment, you would fetch the UUID of the order just inserted 
-- to use as the order_id for the wedding_details. 
-- Since this is just a seed example, you might run this manually or use a script.
