import { useEffect, useState } from "react";
import axios from "axios";

const columns = ["Name", "Number", "Date", "Time", "Guests"];

const BookedTable = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const confirm = true;

    useEffect(() => {
        const loadBookings = async () => {
            try {
                const res = await axios.get("http://localhost:8080/booking");
                setBookings(res.data);
            } catch (err) {
                setError(err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };

        loadBookings();
    }, []);

    return (
        <>
            <section className="min-h-screen w-full bg-black p-4 text-stone-800 sm:p-8 ">
                <header className="flex flex-wrap items-center justify-between gap-3  rounded-t-2xl border-b-4 border-amber-500 bg-emerald-950 px-6 py-5 text-white ">
                    <h2 className="font-serif text-3xl font-semibold">Booked Tables</h2>
                    {!loading && !error && <span>Total bookings: {bookings.length}</span>}
                </header>
                <div className="overflow-hidden rounded-b-2xl border border-t-0 border-stone-200 bg-white">
                    {loading ? (
                        <p className="p-10 text-center text-stone-500">Loading bookings...</p>
                    ) : error ? (
                        <p className="p-10 text-center text-red-700">Could not load bookings: {error}</p>
                    ) : bookings.length === 0 ? (
                        <p className="p-10 text-center text-stone-500 font-bold text-xl">No Bookings Yet.</p>
                    ) : (
                        <table className="block w-full text-left sm:table ">
                            <thead className="hidden sm:table-header-group">
                                <tr className="border-b border-stone-200">
                                    {columns.map((column) => (
                                        <th key={column} className="px-5 py-3.5 text-sm font-semibold text-stone-500">
                                            {column}
                                        </th>
                                    ))}
                                    <th className="px-5 py-3.5 text-sm font-semibold text-stone-500">
                                        Confirmation
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="block divide-y divide-stone-200 sm:table-row-group">
                                {bookings.map((b) => (
                                    <tr key={b._id} className="block py-2.5 hover:bg-emerald-50 sm:table-row sm:py-0">
                                        <td data-label="Name" className="flex justify-between gap-4 px-5 py-1.5 before:text-stone-500 sm:table-cell sm:py-3.5 before:content-[attr(data-label)] sm:before:content-none  font-bold">{b.name}</td>
                                        <td data-label="Number" className="flex justify-between gap-4 px-5 py-1.5 before:text-stone-500  sm:table-cell sm:py-3.5 before:content-[attr(data-label)] sm:before:content-none font-bold">{b.number}</td>
                                        <td data-label="Date" className="flex justify-between gap-4 px-5 py-1.5 before:text-stone-500 sm:table-cell sm:py-3.5 before:content-[attr(data-label)] sm:before:content-none font-bold">
                                            {new Date(b.date).toLocaleDateString("en-IN", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </td>
                                        <td data-label="Time" className="flex justify-between gap-4 px-5 py-1.5 before:text-stone-500 before:content-[attr(data-label)]  sm:table-cell sm:py-3.5 sm:before:content-none">
                                            <span className="rounded-md bg-amber-100 px-2.5 py-1  text-amber-900 font-bold">
                                                {b.time}
                                            </span>
                                        </td>
                                        <td data-label="Guests" className="flex justify-between gap-4 px-5 py-1.5 before:text-stone-500 sm:table-cell before:content-[attr(data-label)] sm:py-3.5 sm:before:content-none font-bold">{b.guests}</td>
                                        <td data-label="Confirmation" className={confirm ? ("flex justify-between gap-4 px-5 py-1.5 text-green-950 bg-green-600 font-bold before:content-[attr(data-label)] sm:table-cell sm:py-3.5 sm:before:content-none") : ("flex justify-between gap-4 px-5 py-1.5 text-red-950 font-bold bg-red-600 sm:table-cell sm:py-3.5 sm:before:content-none")}>{confirm ? ("Confirmed") : ("Pending")}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </section>
        </>
    );
};

export default BookedTable;