import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";

const INITIAL_FORM = { email: "", password: "" };

const inputClass = "w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-base text-white outline-none transition placeholder:text-white/40 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = form;

    if (!email.trim() || !password) {
      toast.error("Enter your email and password.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post("http://localhost:8080/auth/login", { email, password });

      //token to store in localstorage
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user))

      toast.success(response.data.message || "Login successful!")

      setForm(INITIAL_FORM);

      setTimeout(() => navigate("/"), 1500); //delay
    } catch (error) {
      console.log("!Error Found!", error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Server Error!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="hero flex min-h-screen w-full items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-black/55 p-6 text-white shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8">
        {/* Heading */}
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.40em] text-red-500 sm:text-sm">
            Welcome Back
          </p>
          <h1 className="mt-2 bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-3xl font-bold leading-tight text-transparent sm:text-4xl">
            Login
          </h1>
          <p className="mt-2 text-sm text-white/75">
            Log in to book tables and order from Szechuan Restaurant.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80">
            Email
            <input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} className={inputClass} />
          </label>

          <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-white/80">
            Password
            <div className="relative">
              <input type={showPassword ? "text" : "password"} name="password" autoComplete="current-password" placeholder="Your password" value={form.password} onChange={handleChange} className={`${inputClass} pr-16`} />
              <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xs font-bold text-amber-300 hover:text-amber-200">
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <button type="submit" disabled={isSubmitting} className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 py-3 text-base font-bold shadow-lg shadow-red-950/40 transition duration-200 hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60">
            {isSubmitting && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-white/75">
          New here?{" "}
          <Link to="/signup" className="font-bold text-amber-300 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Login;