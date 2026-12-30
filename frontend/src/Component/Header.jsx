import { useState } from "react";
import logo from "./img/logo-bg-remove.png";
import { Link, useNavigate } from "react-router-dom";

//svg
import logout from "./svg/logout.svg";
import profile from "./svg/user.svg";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Explore Menu", href: "#menu" },
  { label: "Reviews", href: "#testimonials" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  //Logout User
  const handleLogOut = () => {
    if (confirm("Are You Sure, You Want To Log Out!")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIsMenuOpen(false);
      navigate("/login");
      return;
    }
  }

  return (
    <main id="home" className="hero flex min-h-screen w-full flex-col">
      {/* Navbar */}
      <header className="fixed z-50 top-0 flex h-20 w-full items-center justify-between bg-white/30 px-6 shadow-xl backdrop-blur-md md:justify-around">
        <a href="#home">
          <img src={logo} alt="Restaurant logo" className="h-16 w-auto" />
        </a>
        {/* Desktop menu */}
        <nav className="hidden md:block">
          <ul className="flex gap-8 lg:gap-5 md:gap-2 justify-center items-center">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="rounded-full lg:text-sm md:text-[9px] font-bold text-white transition hover:bg-white/15 hover:text-amber-300 md:hidden lg:flex px-2 py-1">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#bookingTable" className="font-bold bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 shadow-md px-2 py-1 rounded-xl lg:text-base md:[9px] text-white hover:bg-red-500 hover:scale-110 transition-all duration-300 ease-in-out md:hidden lg:flex active:scale-95">
                Book A Table
              </a>
            </li>
            {
              token ? (
                <>
                  <div className="flex items-center gap-3">
                    <Link to="/order" onClick={() => setIsMenuOpen(false)} className="rounded-full px-4 py-2 text-sm font-bold text-white hover:text-amber-300">
                      My Orders
                    </Link>
                    <Link to="/bookedTable" onClick={() => setIsMenuOpen(false)} className="rounded-full px-4 py-2 text-sm font-bold text-white hover:text-amber-300">
                      My Bookings
                    </Link>
                    <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 rounded-full border border-white/30 bg-black/30 py-1 pl-1 pr-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-red-500">
                        <img src={profile} alt="" className="h-5 w-5" />
                      </span>
                      <span className="text-white">{user?.name || "Profile"}</span>
                    </Link>

                    <button type="button" title="Logout" aria-label="Logout" onClick={handleLogOut} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-red-600 shadow-lg shadow-black/40 transition hover:bg-red-500 active:scale-95">
                      <img src={logout} alt="" className="h-5 w-5" />
                    </button>
                  </div>

                </>
              ) : (
                <>
                  <li className="flex items-center  justify-center gap-3">
                    <Link to="/login" className="rounded-xl border border-white/40 px-5 py-2 font-bold text-white transition duration-300 hover:border-amber-300 hover:text-amber-300 active:scale-95">
                      Login
                    </Link>

                    <Link to="/signup" className="rounded-xl border border-white/40 px-5 py-2 font-bold text-white transition duration-300 hover:border-amber-300 hover:text-amber-300 active:scale-95">
                      Sign Up
                    </Link>
                  </li>
                </>
              )
            }
          </ul>
        </nav>


        {/* Mobile menu button */}
        <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-3xl text-white md:hidden cursor-pointer">
          {isMenuOpen ? "✕" : "☰"}
        </button>

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav className="absolute left-0 top-20 z-50 w-full bg-black/95 md:hidden ">
            <ul className="flex flex-col items-center gap-6 py-6">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={() => setIsMenuOpen(false)} className="font-bold text-white hover:text-white/70">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <li className="flex justify-center py-3 items-center">
              <a href="#bookingTable" className="font-bold bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 shadow-md px-4 py-2 rounded-xl text-white hover:bg-red-500 hover:scale-110 transition-all duration-300 ease-in-out active:scale-95">
                Book A Table
              </a>
            </li>
            {
              token ? (
                <>
                  <div className="flex items-center gap-3 flex-col py-3">
                    <Link to="/order" className="rounded-full px-4 py-2 text-sm font-bold text-white transition hover:bg-white/15 hover:text-amber-300">
                      My Orders
                    </Link>

                    <div title={user?.name} className="flex items-center gap-2 rounded-full border border-white/30 bg-black/30 py-1 pl-1 pr-3">
                      <span title="profile" className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-red-500">
                        <img src={profile} alt="" className="h-5 w-5" />
                      </span>
                      <span className="text-white">Profile</span>
                    </div>

                    <button type="button" title="Logout" aria-label="Logout" onClick={handleLogOut} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-red-600 shadow-lg shadow-black/40 transition hover:bg-red-500 active:scale-95">
                      <img src={logout} alt="" className="h-5 w-5" />
                    </button>
                  </div>

                </>
              ) : (
                <>
                  <li className="flex items-center  justify-center gap-3">
                    <Link to="/login" className="rounded-xl border border-white/40 px-5 py-2 font-bold text-white transition duration-300 hover:border-amber-300 hover:text-amber-300 active:scale-95">
                      Login
                    </Link>

                    <Link to="/signup" className="rounded-xl border border-white/40 px-5 py-2 font-bold text-white transition duration-300 hover:border-amber-300 hover:text-amber-300 active:scale-95">
                      Sign Up
                    </Link>
                  </li>
                </>
              )
            }
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center gap-6 px-4 md:flex-row md:gap-12">
        <div className="py-10 text-center font-bold uppercase text-white">
          <p className="bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-4xl text-transparent lg:text-5xl">
            Welcome
          </p>

          <div className="my-2 flex items-center justify-center gap-3 text-red-500">
            <span className="h-0.5 w-10 bg-red-500" />
            <span className="text-2xl tracking-[0.3em]">TO</span>
            <span className="h-0.5 w-10 bg-red-500" />
          </div>

          <h1 className="animate-slide-in bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-4xl tracking-widest text-transparent [animation-delay:0.2s] lg:text-5xl">
            SZECHUAN
          </h1>

          <h2 className="animate-slide-in mt-1 text-2xl tracking-[0.4em] text-red-500 [animation-delay:0.4s]">
            Restaurant
          </h2>
        </div>
      </section>
    </main >
  );
}

export default Header;