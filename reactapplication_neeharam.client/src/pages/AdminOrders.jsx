

import { useEffect, useState } from "react";
import "./AdminOrders.css";

function AdminOrders() {

    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {

        fetch("https://localhost:7067/api/Orders")

            .then((response) => {

                if (!response.ok) {
                    throw new Error("Failed to load orders");
                }

                return response.json();

            })

            .then((data) => {

                setOrders(data);
                setLoading(false);

            })

            .catch((error) => {

                console.error(error);
                setError("Unable to load orders.");
                setLoading(false);

            });

    }, []);


    const formatDate = (date) => {

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

    };


    const updateOrderStatus = async () => {

        try {

            const response = await fetch(
                `https://localhost:7067/api/Orders/${selectedOrder.orderId}/status`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(selectedOrder.orderStatus)
                }
            );

            if (!response.ok) {
                throw new Error("Failed to update order status");
            }

            const data = await response.json();

            setOrders((currentOrders) =>
                currentOrders.map((order) =>
                    order.orderId === data.orderId
                        ? {
                            ...order,
                            orderStatus: data.status
                        }
                        : order
                )
            );

            setSelectedOrder((current) => ({
                ...current,
                orderStatus: data.status
            }));

            alert("Order status updated successfully.");

        } catch (error) {

            console.error(error);
            alert("Unable to update order status.");

        }

    };


    if (loading) {

        return (
            <div className="admin-orders-page">

                <div className="admin-loading">
                    Loading orders...
                </div>

            </div>
        );

    }


    if (error) {

        return (
            <div className="admin-orders-page">

                <div className="admin-error">
                    {error}
                </div>

            </div>
        );

    }


    return (

        <div className="admin-orders-page">

            {/* HEADER */}

            <div className="admin-header">

                <div>

                    <p className="admin-subtitle">
                        NEEHARAM ADMIN PANEL
                    </p>

                    <h1>
                        Order Management
                    </h1>

                    <p className="admin-description">
                        Manage customer orders and track order status.
                    </p>

                </div>


                <div className="order-count">

                    <span>
                        Total Orders
                    </span>

                    <strong>
                        {orders.length}
                    </strong>

                </div>

            </div>


            {/* ORDER TABLE */}

            <div className="orders-card">

                <div className="table-header">

                    <h2>
                        Recent Orders
                    </h2>

                    <span>
                        {orders.length} orders
                    </span>

                </div>


                {orders.length === 0 ? (

                    <div className="no-orders">

                        <div className="no-orders-icon">
                            🛍️
                        </div>

                        <h3>
                            No Orders Yet
                        </h3>

                        <p>
                            Customer orders will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="orders-table-wrapper">

                        <table className="orders-table">

                            <thead>

                                <tr>

                                    <th>Order</th>

                                    <th>Customer</th>

                                    <th>Contact</th>

                                    <th>Total</th>

                                    <th>Payment</th>

                                    <th>Date</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {orders.map((order) => (

                                    <tr key={order.orderId}>

                                        <td>

                                            <span className="order-number">
                                                #{order.orderId}
                                            </span>

                                        </td>


                                        <td>

                                            <div className="customer-cell">

                                                <div className="customer-avatar">
                                                    {order.customerName
                                                        ?.charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div>

                                                    <strong>
                                                        {order.customerName}
                                                    </strong>

                                                    <small>
                                                        {order.city}
                                                    </small>

                                                </div>

                                            </div>

                                        </td>


                                        <td>

                                            <div className="contact-cell">

                                                <span>
                                                    {order.customerEmail}
                                                </span>

                                                <small>
                                                    {order.customerPhone}
                                                </small>

                                            </div>

                                        </td>


                                        <td>

                                            <strong className="order-total">
                                                ₹
                                                {Number(
                                                    order.totalAmount
                                                ).toLocaleString("en-IN")}
                                            </strong>

                                        </td>


                                        <td>

                                            <span className="payment-badge">
                                                {order.paymentMethod?.toUpperCase()}
                                            </span>

                                        </td>


                                        <td>

                                            <span className="order-date">
                                                {formatDate(order.orderDate)}
                                            </span>

                                        </td>


                                        <td>

                                            <span
                                                className={`status-badge ${order.orderStatus
                                                    ?.toLowerCase()
                                                    .replace(/\s+/g, "-")}`}
                                            >
                                                {order.orderStatus}
                                            </span>

                                        </td>


                                        <td>

                                            <button
                                                className="view-order-button"
                                                onClick={() =>
                                                    setSelectedOrder(order)
                                                }
                                            >
                                                View
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>


            {/* ================================
                ORDER DETAILS MODAL
            ================================= */}

            {selectedOrder && (

                <div
                    className="order-modal-overlay"
                    onClick={() => setSelectedOrder(null)}
                >

                    <div
                        className="order-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* MODAL HEADER */}

                        <div className="order-modal-header">

                            <div>

                                <p className="modal-subtitle">
                                    ORDER DETAILS
                                </p>

                                <h2>
                                    Order #{selectedOrder.orderId}
                                </h2>

                            </div>


                            <button
                                className="close-modal-button"
                                onClick={() => setSelectedOrder(null)}
                            >
                                ×
                            </button>

                        </div>


                        {/* CUSTOMER INFORMATION */}

                        <div className="modal-section">

                            <h3>
                                Customer Information
                            </h3>


                            <div className="customer-details-grid">

                                <div>

                                    <span>
                                        Name
                                    </span>

                                    <strong>
                                        {selectedOrder.customerName}
                                    </strong>

                                </div>


                                <div>

                                    <span>
                                        Email
                                    </span>

                                    <strong>
                                        {selectedOrder.customerEmail}
                                    </strong>

                                </div>


                                <div>

                                    <span>
                                        Phone
                                    </span>

                                    <strong>
                                        {selectedOrder.customerPhone}
                                    </strong>

                                </div>


                                <div>

                                    <span>
                                        City
                                    </span>

                                    <strong>
                                        {selectedOrder.city}
                                    </strong>

                                </div>


                                <div className="address-field">

                                    <span>
                                        Delivery Address
                                    </span>

                                    <strong>
                                        {selectedOrder.address}
                                    </strong>

                                </div>


                                <div>

                                    <span>
                                        Pincode
                                    </span>

                                    <strong>
                                        {selectedOrder.pincode}
                                    </strong>

                                </div>

                            </div>

                        </div>


                        {/* ORDER INFORMATION */}

                        <div className="modal-section">

                            <h3>
                                Order Information
                            </h3>


                            <div className="order-info-row">

                                <div>

                                    <span>
                                        Payment Method
                                    </span>

                                    <strong>
                                        {selectedOrder.paymentMethod?.toUpperCase()}
                                    </strong>

                                </div>


                                <div>

                                    <span>
                                        Order Date
                                    </span>

                                    <strong>
                                        {formatDate(
                                            selectedOrder.orderDate
                                        )}
                                    </strong>

                                </div>


                               {/*  <div>

                                    <span>
                                        Status
                                    </span>

                                    <span
                                        className={`status-badge ${selectedOrder.orderStatus
                                            ?.toLowerCase()
                                            .replace(/\s+/g, "-")}`}
                                    >
                                        {selectedOrder.orderStatus}
                                    </span>

                                </div> */}
{/*                                 <div className="status-control">

                                    <span>
                                        Status
                                    </span>

                                    <select
                                        value={selectedOrder.orderStatus}
                                        onChange={(e) =>
                                            setSelectedOrder({
                                                ...selectedOrder,
                                                orderStatus: e.target.value
                                            })
                                        }
                                    >
                                        <option value="Placed">
                                            Placed
                                        </option>

                                        <option value="Confirmed">
                                            Confirmed
                                        </option>

                                        <option value="Shipped">
                                            Shipped
                                        </option>

                                        <option value="Delivered">
                                            Delivered
                                        </option>

                                        <option value="Cancelled">
                                            Cancelled
                                        </option>

                                    </select>

                                </div>



                            </div>

                        </div> */}
                                <div className="status-control">

                                    <span>
                                        Status
                                    </span>

                                    <select
                                        value={selectedOrder.orderStatus}
                                        onChange={(e) =>
                                            setSelectedOrder({
                                                ...selectedOrder,
                                                orderStatus: e.target.value
                                            })
                                        }
                                    >
                                        <option value="Placed">Placed</option>
                                        <option value="Confirmed">Confirmed</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>

                                    <button
                                        className="save-status-button"
                                        onClick={updateOrderStatus}
                                    >
                                        Save Status
                                    </button>

                                </div>
                            </div>
                         </div>

                        {/* ORDER ITEMS */}

                        <div className="modal-section">

                            <h3>
                                Ordered Products
                            </h3>


                            <div className="order-items">

                                {selectedOrder.orderItems?.map(
                                    (item) => (

                                        <div
                                            className="order-item-row"
                                            key={item.orderItemId}
                                        >

                                            <div className="order-item-info">

                                                <strong>
                                                    {item.productName}
                                                </strong>

                                                <span>
                                                    ₹
                                                    {Number(
                                                        item.price
                                                    ).toLocaleString("en-IN")}
                                                    {" × "}
                                                    {item.quantity}
                                                </span>

                                            </div>


                                            <strong className="item-subtotal">

                                                ₹
                                                {Number(
                                                    item.subTotal
                                                ).toLocaleString("en-IN")}

                                            </strong>

                                        </div>

                                    )
                                )}

                            </div>

                        </div>


                        {/* TOTAL */}

                        <div className="modal-total">

                            <span>
                                Total Amount
                            </span>

                            <strong>
                                ₹
                                {Number(
                                    selectedOrder.totalAmount
                                ).toLocaleString("en-IN")}
                            </strong>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}


export default AdminOrders;