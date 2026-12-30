import { useEffect, useState } from 'react';
import cross from "./svg/cross.svg";
import qr from "./img/payment_qr.jpeg"

const Cart = ({ cart, placeOrder, onClose }) => {
    // Lock background scroll while the cart is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const grandTotal = cart.reduce((sum, item) => sum + item.total, 0);

    const [isPlacing, setIsPlacing] = useState(false);

    const handleOrder = async () => {
        setIsPlacing(true);
        await placeOrder();

        setIsPlacing(false);
    };

    return (
        <section className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4 py-6 backdrop-blur-sm">
            <div className="flex max-h-full w-full max-w-md flex-col gap-4 overflow-y-auto rounded-lg bg-neutral-900/95 p-6 text-center text-white shadow-lg shadow-white/20 sm:p-8">
                <div className="relative w-full border-b border-white/20 pb-2 text-xl sm:text-2xl">
                    <h2 className="font-bold">Your Order</h2>
                    <button type="button" onClick={onClose} className="absolute right-0 top-0 cursor-pointer">
                        <img src={cross} alt="Close" className="h-7 w-10" />
                    </button>
                </div>

                <div className="w-full rounded-lg border p-2 text-sm sm:text-base">
                    <div className="grid grid-cols-4 gap-2 border-b-2 border-white/50 pb-2 font-bold">
                        <h3 className="text-left">Item</h3>
                        <h3>Price</h3>
                        <h3>Qty</h3>
                        <h3>Total</h3>
                    </div>

                    {cart.length === 0 ? (
                        <p className="mt-4">Your cart is empty.</p>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="grid grid-cols-4 items-center gap-2 border-b border-white/20 py-3">
                                <p className="text-left">{item.name}</p>
                                <p>₹{item.price}</p>
                                <p>{item.quantity}</p>
                                <p>₹{item.total}</p>
                            </div>
                        ))
                    )}

                    <h3 className="mt-4 font-bold">Grand Total: ₹{grandTotal}</h3>
                    <div className='flex justify-center items-center p-2'>
                        {
                            cart.length === 0 ? ("") : (<img src={qr} alt="qr" width={100} height={100} />)
                        }
                    </div>
                    <button type="button" onClick={handleOrder} disabled={isPlacing} className="mt-2 cursor-pointer rounded bg-gradient-to-b from-white to-blue-400 px-4 py-2 text-sm font-bold text-black transition-all hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50">
                        {isPlacing ? "Placing..." : "Place Order"}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Cart;