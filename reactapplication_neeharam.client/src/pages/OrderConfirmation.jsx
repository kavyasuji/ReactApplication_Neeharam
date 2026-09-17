import { useCart } from "../context/CartContext.jsx";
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

export default OrderConfirmation;