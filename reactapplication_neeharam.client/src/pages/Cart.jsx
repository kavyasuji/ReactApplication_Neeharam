


import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {

    const {
        cartItems,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart
    } = useCart();

    const navigate = useNavigate();

    const cartTotal = cartItems.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    );

    return (
        <div className="cart-page">

            <div className="cart-container">

                <h1>Shopping Cart</h1>

                {cartItems.length === 0 ? (

                    <div className="empty-cart-page">
                        <h2>Your cart is empty</h2>

                        <p>
                            Add some beautiful jewellery to your cart.
                        </p>

                        <button
                            className="continue-shopping"
                            onClick={() => navigate("/products")}
                        >
                            Continue Shopping
                        </button>
                    </div>

                ) : (

                    <>
                        <div className="cart-items">

                            {cartItems.map((item) => (

                                <div
                                    className="cart-page-item"
                                    key={item.productId}
                                >

                                    <div className="cart-page-item-info">

                                        <h2>
                                            {item.productName}
                                        </h2>

                                        <p className="cart-page-price">
                                            ₹{item.price}
                                        </p>

                                        <div className="quantity-section">

                                            <span className="quantity-label">
                                                Quantity:
                                            </span>

                                            <button
                                                type="button"
                                                className="quantity-button"
                                                onClick={() =>
                                                    decreaseQuantity(
                                                        item.productId
                                                    )
                                                }
                                            >
                                                −
                                            </button>

                                            <span className="quantity-number">
                                                {item.quantity}
                                            </span>

                                            <button
                                                type="button"
                                                className="quantity-button"
                                                onClick={() =>
                                                    increaseQuantity(
                                                        item.productId
                                                    )
                                                }
                                            >
                                                +
                                            </button>

                                        </div>

                                        <button
                                            type="button"
                                            className="remove-button"
                                            onClick={() =>
                                                removeFromCart(
                                                    item.productId
                                                )
                                            }
                                        >
                                            Remove Item
                                        </button>

                                    </div>

                                    <div className="cart-item-total">
                                        ₹{Number(item.price) * item.quantity}
                                    </div>

                                </div>

                            ))}

                        </div>

                        <div className="cart-summary">

                            <div className="summary-row">
                                <span>Total</span>

                                <strong>
                                    ₹{cartTotal}
                                </strong>
                            </div>

                       {/*      <button
                                type="button"
                                className="proceed-button"
                                onClick={() => navigate("/payment")}
                            >
                                Proceed to Payment
                            </button> */}
                                <button
                                    type="button"
                                    className="proceed-button"
                                    onClick={() => {
                                        console.log("Proceed button clicked");
                                        navigate("/payment");
                                    }}
                                >
                                    Proceed to Payment
                                </button>

                        </div>
                    </>
                )}

            </div>

        </div>
    );
}

export default Cart;

