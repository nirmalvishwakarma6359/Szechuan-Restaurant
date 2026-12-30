import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {
    const token = localStorage.getItem("token");
    const [orders, setOrders] = useState([]);
    const [message, setMessage] = useState(token ? "Loading..." : "Please login to see your orders.");

    useEffect(() => {
        if (!token) return;

        axios.get("http://localhost:8080/order", { headers: { Authorization: `Bearer ${token}` }, })
            .then((res) => {
                setOrders([...res.data.orders].reverse());
                setMessage(res.data.orders.length ? "" : "No Orders Yet.");
            })
            .catch((error) => {
                setMessage(error.response?.data?.message || "Server Error!");
            });
    }, [token]);

    return (
        <section className="min-h-screen bg-black px-4 py-10 text-white">
            <div className="mx-auto max-w-lg">
                <Link to="/" className="text-amber-300">← Back to menu</Link>
                <h1 className="my-4 text-3xl font-bold text-amber-300">My Orders</h1>

                {message && <p className="text-center mb-4 rounded-lg bg-white/10 p-4 font-bold">{message}</p>}

                {orders.map((order) => (
                    <div key={order._id} className="mb-4 rounded-lg bg-white/10 p-4">
                        <p className="mb-2 text-sm text-white/60">
                            {new Date(order.createdAt).toLocaleString("en-IN")}
                        </p>

                        {order.items.map((item) => (
                            <div key={item.name} className="flex justify-between gap-3">
                                <span>{item.name}</span>
                                <span>₹{item.price}</span>
                                <span>x{item.quantity}</span>
                                <span>₹{item.price * item.quantity}</span>
                            </div>

                        ))}

                        <p className="mt-2 border-t border-white/20 pt-2 text-right font-bold flex justify-between items-center">
                            <span className="text-green-600">
                                Order Confirmed!
                            </span>
                            <span className="text-red-600">
                                Total: ₹{order.total}
                            </span>
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Orders;