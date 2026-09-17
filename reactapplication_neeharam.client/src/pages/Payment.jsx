
import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Payment.css";

function Payment() {

    const { cartItems } = useCart();

    const navigate = useNavigate();

    const [paymentMethod, setPaymentMethod] = useState("cod");

    const [customer, setCustomer] = useState({
        name: "",
        phone: "",
        address: "",
        city: "",
        pincode: ""
    });

    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );

    const handleChange = (event) => {

        const { name, value } = event.target;

        setCustomer({
            ...customer,
            [name]: value
        });
    };

    const handlePlaceOrder = (event) => {

        event.preventDefault();

        if (cartItems.length === 0) {
            alert("Your cart is empty.");
            navigate("/products");
            return;
        }

        if (
            !customer.name ||
            !customer.phone ||
            !customer.address ||
            !customer.city ||
            !customer.pincode
        ) {
            alert("Please fill in all delivery details.");
            return;
        }

        navigate("/order-confirmation");
    };

    return (
        <div className="payment-page">

            <div className="payment-container">

                <div className="payment-header">

                    <h1>
                        Checkout
                    </h1>

                    <p>
                        Complete your order with NEEHARAM
                    </p>

                </div>


                <div className="payment-content">


                    {/* DELIVERY DETAILS */}

                    <div className="delivery-section">

                        <h2>
                            Delivery Details
                        </h2>

                        <form onSubmit={handlePlaceOrder}>

                            <div className="form-group">

                                <label>
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={customer.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={customer.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Address
                                </label>

                                <textarea
                                    name="address"
                                    value={customer.address}
                                    onChange={handleChange}
                                    placeholder="Enter your delivery address"
                                    rows="4"
                                />

                            </div>


                            <div className="form-row">

                                <div className="form-group">

                                    <label>
                                        City
                                    </label>

                                    <input
                                        type="text"
                                        name="city"
                                        value={customer.city}
                                        onChange={handleChange}
                                        placeholder="City"
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        PIN Code
                                    </label>

                                    <input
                                        type="text"
                                        name="pincode"
                                        value={customer.pincode}
                                        onChange={handleChange}
                                        placeholder="PIN Code"
                                    />

                                </div>

                            </div>


                            {/* PAYMENT METHOD */}

                            <div className="payment-method-section">

                                <h2>
                                    Payment Method
                                </h2>


                                <label className="payment-option">

                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="cod"
                                        checked={
                                            paymentMethod === "cod"
                                        }
                                        onChange={(event) =>
                                            setPaymentMethod(
                                                event.target.value
                                            )
                                        }
                                    />

                                    <span>
                                        Cash on Delivery
                                    </span>

                                </label>


                                <label className="payment-option">

                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="upi"
                                        checked={
                                            paymentMethod === "upi"
                                        }
                                        onChange={(event) =>
                                            setPaymentMethod(
                                                event.target.value
                                            )
                                        }
                                    />

                                    <span>
                                        UPI / GPay
                                    </span>

                                </label>

                            </div>


                            <button
                                type="submit"
                                className="place-order-button"
                            >
                                Place Order
                            </button>

                        </form>

                    </div>


                    {/* ORDER SUMMARY */}

                    <div className="order-summary">

                        <h2>
                            Order Summary
                        </h2>

                        {cartItems.map((item) => (

                            <div
                                className="summary-item"
                                key={item.productId}
                            >

                                <div>

                                    <strong>
                                        {item.productName}
                                    </strong>

                                    <span>
                                        Qty: {item.quantity}
                                    </span>

                                </div>

                                <strong>
                                    ₹
                                    {Number(item.price) *
                                        item.quantity}
                                </strong>

                            </div>

                        ))}


                        <div className="summary-total">

                            <span>
                                Total
                            </span>

                            <strong>
                                ₹{cartTotal}
                            </strong>

                        </div>

                    </div>

                </div>


                <button
                    type="button"
                    className="back-to-cart"
                    onClick={() => navigate("/cart")}
                >
                    ← Back to Cart
                </button>

            </div>

        </div>
    );
}

export default Payment;

