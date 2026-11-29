

import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";



// =========================
// CATEGORY ICONS
// =========================

import necklaceIcon from "./Images/necklace_icon.jpg";
import earringsIcon from "./Images/earing_icon.jpg";
import banglesIcon from "./Images/bangle_icon.jpg";
import bridalIcon from "./Images/bridal_icon.jpg";


// =========================
// PRODUCT IMAGES
// =========================

import necklaceImage from "./Images/necklace.jpg";
import jhumkaImage from "./Images/jumka.jpg";
import banglesImage from "./Images/bangles.jpg";
import pearlNecklaceImage from "./Images/pearl-necklace.jpg";
import goldenJhumkaImage from "./Images/golden-jhumka.jpg";
import stoneBraceletImage from "./Images/stone-bracelet.jpg";
import layeredNecklaceImage from "./Images/layerd-necklace.jpg";
import templeEarringsImage from "./Images/temple-earings.jpg";


// =========================
// PAGES
// =========================

import Products from "./pages/Products";
import Cart from "./pages/Cart.jsx";
import Payment from "./pages/Payment.jsx";
import OrderConfirmation from "./pages/OrderConfirmation.jsx";
import Contact from "./pages/Contact.jsx";
import AdminOrders from "./pages/AdminOrders";


// =========================
// HOME PAGE
// =========================

function Home() {

    const [products, setProducts] = useState([]);


    // =========================
    // GET PRODUCT IMAGE
    // =========================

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


    // =========================
    // LOAD PRODUCTS FROM API
    // =========================

    useEffect(() => {

        fetch("https://localhost:7067/api/Products")

            .then(response => {

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                return response.json();
            })

            .then(data => {

                setProducts(data.products || []);

            })

            .catch(error => {

                console.error(
                    "Error fetching products:",
                    error
                );

            });

    }, []);


    return (

        <div className="app">


            {/* =========================
                NAVBAR
            ========================= */}

            <nav className="navbar">

                <div className="logo">
                    NEEHARAM
                </div>


                <div className="nav-links">

                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/products">
                        Products
                    </Link>

                    <Link to="/#categories">
                        Categories
                    </Link>

                    <Link to="/contact">
                        Contact
                    </Link>

                </div>


                <Link
                    to="/cart"
                    className="cart-button"
                >
                    🛒 Cart
                </Link>

            </nav>


            {/* =========================
                HERO SECTION
            ========================= */}

            <section
                className="hero"
                id="home"
            >

                <div className="hero-content">

                    <p className="welcome">
                        WELCOME TO NEEHARAM
                    </p>


                    <h1>
                        Elegant Jewellery
                        <br />
                        For Every Occasion
                    </h1>


                    <p className="hero-text">

                        Discover beautiful imitation jewellery designed
                        to add a touch of elegance to every look.

                    </p>


                    <Link
                        to="/products"
                        className="shop-button"
                    >
                        Shop Now
                    </Link>

                </div>

            </section>


            {/* =========================
                CATEGORIES
            ========================= */}

            <section
                className="categories"
                id="categories"
            >

                <h2>
                    Shop By Category
                </h2>


                <div className="category-container">


                    {/* =========================
                        NECKLACES
                    ========================= */}

                    <Link
                        to="/products?category=Necklace"
                        className="category-card"
                    >

                        <div className="category-image">

                            <img
                                src={necklaceIcon}
                                alt="Necklaces"
                            />

                        </div>

                        <h3>
                            Necklaces
                        </h3>

                    </Link>


                    {/* =========================
                        EARRINGS
                    ========================= */}

                    <Link
                        to="/products?category=Earrings"
                        className="category-card"
                    >

                        <div className="category-image">

                            <img
                                src={earringsIcon}
                                alt="Earrings"
                            />

                        </div>

                        <h3>
                            Earrings
                        </h3>

                    </Link>


                    {/* =========================
                        BANGLES
                    ========================= */}

                    <Link
                        to="/products?category=Bangles"
                        className="category-card"
                    >

                        <div className="category-image">

                            <img
                                src={banglesIcon}
                                alt="Bangles"
                            />

                        </div>

                        <h3>
                            Bangles
                        </h3>

                    </Link>


                    {/* =========================
                        BRIDAL
                    ========================= */}

                    <Link
                        to="/products?category=Bridal"
                        className="category-card"
                    >

                        <div className="category-image">

                            <img
                                src={bridalIcon}
                                alt="Bridal Jewellery"
                            />

                        </div>

                        <h3>
                            Bridal
                        </h3>

                    </Link>


                </div>

            </section>


            {/* =========================
                FEATURED PRODUCTS
            ========================= */}

            <section
                className="products"
                id="products"
            >

                <p className="section-title">
                    OUR COLLECTION
                </p>


                <h2>
                    Featured Jewellery
                </h2>


                <div className="product-container">


                    {products.map(product => (

                        <div
                            className="product-card"
                            key={product.productId}
                        >


                            {/* PRODUCT IMAGE */}

                            <div className="product-image">

                                <img
                                    src={getProductImage(
                                        product.productId
                                    )}
                                    alt={product.productName}
                                />

                            </div>


                            {/* PRODUCT DETAILS */}

                            <div className="product-info">


                                <p className="category">
                                    {product.category}
                                </p>


                                <h3>
                                    {product.productName}
                                </h3>


                                <p className="description">
                                    {product.description}
                                </p>


                                <div className="product-bottom">


                                    <span className="price">
                                        ₹{product.price}
                                    </span>


                                    <button className="add-button">
                                        Add to Cart
                                    </button>


                                </div>

                            </div>

                        </div>

                    ))}


                </div>

            </section>


            {/* =========================
                FOOTER
            ========================= */}

            <footer>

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


// =========================
// APP ROUTES
// =========================

function App() {

    return (

        <Routes>


            {/* HOME */}

            <Route
                path="/"
                element={<Home />}
            />


            {/* PRODUCTS */}

            <Route
                path="/products"
                element={<Products />}
            />


            {/* CART */}

            <Route
                path="/cart"
                element={<Cart />}
            />


            {/* PAYMENT */}

            <Route
                path="/payment"
                element={<Payment />}
            />


            {/* ORDER CONFIRMATION */}

            <Route
                path="/order-confirmation"
                element={<OrderConfirmation />}
            />


            {/* CONTACT */}

            <Route
                path="/contact"
                element={<Contact />}
            />


            {/* ADMIN ORDERS */}
            <Route
                path="/admin/orders"
                element={<AdminOrders />}
            />

        </Routes>

    );
}


export default App;

