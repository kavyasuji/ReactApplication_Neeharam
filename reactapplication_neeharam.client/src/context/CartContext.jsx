
/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function useCart() {
    return useContext(CartContext);
}

export function CartProvider({ children }) {

    const [cartItems, setCartItems] = useState([]);

    // ADD TO CART
    const addToCart = (product) => {

        // Check if product is out of stock
        if (product.stockQuantity <= 0) {
            alert("This product is out of stock.");
            return;
        }

        setCartItems((currentItems) => {

            const existingItem = currentItems.find(
                (item) => item.productId === product.productId
            );

            // Product already exists in cart
            if (existingItem) {

                // Do not allow quantity above available stock
                if (existingItem.quantity >= product.stockQuantity) {
                    alert("You cannot add more than the available stock.");
                    return currentItems;
                }

                return currentItems.map((item) =>
                    item.productId === product.productId
                        ? {
                            ...item,
                            quantity: item.quantity + 1
                        }
                        : item
                );
            }

            // Add new product
            return [
                ...currentItems,
                {
                    ...product,
                    quantity: 1
                }
            ];
        });
    };

    // INCREASE QUANTITY
    const increaseQuantity = (productId) => {

        setCartItems((currentItems) =>
            currentItems.map((item) => {

                if (item.productId !== productId) {
                    return item;
                }

                // Do not exceed available stock
                if (item.quantity >= item.stockQuantity) {
                    alert("You cannot add more than the available stock.");
                    return item;
                }

                return {
                    ...item,
                    quantity: item.quantity + 1
                };
            })
        );
    };

    // DECREASE QUANTITY
    const decreaseQuantity = (productId) => {

        setCartItems((currentItems) =>
            currentItems
                .map((item) =>
                    item.productId === productId
                        ? {
                            ...item,
                            quantity: item.quantity - 1
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // REMOVE ITEM
    const removeFromCart = (productId) => {

        setCartItems((currentItems) =>
            currentItems.filter(
                (item) => item.productId !== productId
            )
        );
    };

    // CLEAR CART
    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

