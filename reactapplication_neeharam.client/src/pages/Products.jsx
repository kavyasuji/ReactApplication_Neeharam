import { useEffect, useState } from "react";
import "./Products.css";

import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";

// Product Images
import necklaceImage from "../Images/necklace.jpg";
import jhumkaImage from "../Images/jumka.jpg";
import banglesImage from "../Images/bangles.jpg";
import pearlNecklaceImage from "../Images/pearl-necklace.jpg";
import goldenJhumkaImage from "../Images/golden-jhumka.jpg";
import stoneBraceletImage from "../Images/stone-bracelet.jpg";
import layeredNecklaceImage from "../Images/layerd-necklace.jpg";
import templeEarringsImage from "../Images/temple-earings.jpg";


function Products() {

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const {
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart
    } = useCart();


    // Get image based on Product ID
    const getProductImage = (productId) => {

        switch (productId) {

            case 1:
                return necklaceImage;

            case 2:
                return jhumkaImage;

            case 3:
                return banglesImage;

            case 4:
                return pearlNecklaceImage;

            case 5:
                return goldenJhumkaImage;

            case 6:
                return stoneBraceletImage;

            case 7:
                return layeredNecklaceImage;

            case 8:
                return templeEarringsImage;

            default:
                return necklaceImage;
        }
    };


    // Load products from API
    useEffect(() => {

        fetch("https://localhost:7067/api/Products")

            .then(response => {

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                return response.json();

            })

            .then(data => {

                setProducts(data);

            })

            .catch(error => {

                console.error("Error fetching products:", error);

            });

    }, []);


    // Total quantity in cart
    const cartQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );


    // Cart total
    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );


    return (

        <div className="products-page">


            {/* =========================
                NAVBAR
            ========================= */}

            <nav className="products-navbar">

                <div className="products-logo">
                    NEEHARAM
                </div>


                <div className="products-nav-links">

                    <a href="/">
                        Home
                    </a>

                    <a href="/products">
                        Products
                    </a>

                    <a href="/#categories">
                        Categories
                    </a>

                    <a href="/#contact">
                        Contact
                    </a>

                </div>


                <button
                    type="button"
                    className="products-cart"
                    onClick={() => setIsCartOpen(true)}
                >
                    🛒 Cart ({cartQuantity})
                </button>

            </nav>


            {/* =========================
                PAGE HEADER
            ========================= */}

            <section className="products-header">

                <p>
                    OUR COLLECTION
                </p>

                <h1>
                    All Jewellery
                </h1>

                <span>
                    Discover elegant pieces designed for every occasion.
                </span>

            </section>


            {/* =========================
                PRODUCTS
            ========================= */}

            <section className="all-products">

                <div className="all-products-container">

                    {products.map(product => (

                        <div
                            className="all-product-card"
                            key={product.productId}
                        >

                            <div className="all-product-image">

                                <img
                                    src={getProductImage(product.productId)}
                                    alt={product.productName}
                                />

                            </div>


                            <div className="all-product-info">

                                <p className="all-product-category">
                                    {product.category}
                                </p>

                                <h2>
                                    {product.productName}
                                </h2>

                                <p className="all-product-description">
                                    {product.description}
                                </p>


                                <div className="all-product-bottom">

                                    <span className="all-product-price">
                                        ₹{product.price}
                                    </span>


                                    <button
                                        type="button"
                                        className="all-add-button"
                                        onClick={() => {
                                            addToCart(product);
                                            setIsCartOpen(true);
                                        }}
                                    >
                                        Add to Cart
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* =========================
                CART OVERLAY
            ========================= */}

            {isCartOpen && (

                <div
                    className="cart-overlay"
                    onClick={() => setIsCartOpen(false)}
                >
                </div>

            )}


            {/* =========================
                CART SIDEBAR
            ========================= */}

            <div
                className={`cart-sidebar ${isCartOpen ? "cart-sidebar-open" : ""
                    }`}
            >

                {/* Cart Header */}

                <div className="cart-sidebar-header">

                    <h2>
                        Your Cart
                    </h2>


                    <button
                        type="button"
                        className="cart-close"
                        onClick={() => setIsCartOpen(false)}
                    >
                        ×
                    </button>

                </div>


                {/* Cart Content */}

                <div className="cart-sidebar-content">

                    {cartItems.length === 0 ? (

                        <div className="empty-cart">

                            <div className="empty-cart-icon">
                                🛒
                            </div>

                            <h3>
                                Your cart is empty
                            </h3>

                            <p>
                                Add some beautiful jewellery to your cart.
                            </p>

                        </div>

                    ) : (

                        cartItems.map(item => (

                            <div
                                className="cart-item"
                                key={item.productId}
                            >

                                <div className="cart-item-image">

                                    <img
                                        src={getProductImage(item.productId)}
                                        alt={item.productName}
                                    />

                                </div>


                                <div className="cart-item-details">

                                    <h3>
                                        {item.productName}
                                    </h3>

                                    <p>
                                        ₹{item.price}
                                    </p>


                                    {/* Quantity Controls */}

                                    <div className="sidebar-quantity">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                decreaseQuantity(
                                                    item.productId
                                                )
                                            }
                                        >
                                            −
                                        </button>


                                        <span>
                                            {item.quantity}
                                        </span>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                increaseQuantity(
                                                    item.productId
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>


                                    {/* Remove */}

                                    <button
                                        type="button"
                                        className="sidebar-remove"
                                        onClick={() =>
                                            removeFromCart(
                                                item.productId
                                            )
                                        }
                                    >
                                        Remove Item
                                    </button>

                                </div>

                            </div>

                        ))

                    )}

                </div>


                {/* Cart Footer */}

                {cartItems.length > 0 && (

                    <div className="cart-sidebar-footer">

                        <div className="cart-total">

                            <span>
                                Total
                            </span>

                            <strong>
                                ₹{cartTotal}
                            </strong>

                        </div>


                        <button
                            type="button"
                            className="checkout-button"
                            onClick={() => navigate("/payment")}
                        >
                            Proceed to Checkout
                        </button>

                    </div>

                )}

            </div>


            {/* =========================
                FOOTER
            ========================= */}

            <footer className="products-footer">

                <h2>
                    NEEHARAM
                </h2>

                <p>
                    Elegant imitation jewellery for every occasion.
                </p>

                <p>
                    © 2026 NEEHARAM. All rights reserved.
                </p>

            </footer>

        </div>

    );
}


export default Products;