/*


import { useEffect, useState } from "react";
import "./Products.css";

import { useCart } from "../context/CartContext.jsx";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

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

    // =========================
    // CATEGORY URL
    // =========================

    const [searchParams, setSearchParams] = useSearchParams();

    const selectedCategory =
        searchParams.get("category") || "";


    // =========================
    // STATE
    // =========================

    const [products, setProducts] = useState([]);

    const [isCartOpen, setIsCartOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const pageSize = 8;


    // =========================
    // CART
    // =========================

    const {
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart
    } = useCart();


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

        fetch(
            `https://localhost:7067/api/Products?pageNumber=${currentPage}&pageSize=${pageSize}`
        )

            .then(response => {

    if (!response.ok) {
        throw new Error(
            "Failed to fetch products"
        );
    }

    return response.json();

})

    .then(data => {

        setProducts(data.products || []);

        setTotalPages(
            data.totalPages || 1
        );

    })

    .catch(error => {

        console.error(
            "Error fetching products:",
            error
        );

        setProducts([]);

    });

    }, [currentPage]);


// =========================
// FILTER PRODUCTS
// =========================

const filteredProducts = selectedCategory
    ? products.filter(
        product =>
            product.category?.toLowerCase() ===
            selectedCategory.toLowerCase()
    )
    : products;


// =========================
// CATEGORY CHANGE
// =========================

const handleCategoryChange = (e) => {

    const category = e.target.value;

    setCurrentPage(1);

    if (category) {

        setSearchParams({
            category: category
        });

    } else {

        setSearchParams({});

    }

};


// =========================
// CART QUANTITY
// =========================

const cartQuantity = cartItems.reduce(
    (total, item) =>
        total + item.quantity,
    0
);


// =========================
// CART TOTAL
// =========================

const cartTotal = cartItems.reduce(
    (total, item) =>
        total +
        Number(item.price) *
        item.quantity,
    0
);


return (

    <div className="products-page">


        {*//* =========================
                NAVBAR
            ========================= *//*}

        <nav className="products-navbar">

            <div className="products-logo">
                NEEHARAM
            </div>


            <div className="products-nav-links">

                <Link to="/">
                    Home
                </Link>

                <Link to="/products">
                    Products
                </Link>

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
                onClick={() =>
                    setIsCartOpen(true)
                }
            >
                🛒 Cart ({cartQuantity})
            </button>

        </nav>


        {*//* =========================
                PAGE HEADER
            ========================= *//*}

        <section className="products-header">

            <p>
                OUR COLLECTION
            </p>

            <h1>

                {selectedCategory
                    ? `${selectedCategory}s`
                    : "All Jewellery"}

            </h1>

            <span>
                Discover elegant pieces designed
                for every occasion.
            </span>

        </section>


        {*//* =========================
                CATEGORY FILTER
            ========================= *//*}

        <div className="category-filter">

            <label htmlFor="category">
                Shop By Category
            </label>


            <select
                id="category"
                value={selectedCategory}
                onChange={handleCategoryChange}
            >

                <option value="">
                    All Jewellery
                </option>

                <option value="Necklace">
                    Necklaces
                </option>

                <option value="Earrings">
                    Earrings
                </option>

                <option value="Bangles">
                    Bangles
                </option>

                <option value="Bridal">
                    Bridal
                </option>

            </select>

        </div>


        {*//* =========================
                PRODUCTS
            ========================= *//*}

        <section className="all-products">

            <div className="all-products-container">


                {filteredProducts.length === 0 ? (

                    <div className="no-products">

                        <h2>
                            No products found
                        </h2>

                        <p>
                            There are no products available
                            in this category.
                        </p>

                    </div>

                ) : (

                    filteredProducts.map(product => (

                        <div
                            className="all-product-card"
                            key={product.productId}
                        >


                            {*//* PRODUCT IMAGE *//*}

                            <div className="all-product-image">

                                <img
                                    src={getProductImage(
                                        product.productId
                                    )}
                                    alt={product.productName}
                                />

                            </div>


                            {*//* PRODUCT INFORMATION *//*}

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

                    ))

                )}

            </div>


            {*//* =========================
                    PAGINATION
                ========================= *//*}

            {totalPages > 1 && (

                <div className="products-pagination">

                    <button
                        type="button"
                        disabled={
                            currentPage === 1
                        }
                        onClick={() =>
                            setCurrentPage(
                                currentPage - 1
                            )
                        }
                    >
                        Previous
                    </button>


                    {Array.from(
                        {
                            length: totalPages
                        },
                        (_, index) =>
                            index + 1
                    ).map(page => (

                        <button
                            key={page}
                            type="button"
                            className={
                                currentPage === page
                                    ? "pagination-active"
                                    : ""
                            }
                            onClick={() =>
                                setCurrentPage(page)
                            }
                        >
                            {page}
                        </button>

                    ))}


                    <button
                        type="button"
                        disabled={
                            currentPage === totalPages
                        }
                        onClick={() =>
                            setCurrentPage(
                                currentPage + 1
                            )
                        }
                    >
                        Next
                    </button>

                </div>

            )}

        </section>


        {*//* =========================
                CART OVERLAY
            ========================= *//*}

        {isCartOpen && (

            <div
                className="cart-overlay"
                onClick={() =>
                    setIsCartOpen(false)
                }
            >
            </div>

        )}


        {*//* =========================
                CART SIDEBAR
            ========================= *//*}

        <div
            className={`cart-sidebar ${isCartOpen
                    ? "cart-sidebar-open"
                    : ""
                }`}
        >


            {*//* CART HEADER *//*}

            <div className="cart-sidebar-header">

                <h2>
                    Your Cart
                </h2>


                <button
                    type="button"
                    className="cart-close"
                    onClick={() =>
                        setIsCartOpen(false)
                    }
                >
                    ×
                </button>

            </div>


            {*//* CART CONTENT *//*}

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
                            Add some beautiful jewellery
                            to your cart.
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
                                    src={getProductImage(
                                        item.productId
                                    )}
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


                                {*//* QUANTITY CONTROLS *//*}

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


                                {*//* REMOVE *//*}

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


            {*//* CART FOOTER *//*}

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
                        onClick={() =>
                            navigate("/payment")
                        }
                    >
                        Proceed to Checkout
                    </button>

                </div>

            )}

        </div>


        {*//* =========================
                FOOTER
            ========================= *//*}

        <footer className="products-footer">

            <h2>
                NEEHARAM
            </h2>

            <p>
                Elegant imitation jewellery
                for every occasion.
            </p>

            <p>
                © 2026 NEEHARAM.
                All rights reserved.
            </p>

        </footer>


    </div>

);
}


export default Products;

*/

import { useEffect, useState } from "react";
import "./Products.css";

import { useCart } from "../context/CartContext.jsx";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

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

    // =========================
    // CATEGORY URL
    // =========================

    const [searchParams, setSearchParams] = useSearchParams();

    const selectedCategory =
        searchParams.get("category") || "";


    // =========================
    // STATE
    // =========================

    const [products, setProducts] = useState([]);

    const [isCartOpen, setIsCartOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const pageSize = 8;


    // =========================
    // CART
    // =========================

    const {
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart
    } = useCart();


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

        fetch(
            `https://localhost:7067/api/Products?pageNumber=${currentPage}&pageSize=${pageSize}`
        )
            .then(response => {

    if (!response.ok) {
        throw new Error(
            "Failed to fetch products"
        );
    }

    return response.json();
})

    .then(data => {

        setProducts(data.products || []);

        setTotalPages(
            data.totalPages || 1
        );
    })

    .catch(error => {

        console.error(
            "Error fetching products:",
            error
        );

        setProducts([]);
    });

    }, [currentPage]);


// =========================
// FILTER PRODUCTS
// =========================

const filteredProducts = selectedCategory
    ? products.filter(
        product =>
            product.category?.toLowerCase() ===
            selectedCategory.toLowerCase()
    )
    : products;


// =========================
// CATEGORY CHANGE
// =========================

const handleCategoryChange = (e) => {

    const category = e.target.value;

    setCurrentPage(1);

    if (category) {

        setSearchParams({
            category: category
        });

    } else {

        setSearchParams({});
    }
};


// =========================
// CART QUANTITY
// =========================

const cartQuantity = cartItems.reduce(
    (total, item) =>
        total + item.quantity,
    0
);


// =========================
// CART TOTAL
// =========================

const cartTotal = cartItems.reduce(
    (total, item) =>
        total +
        Number(item.price) *
        item.quantity,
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

                <Link to="/">
                    Home
                </Link>

                <Link to="/products">
                    Products
                </Link>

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
                onClick={() =>
                    setIsCartOpen(true)
                }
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

                {selectedCategory
                    ? `${selectedCategory}s`
                    : "All Jewellery"}

            </h1>

            <span>
                Discover elegant pieces designed
                for every occasion.
            </span>

        </section>


        {/* =========================
                    CATEGORY FILTER
                ========================= */}

        <div className="category-filter">

            <label htmlFor="category">
                Shop By Category
            </label>


            <select
                id="category"
                value={selectedCategory}
                onChange={handleCategoryChange}
            >

                <option value="">
                    All Jewellery
                </option>

                <option value="Necklace">
                    Necklaces
                </option>

                <option value="Earrings">
                    Earrings
                </option>

                <option value="Bangles">
                    Bangles
                </option>

                <option value="Bridal">
                    Bridal
                </option>

            </select>

        </div>


        {/* =========================
                    PRODUCTS
                ========================= */}

        <section className="all-products">

            <div className="all-products-container">


                {filteredProducts.length === 0 ? (

                    <div className="no-products">

                        <h2>
                            No products found
                        </h2>

                        <p>
                            There are no products available
                            in this category.
                        </p>

                    </div>

                ) : (

                    filteredProducts.map(product => {

                        const isOutOfStock =
                            product.stockQuantity <= 0;

                        return (

                            <div
                                className="all-product-card"
                                key={product.productId}
                            >


                                {/* PRODUCT IMAGE */}

                                <div className="all-product-image">

                                    <img
                                        src={getProductImage(
                                            product.productId
                                        )}
                                        alt={product.productName}
                                    />

                                </div>


                                {/* PRODUCT INFORMATION */}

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
                                            disabled={isOutOfStock}
                                            onClick={() => {

                                                addToCart(product);

                                                setIsCartOpen(true);

                                            }}
                                        >
                                            {isOutOfStock
                                                ? "Out of Stock"
                                                : "Add to Cart"}
                                        </button>

                                    </div>


                                    {/* STOCK INFORMATION */}

                                    <div className="product-stock">

                                        {isOutOfStock ? (

                                            <span>
                                                Out of Stock
                                            </span>

                                        ) : (

                                            <span>
                                                {product.stockQuantity} available
                                            </span>

                                        )}

                                    </div>

                                </div>

                            </div>

                        );
                    })

                )}

            </div>


            {/* =========================
                        PAGINATION
                    ========================= */}

            {totalPages > 1 && (

                <div className="products-pagination">

                    <button
                        type="button"
                        disabled={
                            currentPage === 1
                        }
                        onClick={() =>
                            setCurrentPage(
                                currentPage - 1
                            )
                        }
                    >
                        Previous
                    </button>


                    {Array.from(
                        {
                            length: totalPages
                        },
                        (_, index) =>
                            index + 1
                    ).map(page => (

                        <button
                            key={page}
                            type="button"
                            className={
                                currentPage === page
                                    ? "pagination-active"
                                    : ""
                            }
                            onClick={() =>
                                setCurrentPage(page)
                            }
                        >
                            {page}
                        </button>

                    ))}


                    <button
                        type="button"
                        disabled={
                            currentPage === totalPages
                        }
                        onClick={() =>
                            setCurrentPage(
                                currentPage + 1
                            )
                        }
                    >
                        Next
                    </button>

                </div>

            )}

        </section>


        {/* =========================
                    CART OVERLAY
                ========================= */}

        {isCartOpen && (

            <div
                className="cart-overlay"
                onClick={() =>
                    setIsCartOpen(false)
                }
            >
            </div>

        )}


        {/* =========================
                    CART SIDEBAR
                ========================= */}

        <div
            className={`cart-sidebar ${isCartOpen
                ? "cart-sidebar-open"
                : ""
                }`}
        >


            {/* CART HEADER */}

            <div className="cart-sidebar-header">

                <h2>
                    Your Cart
                </h2>


                <button
                    type="button"
                    className="cart-close"
                    onClick={() =>
                        setIsCartOpen(false)
                    }
                >
                    ×
                </button>

            </div>


            {/* CART CONTENT */}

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
                            Add some beautiful jewellery
                            to your cart.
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
                                    src={getProductImage(
                                        item.productId
                                    )}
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


                                {/* QUANTITY CONTROLS */}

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
                                        disabled={
                                            item.quantity >=
                                            item.stockQuantity
                                        }
                                        onClick={() =>
                                            increaseQuantity(
                                                item.productId
                                            )
                                        }
                                    >
                                        +
                                    </button>

                                </div>


                                {/* REMOVE */}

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


            {/* CART FOOTER */}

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
                        onClick={() =>
                            navigate("/payment")
                        }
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
                Elegant imitation jewellery
                for every occasion.
            </p>

            <p>
                © 2026 NEEHARAM.
                All rights reserved.
            </p>

        </footer>


    </div>
);
}


export default Products;

