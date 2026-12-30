import { useState } from 'react'
import { Bounce, toast, ToastContainer } from 'react-toastify';
import axios from "axios"
import { useNavigate } from 'react-router-dom';

const BookingTable = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    // User Booking Details
    const [booking, setBooking] = useState({
        name: "",
        number: "",
        date: "",
        time: "",
        guests: "1"
    })

    //User each input field value targeting
    const handleChange = (e) => {
        setBooking((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };
    //Booking Form 


    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, number, date, time, guests } = booking;

        const isToday = new Date().toDateString() === new Date(date).toDateString();

        if (!name.trim() || !number.trim() || !date || !time || !guests) {
            toast.error("Fill The Booking Form!");
            return;
        }

        // FIEXED TIME
        if (time < "18:30" || time > "23:30") {
            toast.error("Choose a time between 6:30 PM and 11:30 PM.");
            return;
        }

        //NO TODAY BOOKING
        if (isToday === true) {
            toast.error("Please Select The Date Day After Tomorrow!");
            return;
        }
        if (isToday) {
            alert("No Select tommorow!")
        }

        setIsSubmitting(true);

        //for login req
        const token = localStorage.getItem("token");

        if (token) {
            try {
                await axios.post("http://localhost:8080/booking", booking);

                toast.success("Table booked!");
                setTimeout(() => {
                    toast("We Will Call You In Given Number Within Hour!")
                }, 1000);
                setBooking({ name: "", number: "", date: "", time: "", guests: "1" });
            } catch (error) {
                // Server message (e.g. 409 "already booked") or a fallback
                toast.error(error.response?.data?.message || "Failed to book table.");
            } finally {
                setIsSubmitting(false);
            }
        } else {
            toast.error("Login First!")
            setTimeout(() => {
                navigate("/login")
            }, 1500);
        }
    };
    return (
        <>
            {/* Booking form */}
            <div className="booking-table relative" id="bookingTable">
                <div className="relative flex min-h-full w-full flex-col items-center justify-center gap-5 bg-black/60 px-3 py-8 text-white backdrop-blur-[2px] sm:gap-8 sm:px-6 sm:py-12 lg:py-16">
                    <div className="text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300 sm:text-sm">A seat is waiting</p>
                        <h2 className="mt-2 text-2xl font-bold min-[360px]:text-3xl sm:text-4xl">Make a Reservation</h2>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/75 sm:text-base">Join us for a memorable meal. Choose a time that works for you.</p>
                    </div>

                    <div className="w-full max-w-lg rounded-2xl border border-white/20 bg-black/55 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl sm:rounded-3xl sm:p-8">
                        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:gap-5">
                            <h3 className="text-center text-lg font-semibold text-amber-100 sm:text-2xl">Book Your Table</h3>

                            <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80">
                                Your name
                                <input type="text" name="name" autoComplete="name" placeholder="e.g. Alex Morgan" value={booking.name} onChange={handleChange} className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-base text-white outline-none transition placeholder:text-white/40 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30" />
                            </label>

                            <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80">
                                Phone number
                                <input type="tel" name="number" autoComplete="tel" placeholder="Your contact number" value={booking.number} onChange={handleChange} className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-base text-white outline-none transition placeholder:text-white/40 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30" />
                            </label>

                            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
                                <label className="flex min-w-0 flex-col gap-1.5 text-left text-sm font-medium text-white/80">
                                    Date (Select Tomorrow Date)
                                    <input type="date" name="date" value={booking.date} onChange={handleChange} className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3 py-3 text-base text-white outline-none transition [color-scheme:dark] focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30" />
                                </label>
                                <label className="flex min-w-0 flex-col gap-1.5 text-left text-sm font-medium text-white/80">
                                    Time ( 6:30 PM - 11:30 PM )
                                    <input type="time" name="time" min={"18:30"} max={"23:30"} value={booking.time} onChange={handleChange} className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3 py-3 text-base text-white outline-none transition [color-scheme:dark] focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30" />
                                </label>
                            </div>

                            <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80">
                                Party size
                                <select name="guests" value={booking.guests} onChange={handleChange} className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30">
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,13,14,15,16,17,18,19,20].map((num) => (
                                        <option key={num} value={num} className="bg-neutral-900">
                                            {num} {num === 1 ? "Guest" : "Guests"}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <button type="submit" disabled={isSubmitting} className="mt-1 w-full cursor-pointer rounded-xl bg-gradient-to-r from-red-600 to-orange-500 py-3 text-base font-bold shadow-lg shadow-red-950/40 transition duration-200 hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60">
                                {isSubmitting ? "Booking..." : "Reserve Now"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    )
}

export default BookingTable