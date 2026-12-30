import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";

const INITIAL_FORM = {
    name: "",
    email: "",
    number: "",
    password: "",
    confirmPassword: "",
};

const inputClass =
    "w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-base text-white outline-none transition placeholder:text-white/40 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30";

const SignUp = () => {
    const [form, setForm] = useState(INITIAL_FORM);
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { name, email, number, password, confirmPassword } = form;

        if (!name.trim() || !email.trim() || !number.trim() || !password || !confirmPassword) {
            toast.error("Fill the sign up form!");
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            toast.error("Enter a valid email address.");
            return;
        }

        if (number.length !== 10 || isNaN(number)) {
            toast.error("Enter a valid 10-digit phone number.");
            return;
        }
        if (password.length < 8) {
            toast.error("Password must be at least 8 characters.");
            return;
        }
        if (password !== confirmPassword) {
            toast.error("Passwords do not match.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axios.post("http://localhost:8080/auth/signup", {
                name, email, number, password
            })

            toast.success(response.data.message || "Account Created!")
            setTimeout(() => {
                toast("Please login With Email!");;
            }, 1500);
            console.log("Account Created!", response.data)
            setForm(INITIAL_FORM)
            setTimeout(() => {
                navigate("/login");
            }, 3500);
        } catch (error) {
            console.log("!Error Found!", error.response?.data || error.message)
            toast.error(error.response?.data?.message || "Server Error!")
        } finally {
            setIsSubmitting(false)
        }
    };

    return (
        <section className="hero flex min-h-[100svh] w-full items-center justify-center px-3 py-6 sm:px-6 sm:py-10">
            <div className="w-full max-w-md rounded-2xl border border-white/20 bg-black/55 p-4 text-white shadow-2xl shadow-black/50 backdrop-blur-xl sm:max-w-lg sm:rounded-3xl sm:p-8">
                {/* Heading */}
                <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-red-500 sm:text-sm">
                        Join Us
                    </p>
                    <h1 className="mt-2 bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                        Create Account
                    </h1>
                    <p className="mt-2 text-sm text-white/75">
                        Sign up to book tables and order from Szechuan Restaurant.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80 md:col-span-1">
                        Full name
                        <input type="text" name="name" autoComplete="name" placeholder="e.g. Alex Morgan" value={form.name} onChange={handleChange} className={inputClass} />
                    </label>

                    <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80 md:col-span-1">
                        Email
                        <input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} className={inputClass} />
                    </label>

                    <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80 md:col-span-1">
                        Phone number
                        <input type="tel" name="number" autoComplete="tel" maxLength={10} placeholder="10-digit number" value={form.number} onChange={handleChange} className={inputClass} />
                    </label>

                    <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80 md:col-span-1">
                        Password
                        <div className="relative">
                            <input type={showPassword ? "text" : "password"} name="password" autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={handleChange} className={`${inputClass} pr-16`} />
                            <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xs font-bold text-amber-300 hover:text-amber-200">
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </label>

                    <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80 md:col-span-2">
                        Confirm password
                        <input type={showPassword ? "text" : "password"} name="confirmPassword" autoComplete="new-password" placeholder="Re-enter password" value={form.confirmPassword} onChange={handleChange} className={inputClass} />
                    </label>

                    <button type="submit" disabled={isSubmitting} className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 py-3 text-base font-bold shadow-lg shadow-red-950/40 transition duration-200 hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 md:col-span-2">
                        {isSubmitting ? "Creating..." : "Sign Up"}
                    </button>
                </form>

                <p className="mt-5 text-center text-sm text-white/75">
                    Already have an account?{" "}
                    <Link to="/login" className="font-bold text-amber-300 hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
            <ToastContainer />
        </section>
    );
};

export default SignUp;