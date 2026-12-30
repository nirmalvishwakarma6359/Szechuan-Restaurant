import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const clearAndExit = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.replace("/");
};

const logOut = () => {
    if (confirm("Are you sure you want to log out?")) clearAndExit();
};

const Profile = () => {
    const token = localStorage.getItem("token");
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (!token) return;

        axios.get("http://localhost:8080/auth/profile", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => {
                setUser(res.data.user || res.data);
                setMessage("");
            })
            .catch((error) => {
                if ([401, 403].includes(error.response?.status)) return logOut();
                setMessage(error.response?.data?.message || "Server Error!");
            });
    }, [token]);

    //Delete API
    const [message, setMessage] = useState("");
    const deleteAccount = async () => {
        if (!confirm("Are You Sure, You Want To Delete Your Acocunt Permanent?")) return;

        try {
            await axios.delete(`http://localhost:8080/auth/${user._id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            clearAndExit();
        } catch (error) {
            setMessage(error.response?.data?.message || "Server Error!");
        }
    };

    return (
        <section className="flex min-h-screen items-center justify-center bg-black px-4 py-10 text-white">
            <div className="w-full max-w-lg rounded-2xl bg-white/10 p-6 text-center">

                {user && (
                    <>
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-red-500 text-3xl font-bold">
                            {user.name?.[0]?.toUpperCase()}
                        </div>
                        <div className="user-detail text-left">
                            <h1 className="mt-3 break-words text-2xl font-bold text-amber-300">Name: {user.name}</h1>
                            <p className="mt-4 break-words">Email: {user.email}</p>
                            <p className="mt-1">Number: +91 {user.number}</p>
                        </div>

                        <button type="button" onClick={logOut} className="mt-6 w-full cursor-pointer rounded-xl bg-red-600 py-2 font-bold hover:bg-red-500">
                            Logout
                        </button>
                        <button type="button" onClick={deleteAccount} className="mt-6 w-full cursor-pointer rounded-xl bg-red-600 py-2 font-bold hover:bg-red-500">
                            Delete Account
                        </button>
                        {message && <p className="mt-3 text-red-400">{message}</p>}
                    </>
                )}

                <Link to="/" className="mt-4 inline-block text-amber-300">← Back to home</Link>
            </div>
        </section>
    );
};

export default Profile;