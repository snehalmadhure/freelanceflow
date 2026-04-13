# Payment Service Stub
def create_payment_order(amount, currency="INR"):
    print(f"RAZORPAY STUB: Creating order for {amount} {currency}")
    return {"id": "order_dummy123", "amount": amount}

def verify_payment_signature(razorpay_order_id, razorpay_payment_id, razorpay_signature):
    return True
