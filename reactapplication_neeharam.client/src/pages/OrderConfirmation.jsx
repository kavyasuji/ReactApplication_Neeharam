/*import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";
import "./OrderConfirmation.css";

function OrderConfirmation() {

    const { cartItems } = useCart();
    const navigate = useNavigate();

    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );

    return (
        <div className="confirmation-page">

            <div className="confirmation-container">

                <div className="confirmation-icon">
                    ✓
                </div>

                <h1>Order Confirmed!</h1>

                <p className="confirmation-message">
                    Thank you for shopping with NEEHARAM.
                </p>

                <p className="confirmation-submessage">
                    Your order has been placed successfully.
                </p>

                <div className="confirmation-summary">

                    <h2>Order Summary</h2>

                    {cartItems.map((item) => (
                        <div
                            className="confirmation-item"
                            key={item.productId}
                        >
                            <div>
                                <strong>{item.productName}</strong>
                                <span>
                                    Quantity: {item.quantity}
                                </span>
                            </div>

                            <strong>
                                ₹{Number(item.price) * item.quantity}
                            </strong>
                        </div>
                    ))}

                    <div className="confirmation-total">
                        <span>Total</span>
                        <strong>₹{cartTotal}</strong>
                    </div>

                </div>

                <button
                    type="button"
                    className="continue-shopping-button"
                    onClick={() => navigate("/products")}
                >
                    Continue Shopping
                </button>

            </div>

        </div>
    );
}

export default OrderConfirmation;*/

import { useCart } from "../context/CartContext.jsx";
import { useNavigate, useLocation } from "react-router-dom";
import "./OrderConfirmation.css";

function OrderConfirmation() {

    const { cartItems, clearCart } = useCart();
    const navigate = useNavigate();
    const location = useLocation();

    const orderData = location.state;

    const orderId = orderData?.orderId;
    const customer = orderData?.customer;
    const paymentMethod = orderData?.paymentMethod;

    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );

    const handleContinueShopping = () => {

        if (clearCart) {
            clearCart();
        }

        navigate("/products");
    };

    return (
        <div className="confirmation-page">

            <div className="confirmation-container">

                <div className="confirmation-icon">
                    ✓
                </div>

                <h1>Order Confirmed!</h1>

                <p className="confirmation-message">
                    Thank you for shopping with NEEHARAM.
                </p>

                <p className="confirmation-submessage">
                    Your order has been placed successfully.
                </p>

                {/* ORDER ID */}

                {orderId && (
                    <div className="order-id-section">

                        <span>Order ID</span>

                        <strong>
                            #{orderId}
                        </strong>

                    </div>
                )}

                {/* CUSTOMER DETAILS */}

                {customer && (
                    <div className="customer-details">

                        <h2>Delivery Details</h2>

                        <p>
                            <strong>Name:</strong>{" "}
                            {customer.name}
                        </p>

                        <p>
                            <strong>Email:</strong>{" "}
                            {customer.email}
                        </p>

                        <p>
                            <strong>Phone:</strong>{" "}
                            {customer.phone}
                        </p>

                        <p>
                            <strong>Address:</strong>{" "}
                            {customer.address}
                        </p>

                        <p>
                            <strong>City:</strong>{" "}
                            {customer.city}
                        </p>

                        <p>
                            <strong>PIN Code:</strong>{" "}
                            {customer.pincode}
                        </p>

                        <p>
                            <strong>Payment:</strong>{" "}
                            {paymentMethod === "cod"
                                ? "Cash on Delivery"
                                : "UPI / GPay"}
                        </p>

                    </div>
                )}

                {/* ORDER SUMMARY */}

                <div className="confirmation-summary">

                    <h2>Order Summary</h2>

                    {cartItems.map((item) => (

                        <div
                            className="confirmation-item"
                            key={item.productId}
                        >

                            <div>

                                <strong>
                                    {item.productName}
                                </strong>

                                <span>
                                    Quantity: {item.quantity}
                                </span>

                            </div>

                            <strong>
                                ₹
                                {Number(item.price) *
                                    item.quantity}
                            </strong>

                        </div>

                    ))}

                    <div className="confirmation-total">

                        <span>
                            Total
                        </span>

                        <strong>
                            ₹{cartTotal}
                        </strong>

                    </div>

                </div>

                <button
                    type="button"
                    className="continue-shopping-button"
                    onClick={handleContinueShopping}
                >
                    Continue Shopping
                </button>

            </div>

        </div>
    );
}

export default OrderConfirmation;

